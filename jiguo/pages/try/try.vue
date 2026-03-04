<template>
	<view>
		<view class="try-category">
			<text @tap="changeCategory('dz')" :class="category=='dz'?'current':''">大众试用</text>
			<text @tap="changeCategory('ty')" :class="category=='ty'?'current':''">体验师专享</text>
		</view>
		<view class="try-status">
			<text @tap="changeStatus('all')" :class="status=='all'?'current':''">全部</text>
			<text @tap="changeStatus('apply')" :class="status=='apply'?'current':''">申请中</text>
			<text @tap="changeStatus('try')" :class="status=='try'?'current':''">试用中</text>
			<text @tap="changeStatus('end')" :class="status=='end'?'current':''">已结束</text>
		</view>

		<view class="try-list-view">
			<view class="try-item-view" v-for="cool in tries" :key="cool.id" @tap="gotoTryDetail(cool.id)">
				<try-card :id="cool.id" :title="cool.title" :category="cool.category=='大众试用'? '首发' : cool.category"
					:image="imageServer+cool.image" :status="cool.status" :apply-count="cool.applyCount"
					:price="cool.price" :remain-days="cool.remainDays" :quantity="cool.quantity"
					:report-count="cool.reportCount" :image-height="imageHeight"
					@clickViewList="doViewList(cool.id)"></try-card>
			</view>
			<view v-if="isLast && tries.length > 0" class="bottom-text-tips">===我是有底线的===</view>
		</view>
	</view>
</template>

<script>
	import TryCard from '@/components/TryCard.vue'
	import * as ajax from "@/util/util.js"
	export default {
		data() {
			return {
				category: "dz",
				status: "all",
				isChange: false,
				imageServer: null,
				pn: 1,
				tries: [],
				isLast: false,
				imageHeight: "340rpx"
			}
		},
		components: {
			TryCard
		},
		onLoad() {
			this.imageServer = getApp().globalData.imageServer;
		},

		onShow() {
			this.getData()
		},
		methods: {
			gotoTryDetail(id) {
				uni.navigateTo({
					url: "/pages/try/detail?id=" + id
				})
			},
			doViewList(id) {
				uni.showToast({
					title: "查看：" + id + "的申请暂未实现"
				})
			},
			async getData() {
				let rt = await ajax.get({
					url: "/api/try/list",
					data: {
						category:this.category,
						status:this.status,
						size: 20
					}
				});
				
				if (rt.code) {
					uni.showToast({
						title: rt.message,
						icon: "error"
					})
				} else {
					this.tries = rt.data.list;
					this.isLast=rt.data.isLastPage;
				}
			},
			changeCategory(newcategory) {
			            if(this.category == newcategory) return;
			            this.category = newcategory;
			            this.status = "all";
			            this.getData();
			        },
			        changeStatus(newStatus) {
			            if(this.status == newStatus) return;
			            this.status = newStatus;
			            this.getData();
			        }
		}
	}
</script>

<style scoped lang="scss">
	.try-list-view{
		width: 90%;
		margin: 10rpx auto;
		.try-item-view{
			border: 2rpx solid #eee;
			margin-bottom: 20rpx;
			border-radius: 20rpx;
			box-shadow: 8rpx 8rpx 4rpx lightgray;
		}
	}
	.try-category {
		width: 100%;
		background-color: #FFFFFF;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);

		text {
			display: inline-block;
			width: 50%;
			text-align: center;
			font-size: 32rpx;
			padding: 20rpx 0;
			color: #333;

			&.current {
				color: #e54d42;
				border-bottom: 4rpx #e54d42 solid;
				font-weight: bold;
			}
		}
	}
	
	.try-status {
		width: 100%;
		background-color: #FFFFFF;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);

		text {
			display: inline-block;
			width: 25%; 
			text-align: center;
			font-size: 28rpx; 
			padding: 20rpx 0;
			color: #333;

			&.current {
				color: #e54d42;
				border-bottom: 4rpx #e54d42 solid;
				font-weight: bold;
			}
		}
	}

	.try-item-view {
		margin-bottom: 30rpx;
		padding: 0 20rpx;
	}

	.bottom-text-tips {
		text-align: center;
		color: darkgray;
		padding: 30rpx 0;
		font-size: 28rpx;
	}
</style>