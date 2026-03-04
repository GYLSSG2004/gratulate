<template>
	<view>
		<!-- 状态栏 -->
		<view class="status_bar"></view>
		<!-- 轮播图 -->
		<view class="uni-margin-wrap">
			<swiper class="swiper" circular :indicator-dots="true" :autoplay="true" :interval="2000" :duration="400">
				<swiper-item v-for="(item,index) in imgs" :key="index">
					<view class="swiper-item ">
						<image :src="imageServer+item"></image>
					</view>
				</swiper-item>
			</swiper>
		</view>

		<view>
			<!-- <text class="iconfont icon-huo icon-big icon-red"></text> -->
		</view>

		<!-- 搜索条 -->
		<view class="search-bar">

			<view class="iconfont icon-fangdajing">
			</view>

			<view class="search-input">
				<input @tap="gotoSearch" type="text" placeholder="手机/手表/智能配件/关键字">
			</view>

		</view>

		<view class="category-view">
			<view class="category-item">
				<view class="iconfont icon-shangpin"></view>
				<view>商品</view>
			</view>
			<view class="category-item">
				<view class="iconfont icon-shangpin"></view>
				<view>酷玩</view>
			</view>
			<view class="category-item">
				<view class="iconfont icon-shangpin"></view>
				<view>试用</view>
			</view>
			<view class="category-item">
				<view class="iconfont icon-shangpin"></view>
				<view>报告</view>
			</view>



		</view>
		<view class="split"></view>
		<view>
			<TitleBar :title="title" icon="icon-huo" url="/pages/cool/cool" :isTab="true"></TitleBar>
		</view>

		<!-- 酷玩商品列表 -->
		<view class="cool-product-list">
			<cool-card class="cool-item-view" v-for="product in coolProducts" :key="product.id" :id="product.id"
				:name="product.name" :title="product.title" :image="imageServer+product.image" :price="product.price"
				:thumb-count="product.thumbCount" :comment-count="product.commentCount"
				:thumbed="Boolean(product.thumbed)" @tap="gotoDetail(product.id)"
				@clickThumb="doThumb(product)"></cool-card>
		</view>

		<view class="split"></view>
		<view>
			<title-bar title="导购推荐" icon="icon-huo" url="/pages/guide/guide" :isTab="true"></title-bar>
		</view>
		<view class="cool-product-list">
			<guide-card class="cool-item-view" v-for="product in guides" :key="product.id" :id="product.id"
				:title="product.title" :image="imageServer+product.image" :thumb-count="product.thumbCount"
				:comment-count="product.commentCount" :thumbed="product.thumbed" @tap="gotoGuideDetail(product.id)"
				@clickThumb="doThumb(product)"></guide-card>
		</view>
		<view class="split"></view>
		<view>
			<title-bar title="试用商品" icon="icon-huo" url="/pages/try/try" :isTab="true"></title-bar>
		</view>
		<!-- 修改试用商品列表：使用 cool-product-list 样式实现两个一行 -->
		<view class="cool-product-list">
			<view class="cool-item-view" v-for="cool in tries" :key="cool.id" @tap="gotoTryDetail(cool.id)">
				<try-card :id="cool.id" :title="cool.title" :category="cool.category=='大众试用'? '首发' : cool.category"
					:image="imageServer+cool.image" :status="cool.status" :apply-count="cool.applyCount"
					:price="cool.price" :remain-days="cool.remainDays" :quantity="cool.quantity"
					:report-count="cool.reportCount" :image-height="imageHeight"
					@clickViewList="doViewList(cool.id)"></try-card>
			</view>
		</view>
		<view class="split"></view>
		<view>
			<title-bar title="论坛报告" icon="icon-huo" url="/pages/report/report" :isTab="true"></title-bar>
		</view>
		<view class="report-list-view">
				<view v-for="report in reports" :key="report.id" @tap="doReportDetail(report.id)">
					<report-card :id="report.id" :title="report.title" :image="imageServer+report.image"
						:comment-count="report.commentCount" :thumb-count="report.thumbCount"
						:user-name="report.author.name" :user-head="imageServer+report.author.image"
						:pub-date="report.pubDate" :item-name="report.tryItem.title" 
		:thumbed="report.thumbed"	:report-count="report.reportCount" :mode="'simple'"
		 @clickthumb="doReportThumb(report.id)"></report-card>
				</view>
			</view>



	</view>
</template>
<script>
	import TitleBar from '@/components/TitleBar.vue'
	import ReportCard from '@/components/ReportCard.vue'
	import CoolCard from '@/components/CoolCard.vue'
	import GuideCard from '@/components/GuideCard.vue'
	import * as ajax from "@/util/util.js";
	import TryCard from '@/components/TryCard.vue'
	export default {
		data() {
			return {
				imgs: ["lunbo1.jpg", "lunbo2.jpg", "lunbo3.jpg"],
				indicatorsDot: false,
				imageServer: null,
				title: "商品推荐",
				user: null,
				// 酷玩商品数组，每个商品包含8个数据
				coolProducts: [

				],
				guides: [],
				tries: [],
				category: "大众试用",
				imageHeight: "280rpx", // 添加图片高度控制
				reports: [],

			}
		},
		onLoad() {
			this.imageServer = getApp().globalData.imageServer;

			this.getData();
			this.getTryData(); // 修正：调用getTryData方法

		},
		onShow() {
			const app = getApp();
			this.imageServer = app.globalData.imageServer || app.globalData.imageSever;

			// 直接从存储加载用户信息
			const user = uni.getStorageSync("user");
			if (user && typeof user === 'object' && user.id) {
				this.user = user;
				// 同时更新到全局变量
				if (app.globalData) {
					app.globalData.user = user;
				}
			} else {
				this.user = null;
			}

			console.log("首页用户状态:", this.user); // 调试用
		},
		 onReachBottom() {
					if (this.tries.length == 0) {
						this.getTryData();
					} else if (this.reports.length == 0) {
						this.getReportData();
					}
				},


		methods: {
			doReportDetail(id) {
				uni.navigateTo({
					url: "/pages/report/detail?id=" + id
				})
			},
			doReportThumb(id) {
				if (data.thumbed) {
					uni.showToast({
						title: "取消点赞 " + data.id
					});
					data.thumbCount--;
				} else {
					uni.showToast({
						title: "点赞 " + data.id
					});
					data.thumbCount++;
				}
				data.thumbed = !data.thumbed;
			},
			async getReportData() {
				let rt = await ajax.get({
					url: "/api/report/list"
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

			doMore(id){
				uni.showToast({
					title:"报告"+id+"点赞尚未实现"
				})
			},
			doViewList(id){
				uni.showToast({
					title:"报告"+id+"的申请尚未实现"
				})
			},
			getData() {
				uni.request({
					url: "/api/cool/list", //请求地址
					data: {
						order: 'new',
						size: 6
					}, //请求数据
					method: "GET", //请求方式，默认GET
					success: (ret) => {
						if (ret.data.code) {
							uni.showToast({
								title: ret.data.message,
								icon: 'error'
							})
						} else {
							this.coolProducts = ret.data.data.list
						}
						//console.log(ret)
					}, //请求成功的处理函数
					fail: function(error) {
						uni.showToast({
							title: error,
							icon: 'error'
						})
					} //请求失败的处理函数
				});
				uni.request({
					url: "/api/guide/list", //请求地址
					data: {
						order: 'new',
						size: 6
					}, //请求数据
					method: "GET", //请求方式，默认GET
					success: (ret) => {
						if (ret.data.code) {
							uni.showToast({
								title: ret.data.message,
								icon: 'error'
							})
						} else {
							this.guides = ret.data.data.list
						}
						//console.log(ret)
					}, //请求成功的处理函数
					fail: function(error) {
						uni.showToast({
							title: error,
							icon: 'error'
						})
					} //请求失败的处理函数
				});
			}, // 这里缺少了getData方法的大括号闭合
			
			// 将getTryData方法移到getData方法外面
			getTryData() {
				uni.request({
					url: "/api/try/list",
					data: {
						order: 'new',
						size: 6
					},
					method: "GET",
					success: (ret) => {
						console.log(ret.data);
						if (ret.data.code) {
							uni.showToast({
								title: ret.data.message,
								icon: "error"
							})
						} else {
							this.tries = ret.data.data.list; // 修正：赋值给tries而不是guides
						}
					},
					fail: function(error) {
						uni.showToast({
							title: error,
							icon: "error"
						})
					}
				})
			},
			
			gotoDetail(id) {
				uni.navigateTo({
					url: "/pages/cooldetial/cooldetial?id=" + id
				})
			},
			gotoGuideDetail(id) {
				uni.navigateTo({
					url: "/pages/guidedetail/guidedetail?id=" + id
				})
			},
			gotoSearch() {
				uni.navigateTo({
					url: "/pages/search/search"
				})
			},
			gotoTryDetail(id) {
				uni.navigateTo({
					url: "/pages/try/detail?id=" + id
				})
			},
			doThumb(data) {
				// 直接检查本地存储，而不是依赖 this.user
				// uni.getStorageSync("user") 返回的是对象，不是字符串
				const user = uni.getStorageSync("user");

				if (!user || typeof user !== 'object') {
					uni.showToast({
						title: "请先登录",
						icon: 'error'
					});
					return;
				}

				// 验证必要字段
				if (!user.id || !user.name) {
					uni.showToast({
						title: "用户信息不完整",
						icon: 'error'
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

						if (ret.data.code) {
							uni.showToast({
								title: ret.data.message || "操作失败",
								icon: "error"
							});
						} else {
							// 更新点赞状态
							if (data.thumbed) {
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

							// 如果需要，可以更新本地数据列表
							// 这里只是示例，你可以根据实际需求调整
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
			doGuideThumb(data) {
				if (data.thumbed) {
					uni.showToast({
						title: "取消点赞 " + data.id
					});
					data.thumbCount--;
				} else {
					uni.showToast({
						title: "点赞 " + data.id
					});
					data.thumbCount++;
				}
				data.thumbed = !data.thumbed;
			},
			doViewList(id) {
				// 查看试用报告列表
				uni.navigateTo({
					url: "/pages/reportlist/reportlist?tryId=" + id
				})
			}
		},
		components: {
			TitleBar,
			CoolCard,
			GuideCard,
			TryCard,
			ReportCard

		}
	}
</script>

<style scoped>
	/* 报告列表样式 */
	.report-list-view {
	    display: flex;
	    justify-content: space-between;
	    flex-wrap: wrap;
	    margin: 0 4%;
	    padding-bottom: 30rpx;
	}
	
	/* 每个报告卡片容器 */
	.report-list-view > view {
	    width: 48%;
	    margin-bottom: 25rpx;
	    background: #fff;
	    border-radius: 16rpx;
	    overflow: hidden;
	    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);
	    transition: all 0.3s ease;
	    position: relative;
	}
	
	/* 添加悬停效果 */
	.report-list-view > view:active {
	    transform: translateY(-4rpx);
	    box-shadow: 0 8rpx 30rpx rgba(0, 0, 0, 0.12);
	}
	
	/* 报告卡片内部布局优化 */
	.report-list-view /deep/ .report-card {
	    width: 100%;
	}
	
	/* 图片样式美化 */
	.report-list-view /deep/ .report-image-container {
	    width: 100%;
	    height: 240rpx;
	    overflow: hidden;
	    position: relative;
	}
	
	.report-list-view /deep/ .report-image {
	    width: 100%;
	    height: 100%;
	    object-fit: cover;
	    transition: transform 0.3s ease;
	}
	
	.report-list-view > view:active /deep/ .report-image {
	    transform: scale(1.05);
	}
	
	/* 标题样式 */
	.report-list-view /deep/ .report-title {
	    font-size: 28rpx;
	    font-weight: 600;
	    color: #333;
	    line-height: 1.4;
	    margin: 20rpx 20rpx 12rpx;
	    display: -webkit-box;
	    -webkit-line-clamp: 2;
	    -webkit-box-orient: vertical;
	    overflow: hidden;
	    text-overflow: ellipsis;
	    min-height: 78rpx;
	}
	
	/* 用户信息样式 */
	.report-list-view /deep/ .user-info {
	    display: flex;
	    align-items: center;
	    margin: 0 20rpx 15rpx;
	    padding-bottom: 12rpx;
	    border-bottom: 1rpx solid #f5f5f5;
	}
	
	.report-list-view /deep/ .user-avatar {
	    width: 40rpx;
	    height: 40rpx;
	    border-radius: 50%;
	    margin-right: 10rpx;
	    border: 1rpx solid #eee;
	}
	
	.report-list-view /deep/ .user-name {
	    font-size: 24rpx;
	    color: #666;
	    flex: 1;
	}
	
	.report-list-view /deep/ .pub-date {
	    font-size: 22rpx;
	    color: #999;
	}
	
	/* 底部操作栏 */
	.report-list-view /deep/ .report-actions {
	    display: flex;
	    align-items: center;
	    justify-content: space-between;
	    padding: 0 20rpx 18rpx;
	}
	
	/* 统计信息容器 */
	.report-list-view /deep/ .stats-container {
	    display: flex;
	    align-items: center;
	    gap: 25rpx;
	}
	
	/* 统计项样式 */
	.report-list-view /deep/ .stat-item {
	    display: flex;
	    align-items: center;
	    gap: 6rpx;
	    font-size: 24rpx;
	    color: #666;
	}
	
	.report-list-view /deep/ .stat-icon {
	    color: #888;
	    font-size: 26rpx;
	}
	
	.report-list-view /deep/ .comment-icon {
	    color: #ff6b6b;
	}
	
	.report-list-view /deep/ .thumb-icon {
	    color: #4dabf7;
	}
	
	/* 试用商品标签 */
	.report-list-view /deep/ .item-tag {
	    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	    color: white;
	    padding: 4rpx 12rpx;
	    border-radius: 6rpx;
	    font-size: 22rpx;
	    font-weight: 500;
	    margin-right: 10rpx;
	    white-space: nowrap;
	    overflow: hidden;
	    text-overflow: ellipsis;
	    max-width: 120rpx;
	}
	
	/* 底部渐变效果 */
	.report-list-view /deep/ .card-footer {
	    background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,1) 20%);
	    padding-top: 10rpx;
	    position: relative;
	}
	
	/* 卡片角标（可选） */
	.report-list-view > view::before {
	    content: '';
	    position: absolute;
	    top: 0;
	    left: 0;
	    width: 100%;
	    height: 4rpx;
	    background: linear-gradient(90deg, #ff6b6b, #4dabf7, #51cf66);
	    z-index: 1;
	}
	
	/* 响应式调整 */
	@media (max-width: 375px) {
	    .report-list-view > view {
	        width: 48.5%;
	    }
	    
	    .report-list-view /deep/ .report-title {
	        font-size: 26rpx;
	        margin: 16rpx 16rpx 10rpx;
	    }
	    
	    .report-list-view /deep/ .report-image-container {
	        height: 220rpx;
	    }
	}
	
	/* 加载动画效果 */
	@keyframes fadeInUp {
	    from {
	        opacity: 0;
	        transform: translateY(20rpx);
	    }
	    to {
	        opacity: 1;
	        transform: translateY(0);
	    }
	}
	
	.report-list-view > view {
	    animation: fadeInUp 0.5s ease forwards;
	}
	
	/* 为每个卡片设置延迟动画 */
	.report-list-view > view:nth-child(1) { animation-delay: 0.1s; }
	.report-list-view > view:nth-child(2) { animation-delay: 0.2s; }
	.report-list-view > view:nth-child(3) { animation-delay: 0.3s; }
	.report-list-view > view:nth-child(4) { animation-delay: 0.4s; }
	.report-list-view > view:nth-child(5) { animation-delay: 0.5s; }
	.report-list-view > view:nth-child(6) { animation-delay: 0.6s; }

	.cool-product-list {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		margin: 0 4%;
	}

	.cool-product-list .cool-item-view {
		width: 48%;
		margin-bottom: 20rpx;
	}

	.category-view {
		display: flex;
		justify-content: space-evenly;
		height: 140rpx;
		box-sizing: border-box;
		padding: 20rpx;
	}

	.category-view .category-item {
		text-align: center;
		width: 120rpx;
	}

	.category-view .category-item view:first-child {
		color: pink;
		font-size: 50rpx;
	}

	.search-bar {
		width: 80%;
		margin: 20rpx 10%;
		background-color: rgba(255, 255, 255, 0.6);
		position: fixed;
		top: 90rpx;
		/* top:var(--status-bar-height); */
		height: 60rpx;
		border-radius: 30rpx;
		padding: 10rpx;
		box-sizing: border-box;
	}

	.search-bar view {
		float: left;
	}

	.search-bar .search-icon {
		color: blue;
		font-size: 40rpx;
	}

	.search-bar .search-input input {
		display: inline-block;
		width: 520rpx;
	}

	.uni-margin-wrap swiper {
		width: 750rpx;
		height: 442rpx;
	}

	.uni-margin-wrap .swiper image {
		width: 100%;
		height: 442rpx;
	}

	/* 删除原来的try-list-view样式，因为现在使用cool-product-list */
	/* 如果TryCard组件内部图片高度需要调整，可以在这里添加 */
	
	/* 确保TryCard组件内部图片高度适应两个一行的布局 */
	/deep/ .try-card {
		width: 100%;
	}
	
	/* 如果TryCard组件有图片容器，可以这样调整 */
	/deep/ .try-card image {
		width: 100%;
		height: v-bind(imageHeight); /* 使用绑定的高度 */
	}
</style>