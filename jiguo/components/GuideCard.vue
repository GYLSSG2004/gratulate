<template>
	  <view class="cool-card-wrap">
		<view class="cool-image">
			<image :src="image" :style="'height'+imageHeight"></image>
		</view>
		
		<view class="cool-title">{{title}}</view>
		<view class="cool-other">
			
			<view class="cool-thumb" @tap.stop="doThumb">
				<text :class="'iconfont icon-dianzan '+(thumbed?'active':'')"></text>
				<text>{{thumbCount}}</text>
			</view>
			<view class="cool-comment">
				<text class="iconfont icon-comment"></text>
				<text>{{commentCount}}</text>
			</view>
		</view>
	  </view>
</template>


<script>
	export default {
		name:"GuideCard",
		data() {
			return {
				
			};
		},
		methods:{
			doThumb(id){
				// uni.showToast({
				// 	title:"点赞或取消点赞"
				// })
				//this.thumbed=!this.thumbed;
				this.$emit("clickThumb")
			}
			
		},
		props:{
					id:{
						type:Number,
						required:true
					},
					
					title:{
						type:String,
						required:true
					},
					image:{
						type:String,
						required:true
					},
					
					thumbCount:{
						type:Number,
						required:true
					},
					commentCount:{
						type:Number,
						required:true
					},
					thumbed:{
						type:Boolean,
						required: true,
						default:false
					},
					imageHeight:{
						type:String,
						required:false,
						default:"320rpx"
					}
				}

	}
</script>

<style scoped lang="scss">
	.cool-card-wrap {
		width: 100%;
		padding-bottom: 20rpx;

		.cool-image image {
			width: 100%;
		}

		

		.cool-title {
			font-size: 24rpx;
			color: darkgray;
			padding-left: 20rpx;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		.cool-other {
			view {
				float: left;
			}

			

			.cool-comment,
			.cool-thumb {
				float: right;
				margin-right: 10rpx;
				font-size: 28rpx;
				text:last-child{
					font-size: 20rpx;
				}
			}

			.active {
				color: red;
			}
		}

		.cool-other::after {
			content: "";
			display: block;
			clear: both;
		}
	}
</style>
