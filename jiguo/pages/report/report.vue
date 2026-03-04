<template>
	<view>
		<view class="order-rule">
			<text @tap="changeOrder('new')" :class="order=='new'?'current':''">最新</text>
			<text @tap="changeOrder('hot')" :class="order=='hot'?'current':''">最热</text>
		</view>
<view class="report-list-view">
	<view class="report-item-view" v-for="report in reports" :key="report.id" @tap="doReportDetail(report.id)">
		<report-card :id="report.id" :title="report.title" 
:image="imageServer+report.image"
			:comment-count="report.commentCount" :thumb-count="report.thumbCount"
			:user-name="report.author.name" :user-head="imageServer+report.author.image"
			:pub-date="report.pubDate" :item-name="report.tryItem.title" :thumbed="report.thumbed"
			:report-count="report.reportCount" :mode="'full'"
			@clickthumb="doReportThumb(report.id)" 
@clickmore="doMore(report.tryItem.id)"></report-card>
			</view>
		</view>
		</view>
</template>

<script>
	import ReportCard from '@/components/ReportCard.vue'
	import * as ajax from "@/util/util.js";
	export default{
		data() {
		return {
				reports: [],
				imageServer: null,
				order: "new",
			}
		},
		components: {
			
			ReportCard
		
		},
		onLoad() {
			this.imageServer=getApp().globalData.imageServer;
		},
		onShow() {
			this.getData();
		},

		methods:{
			changeOrder(newOrder) {
				if (this.order == newOrder) {
					return;
				}
				this.order = newOrder;
				this.reports = [];
				this.getData();
			},
			doReportThumb(data){
			    // 直接检查本地存储，而不是依赖 this.user
			    // uni.getStorageSync("user") 返回的是对象，不是字符串
			    const user = uni.getStorageSync("user");
			    
			    if(!user || typeof user !== 'object'){
			        uni.showToast({
			            title:"请先登录",
			            icon:'error'
			        });
			        return;
			    }
			    
			    // 验证必要字段
			    if(!user.id || !user.name){
			        uni.showToast({
			            title:"用户信息不完整",
			            icon:'error'
			        });
			        return;
			    }
			    
			    console.log("当前用户:", user); // 调试用
			    
			    // 显示加载状态
			    uni.showLoading({
			        title: '处理中...',
			        mask: true
			    });
			    
			    // 发送点赞请求
			    uni.request({
			        url: "/api/thumb/cool/" + data.id,
			        method: "GET",
			        success: (ret) => {
			            uni.hideLoading();
			            
			            if(ret.data.code){
			                uni.showToast({
			                    title: ret.data.message || "操作失败",
			                    icon:"error"
			                });
			            } else {
			                // 更新点赞状态
			                if(data.thumbed){
			                    uni.showToast({
			                        title: "取消点赞"
			                    });
			                    data.thumbCount--;
			                } else {
			                    uni.showToast({
			                        title: "点赞成功"
			                    });
			                    data.thumbCount++;
			                }
			                data.thumbed = !data.thumbed;
			            }
			        },
			        fail: (error) => {
			            uni.hideLoading();
			            uni.showToast({
			                title: "网络错误",
			                icon: "error"
			            });
			            console.error("点赞失败:", error);
			        }
			    })
			},
			doReportDetail(id) {
				uni.navigateTo({
					url: "/pages/report/detail?id=" + id
				})
			},
			doMore(id) {
				uni.showToast({
					title: "更多商品" + id + "的报告暂未实现"
				})
			},
			async getData() {
				let rt = await ajax.get({
						url: "/api/report/list",
						data: {
							order: this.order
						}
				});
				if (rt.code) {
					uni.showToast({
						title: rt.message,
						icon: "error"
					})
				} else {
					this.reports = rt.data;
				}
			},

		}
	}
	
</script>

<style scoped lang="scss">
	.report-list-view{
			width: 92%;
			margin:0 auto;
			.report-item-view{
				margin-bottom:30rpx;
			}
		}
		.order-rule{
				  width: 92%;
				  margin: 10rpx 4%;
				  text{
					  display: inline-block;
					  width: 50%;
					  text-align: center;
					  
				  }
				  .current{
				  				  color: red;
								  border-bottom: 4rpx red solid;
				  }
		}     


	       
</style>
