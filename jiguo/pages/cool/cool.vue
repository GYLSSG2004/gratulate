<template>
	<view>
		<view class="order-rule">
			<text @tap="changeOrder('new')" :class="order=='new'?'current':''">最新</text>
			<text @tap="changeOrder('hot')" :class="order=='hot'?'current':''">最热</text>
		</view>
		<view class="cool-product-list">
			<scroll-view scroll-y="true" class="scroll-view" @scrolltolower="getMore" @scrolltoupper="refresh">
				<cool-card class="cool-item-view"
					v-for="product in coolProducts" 
					:key="product.id" 
					:id="product.id"
					:name="product.name"
					:title="product.title"
					:image="imageServer+product.image"
					:price="product.price"
					:thumb-count="product.thumbCount"
					:comment-count="product.commentCount"
					:thumbed="product.thumbed"
					@tap="gotoDetail(product.id)"
					@clickThumb="doThumb(product)"></cool-card>
					<view v-if="isLast" class="bottom-text-tips">end</view>
			</scroll-view>
			
		</view>
		
	</view>
</template>

<script>
	import CoolCard from '@/components/CoolCard.vue';
	export default {
		data(){
			return {
				order:"hot",
				isChange:false,
				imageServer:null,
				pn:1,
				coolProducts:[],
				isLast:false,
				imageHeight:"340rpx"
			}
		},
		onLoad() {
			this.imageServer = getApp().globalData.imageServer;
			this.getData();
		},
		methods:{
			refresh(){
				if(this.isChange){
					return;
				}
				this.pn=1;
				this.coolProducts=[];
				this.getData();
			},
			gotoDetail(id){
				uni.navigateTo({
					url: "/pages/cooldetial/cooldetial?id=" + id
				})
			},
			
			// 添加点赞方法
			doThumb(data){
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

			changeOrder(newOrder){
				if(this.order==newOrder){
					return;
				}
				this.isChange=true;
				this.order=newOrder;
				this.pn=1;
				this.coolProducts=[];
				this.isLast=false;
				this.getData();
				
			},
			getMore() {
				if(this.isLast){
					return;
				}
				this.pn++;
				this.getData();
			},
			getData(){
				uni.request({
									url:"/api/cool/list",//请求地址
									data:{order:this.order,pn:this.pn},//请求数据
									method:"GET",//请求方式，默认GET
									success:(ret)=>{
										if(ret.data.code){
											uni.showToast({
												title:ret.data.message,
												icon:'error'
											})
										}else{
											this.coolProducts=this.coolProducts.concat(ret.data.data.list);
											this.isLast=ret.data.data.isLastPage;
										}
										this.isChange=false;
										//console.log(ret)
									},//请求成功的处理函数
									fail:function(error){
										uni.showToast({
											title:error,
											icon:'error'
										})
									}//请求失败的处理函数
								});
								
			},
		},
		// onReachBottom() {
		// 	if(this.isLast){
		// 		return;
		// 	}
		// 	this.pn++;
		// 	this.getData();
		// },
		components: {
			
			CoolCard,
			
		}
	}
	
</script>

<style scoped lang="scss">
	.bottom-text-tips{
		text-align: center;
		color: darkgray;
	}
	  .cool-product-list{
		  .scroll-view{
			  height: 90vh;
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