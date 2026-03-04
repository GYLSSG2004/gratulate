<template>
	<view class="title-bar-wrap">
		<view :class="'title-icon iconfont '+icon"></view>
		<view class="title-text">{{title}}</view>
		<view class="title-link" @tap="gotoMore">更多</view>
		
	</view>
</template>

<script>
	export default {
		name:"TitleBar",
		data() {
			return {
				
			};
		},
		props:{
			title:String,
			icon:String,
			url:String,
			isTab:{
				type:Boolean,
				required:true,
				default:false
				
			}
			
		},
		methods:{
			gotoMore(){
				if(this.isTab){
					uni.switchTab({
						url:this.url
					})
				}else{
				uni.navigationTo({
					url:this.url
					
				})
				}
			}
		}
	}
</script>

<style scoped>
		.title-bar-wrap{
			padding: 20rpx;
		}
		.title-bar-wrap view{
			float: left;
		}
		.title-bar-wrap::after{
			display: block;
			content: "";
			clear: both;
		}
		.title-bar-wrap .title-link{
			float: right;
			font-size: 24rpx;
			color:gray;
			font-weight: bold;
		}
		.title-bar-wrap .title-icon{
			color: red;
			font-size:60rpx;
		}
		.title-bar-wrap .title-text{
			font-size:50rpx;
			margin-left:20rpx;
			font-weight: bold;
			font-family: "STheiti";
		}


</style>