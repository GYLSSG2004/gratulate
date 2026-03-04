<template>
	<view class="try-card-wrap">
		<view class="try-image">
			<image :src="image" :style="'height:'+imageHeight"></image>
		</view>
		<!-- 空格加单引号 -->
		<view :class="'try-category '+(category=='首发'?'dz':'ty')">{{category}}</view>
		<view class="try-title">{{title}}</view>
		<view :class="'try-status '+status">
			<view class="try-price-quantity">
				<view class="price">{{price}}</view>
				<view class="quantity">{{quantity}}台</view>
			</view>

			<view class="try-apply-count">
				<text>{{applyCount}}</text>申请
			</view>

			<view class="try-last-line">
				<text v-if="status=='apply'">剩余时间{{remainDays}}天</text>
				<text v-else-if="status=='try'"@tap.stop="doViewList">查看使用名单</text>
				<text v-else>报告数量：{{reportCount}}</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: "TryCard",
		data() {
			return {

			};
		},
		methods:{
			doViewList(){
				this.$emit("clickViewList");
			}
		},
		props: {
			id: {
				type: Number,
				required: true
			},
			title: {
				type: String,
				required: true
			},
			image: {
				type: String,
				required: true
			},
			category: {
				type: String,
				required: true
			},
			status: {
				type: String,
				required: true
			},
			price: {
				type: [Number, String],
				required: true,
				default: "暂无"
			},
			quantity: {
				type: Number,
				required: true
			},
			applyCount: {
				type: Number,
				required: true
			},
			reportCount: {
				type: Number,
				required: false
			},
			remainDays: {
				type: Number,
				required: false
			},
			imageHeight: {
				type: String,
				required: false,
				default: "320rpx"
			}
		}
	}
</script>

<style scoped lang="scss">
	
	.try-card-wrap {
		position: relative;
		width: 100%;
		border-radius: 20rpx;
		padding-bottom: 30rpx;

		.try-image image {
			width: 100%;
			border-radius: 20rpx 20rpx 0 0;
		}

		.try-category {
			position: absolute;
			top: 0;
			right: 0;
			border-radius: 0 20rpx 0 20rpx;
			padding: 4rpx 8rpx;

			&.ty {
				background-color: yellow;
				color: lightsalmon;
			}

			&.dz {
				background-color: red;
				color: yellow;
			}
		}

		.try-title {
			font-size: 40rpx;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		.try-price-quantity {
			display: flex;
			justify-content: space-evenly;
			width: 300rpx;
			margin: 0 auto;

			view {
				width: 120rpx;
				border: 1px solid gray;
				text-align: center;
				box-sizing: border-box;
				padding: 4rpx 10rpx;
				font-size: 24rpx;
			}
		}

		.try-apply-count {
			text-align: center;

			text {
				color: red;
			}
		}

		.try-last-line {
			text-align: center;
		}

		.try-status {
			&.try {
				.try-price-quantity view {
					border-color: green;
					color: green;
				}
				.try-last-line{
					color: green;
				}
			}

			&.apply {
				.try-price-quantity view {
					border-color: red;
					color: red;
				}
				.try-last-line{
					color: red;
				}
			}
			&.end {
				.try-price-quantity view {
					border-color: gray;
					color: gray;
				}
				.try-last-line{
					color: gray;
				}
			}
		}
	}
</style>