<template>
	<view>
		<!-- 加载中 -->
		<view v-if="loading" class="loading">加载中...</view>

		<!-- 主要内容（数据加载完成后显示） -->
		<block v-else>
			<!-- 顶部导航（静态） -->
			<view class="navbar">
				<view class="logo"><text class="fa fa-cube"></text> 极果</view>
				<view class="nav-links">
					<text @tap="gotoPage('index')">首页</text>
				</view>
				<view class="user-actions">
					<text class="fa fa-search"></text>
					<text class="fa fa-user"></text>
				</view>
			</view>

			<!-- 面包屑（静态） -->
			<view class="breadcrumb">
				<text @tap="gotoPage('index')">首页</text> <text>›</text>
				<text @tap="gotoPage('cool')">酷品</text> <text>›</text>
				<text>{{ item.name || '商品详情' }}</text>
			</view>

			<!-- 主商品区域 -->
			<view class="product-main" v-if="item">
				<!-- 左侧图片（image） -->
				<view class="product-gallery">
					<image :src="imageServer + item.image" mode="widthFix" class="main-img"></image>
					<view class="gallery-placeholder" v-if="!item.image">
						<text class="fa fa-image"></text>
					</view>
				</view>

				<!-- 右侧信息 -->
				<view class="product-info">
					<!-- name -->
					<text class="h1">{{ item.name }}</text>
					<!-- title -->
					<text class="subhead">{{ item.title }}</text>

					<!-- price -->
					<view class="price-area">
						<text class="current-price" v-if="item.price != null">
							<text class="small">¥</text>{{ item.price.toFixed(2) }}
						</text>
						<text class="no-price" v-else>价格待定</text>
					</view>

					<!-- pub_date -->
					<view class="pub-date">
						<text class="fa fa-calendar-alt"></text> 上架日期：{{ formatDate(item.pub_date) }}
					</view>

					<!-- 点赞与评论统计（从后端获取） -->
					<view class="stats-row">
						<text @tap="doThumb" :class="['thumb-btn', item.thumbed ? 'thumbed' : '']">
							<text class="fa" :class="item.thumbed ? 'fa-heart' : 'fa-heart'"></text> {{ item.thumbCount || 0 }}
						</text>
						<text><text class="fa fa-comment"></text> {{ commentList.length }}</text>
					</view>

					<!-- 静态服务标签（写死） -->
					<view class="service-tags">
						<text><text class="fa fa-check-circle"></text> 正品保证</text>
						<text><text class="fa fa-truck"></text> 急速发货</text>
						<text><text class="fa fa-undo-alt"></text> 7天退换</text>
						<text><text class="fa fa-shield-alt"></text> 安全支付</text>
					</view>

					<!-- 静态按钮（写死） -->
					<view class="action-buttons">
						<button class="btn btn-primary" @tap="demoHandler"><text class="fa fa-shopping-cart"></text> 加入购物车</button>
						<button class="btn btn-secondary" @tap="demoHandler"><text class="fa fa-bolt"></text> 立即购买</button>
					</view>

					<!-- 静态店铺信息（写死） -->
					<view class="shop-info">
						<text class="fa fa-store"></text> 极果官方旗舰店 · 已售 2.1w+
					</view>
				</view>
			</view>

			<!-- 评论区（从后端获取） -->
			<view class="comments-section">
				<text class="section-title">用户评论 ({{ commentList.length }})</text>
				<view class="comment-list" v-if="commentList.length > 0">
					<view class="comment-item" v-for="comment in commentList" :key="comment.id">
						<view class="comment-avatar">
							<image :src="imageServer + comment.user.image" mode="aspectFill"></image>
						</view>
						<view class="comment-content">
							<text class="comment-user">{{ comment.user.name }}</text>
							<text class="comment-text">{{ comment.comment }}</text>
						</view>
					</view>
				</view>
				<view v-else class="no-comment">暂无评论，快来抢沙发吧～</view>
			</view>

			<!-- 静态详情区域（写死） -->
			<view class="details-section">
				<text class="section-title">商品详情</text>
				<view class="desc-text">
					<text>{{ item.name }} 是一款先进的智能设备，能够快速测定食物成分与营养。通过微型光谱技术，无需接触即可分析食材的蛋白质、碳水、脂肪等含量，是健康生活的得力助手。</text>
					<text>＊本页面商品信息仅供参考，具体以实物为准。</text>
				</view>

				<!-- 静态参数卡片 -->
				

				<!-- 静态推荐商品（写死） -->
				
			</view>

			<!-- 底部版权 -->
			<view class="footer">
				<text><text class="fa fa-copyright"></text> 2025 极果  |  酷品详情页</text>
			</view>
		</block>
	</view>
</template>

<script>
export default {
	data() {
		return {
			id: null,              // 商品ID，从路由获取
			imageServer: '',
			item: null,            // 商品详情数据
			commentList: [],       // 评论列表
			loading: true,         // 加载状态
		};
	},
	onLoad(options) {
		// 获取全局图片服务器地址
		this.imageServer = getApp().globalData.imageServer || '';
		// 获取路由参数中的商品id
		if (options.id) {
			this.id = options.id;
			this.loadData();
		} else {
			uni.showToast({ title: '缺少商品ID', icon: 'error' });
			setTimeout(() => uni.navigateBack(), 1500);
		}
	},
	methods: {
		// 加载所有数据（商品详情 + 评论）
		loadData() {
			uni.showLoading({ title: '加载中...', mask: true });
			Promise.all([this.fetchDetail(), this.fetchComments()])
				.catch(err => {
					console.error('数据加载失败', err);
				})
				.finally(() => {
					uni.hideLoading();
					this.loading = false;
				});
		},

		// 获取商品详情（接口假设：/api/cool/{id}）
		fetchDetail() {
		    return new Promise((resolve, reject) => {
		        uni.request({
		            url: '/api/cool/detail',
		            method: 'GET',
		            data: { id: this.id },
		            success: (ret) => {
		                if (ret.data.code === 0) {
		                    this.item = ret.data.data;
		                    // 确保 thumbed 存在
		                    if (this.item.thumbed === undefined) {
		                        this.item.thumbed = false;
		                    }
		                    resolve();
		                } else {
		                    uni.showToast({ title: ret.data.message || '获取详情失败', icon: 'error' });
		                    reject(ret.data.message);
		                }
		            },
		            fail: (err) => {
		                uni.showToast({ title: '网络错误', icon: 'error' });
		                reject(err);
		            }
		        });
		    });
		},

		//获取评论列表（接口假设：/api/cool/{id}/comments）
		fetchComments() {
			return new Promise((resolve, reject) => {
				uni.request({
					url: `/api/cool/${this.id}/comments`,
					method: 'GET',
					success: (ret) => {
						if (ret.data.code === 0) {
							this.commentList = ret.data.data || [];
							resolve();
						} else {
							//uni.showToast({ title: ret.data.message || '获取评论失败', icon: 'error' });
							reject(ret.data.message);
						}
					},
					fail: (err) => {
						//uni.showToast({ title: '网络错误', icon: 'error' });
						reject(err);
					}
				});
			});
		},

		// 点赞/取消点赞（与列表页逻辑一致）
		doThumb() {
			const user = uni.getStorageSync("user");
			if (!user || typeof user !== 'object' || !user.id) {
				uni.showToast({ title: "请先登录", icon: 'error' });
				return;
			}

			uni.showLoading({ title: '处理中...', mask: true });
			uni.request({
				url: `/api/thumb/cool/${this.id}`,
				method: "GET",
				success: (ret) => {
					uni.hideLoading();
					if (ret.data.code) {
						uni.showToast({ title: ret.data.message || "操作失败", icon: "error" });
					} else {
						// 更新本地点赞状态和计数
						if (this.item.thumbed) {
							this.item.thumbCount--;
						} else {
							this.item.thumbCount++;
						}
						this.item.thumbed = !this.item.thumbed;
						uni.showToast({ title: this.item.thumbed ? "点赞成功" : "取消点赞" });
					}
				},
				fail: (error) => {
					uni.hideLoading();
					uni.showToast({ title: "网络错误", icon: "error" });
					console.error("点赞失败:", error);
				}
			});
		},

		// 格式化日期
		formatDate(dateStr) {
			if (!dateStr) return '未知';
			const d = new Date(dateStr);
			return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
		},

		// 演示按钮提示
		demoHandler() {
			uni.showToast({ title: '演示模式，请对接真实接口', icon: 'none' });
		},

		// 页面跳转（模拟顶部导航）
		gotoPage(page) {
			uni.showToast({ title: `跳转至${page}`, icon: 'none' });
		}
	}
};
</script>

<style scoped lang="scss">
/* 引入字体图标（FontAwesome） */
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css');

.cool-detail {
	font-family: system-ui, -apple-system, 'Inter', sans-serif;
	background: #f8fafd;
	color: #1e2b3c;
	min-height: 100vh;
	padding: 0 30rpx;
	box-sizing: border-box;
}

/* 导航 */
.navbar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 20rpx 0;
	border-bottom: 2rpx solid #e2eaf2;
	flex-wrap: wrap;
	gap: 20rpx;

	.logo {
		font-weight: 700;
		font-size: 40rpx;
		color: #1f3a5f;
		.fa { color: #3f6ab3; margin-right: 8rpx; }
	}
	.nav-links {
		display: flex;
		gap: 40rpx;
		font-weight: 500;
		color: #2b3e56;
		text { cursor: pointer; }
	}
	.user-actions .fa {
		font-size: 36rpx;
		margin-left: 30rpx;
		color: #2b3e56;
	}
}

/* 面包屑 */
.breadcrumb {
	margin: 30rpx 0;
	font-size: 28rpx;
	color: #6f7d95;
	text {
		&:first-child, &:nth-child(3) { color: #2c5f8a; }
	}
}

/* 加载中 */
.loading {
	text-align: center;
	padding: 100rpx;
	color: #888;
}

/* 主商品区域 */
.product-main {
	background: #fff;
	border-radius: 30rpx;
	padding: 40rpx;
	box-shadow: 0 8rpx 24rpx rgba(0,20,50,0.08);
	margin-bottom: 30rpx;
	display: flex;
	flex-direction: column;

	@media (min-width: 768px) {
		flex-direction: row;
		gap: 60rpx;
	}
}

.product-gallery {
	flex: 1;
	background: #f0f6ff;
	border-radius: 30rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	min-height: 400rpx;
	overflow: hidden;

	.main-img {
		width: 100%;
		max-height: 500rpx;
		object-fit: contain;
	}
	.gallery-placeholder {
		font-size: 80rpx;
		color: #8fadcc;
	}
}

.product-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 20rpx;

	.h1 {
		font-size: 48rpx;
		font-weight: 700;
		color: #0b1f33;
	}
	.subhead {
		font-size: 32rpx;
		color: #2c5779;
		background: #e9f1fa;
		padding: 10rpx 30rpx;
		border-radius: 60rpx;
		align-self: flex-start;
	}
	.price-area {
		background: #eef3f9;
		border-radius: 40rpx;
		padding: 20rpx 30rpx;
		.current-price {
			font-size: 60rpx;
			font-weight: 700;
			color: #1d3557;
			.small { font-size: 32rpx; font-weight: 500; color: #527a9c; }
		}
		.no-price { font-size: 32rpx; color: #6f8fae; }
	}
	.pub-date {
		color: #3c5a7d;
		font-size: 28rpx;
		display: flex;
		align-items: center;
		gap: 10rpx;
	}
	.stats-row {
		display: flex;
		gap: 50rpx;
		font-size: 30rpx;
		color: #1f3a5f;
		border-top: 2rpx dashed #bccde0;
		padding-top: 30rpx;
		margin-top: 10rpx;

		.thumb-btn {
			display: flex;
			align-items: center;
			gap: 8rpx;
			color: #d44c4c;
			&.thumbed .fa { font-weight: 900; }
		}
		.fa-comment { color: #2b6cac; }
	}
	.service-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 30rpx;
		font-size: 26rpx;
		color: #2f4b6e;
		.fa { color: #2a7f62; width: 36rpx; }
	}
	.action-buttons {
		display: flex;
		gap: 20rpx;
		margin: 20rpx 0;
		flex-wrap: wrap;
		.btn {
			flex: 1 1 200rpx;
			padding: 20rpx 30rpx;
			border-radius: 60rpx;
			font-weight: 600;
			border: none;
			background: #1d3557;
			color: #fff;
			box-shadow: 0 4rpx 12rpx rgba(29,53,87,0.2);
			&.btn-secondary {
				background: #fff;
				color: #1d3557;
				border: 2rpx solid #1d3557;
			}
		}
	}
	.shop-info {
		color: #2b4b75;
		font-size: 26rpx;
		border-top: 2rpx dashed #cbd6e6;
		padding-top: 20rpx;
		.fa { color: #d97706; margin-right: 10rpx; }
	}
}

/* 评论区 */
.comments-section {
	background: #fff;
	border-radius: 30rpx;
	padding: 40rpx;
	margin-bottom: 30rpx;
	.section-title {
		font-size: 36rpx;
		font-weight: 600;
		color: #1d3557;
		border-left: 8rpx solid #3f6ab3;
		padding-left: 20rpx;
		display: block;
		margin-bottom: 30rpx;
	}
	.comment-list {
		display: flex;
		flex-direction: column;
		gap: 30rpx;
	}
	.comment-item {
		display: flex;
		gap: 20rpx;
		border-bottom: 2rpx solid #e3eaf2;
		padding-bottom: 20rpx;
	}
	.comment-avatar image {
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		background: #cbd9ed;
	}
	.comment-content {
		flex: 1;
		.comment-user { font-weight: 600; color: #1d3557; margin-right: 20rpx; }
		.comment-text { color: #2b405a; }
	}
	.no-comment {
		color: #6f8fae;
		text-align: center;
		padding: 40rpx;
		background: #f4f9ff;
		border-radius: 20rpx;
	}
}

/* 静态详情区 */
.details-section {
	background: #fff;
	border-radius: 30rpx;
	padding: 40rpx;
	.section-title {
		font-size: 36rpx;
		font-weight: 600;
		color: #1d3557;
		border-left: 8rpx solid #3f6ab3;
		padding-left: 20rpx;
		display: block;
		margin-bottom: 20rpx;
	}
	.desc-text {
		color: #2e405b;
		line-height: 1.7;
		background: #f9fcff;
		padding: 30rpx;
		border-radius: 20rpx;
		margin-bottom: 40rpx;
		text { display: block; margin-bottom: 10rpx; }
	}
	.specs-card {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300rpx, 1fr));
		gap: 20rpx;
		background: #f5f9ff;
		padding: 30rpx;
		border-radius: 20rpx;
		.spec-item {
			display: flex;
			justify-content: space-between;
			border-bottom: 2rpx dotted #bed0e7;
			padding: 10rpx 0;
		}
		.spec-label { font-weight: 600; color: #1d3557; }
		.spec-value { color: #38658f; }
	}
	.recommend-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 20rpx;
		margin-top: 30rpx;
		.recommend-item {
			background: #f3f8ff;
			border-radius: 20rpx;
			padding: 20rpx;
			text-align: center;
			border: 2rpx solid #e0ecfa;
		}
		.rec-img {
			height: 140rpx;
			background: #d9e5f5;
			border-radius: 16rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			color: #638bbf;
			font-size: 60rpx;
			margin-bottom: 10rpx;
		}
		.rec-name { font-weight: 500; color: #1d3557; font-size: 26rpx; }
		.rec-price { color: #b04545; font-weight: 600; font-size: 28rpx; }
	}
}

/* 底部 */
.footer {
	margin-top: 60rpx;
	text-align: center;
	color: #6d8bb0;
	border-top: 2rpx solid #d0dfef;
	padding: 30rpx 0 20rpx;
	font-size: 26rpx;
}
</style>