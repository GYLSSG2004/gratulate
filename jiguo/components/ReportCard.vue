<template>
	<view class="report-wrap">
		<view class="top-wrap" >
			<view class="report-image" :style="'height:'+imageHeight">
				<image :src="image" :style="'height:'+imageHeight"></image>
			</view>
			
			<view :class="'other-info '+(mode=='full'?'float':'')">
				<view class="report-title">{{title}}</view>
				<view v-if="mode=='full'" class="user-head">
					<image :src="userHead"></image>
				</view>
				<view class="user-name">
					<text v-if="mode=='simple'">●</text>
					<text :style="'color:'+(mode=='simple'?'gray':'red')">{{userName}}</text>
				</view>
				<view class="pub-date" v-if="mode=='full'">
					{{pubDate}}
				</view>
				<view class="report-comment">
					<uni-icons type="chat"></uni-icons>
					<text>{{commentCount}}</text>
				</view>
				<view class="report-thumb" @tap.stop="doThumb">
					<uni-icons type="hand-up" :color="thumbed?'red':''"></uni-icons>
					<text>{{thumbCount}}</text>
				</view>
			</view>
		</view>
		<view v-if="mode=='full'&&reportCount>1" class="try-item-info" @tap.stop="doMore">
			关于{{itemName}}还有{{reportCount-1}}篇报告，点击查看
		</view>
	</view>
</template>


<script>
	import UniIcons from "@/components/uni-icons/uni-icons.vue"
	export default{
		name:"ReportCard",
		data(){
			return{
				
			};
		},
		methods:{
					doThumb(){
						this.$emit("clickthumb");
					},
					doMore(){
						this.$emit("clickmore");
					}
				},

		components:{
			UniIcons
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
			
			// thumbCount:{
			// 	type:Boolean,
			// 	required: true,
			// 	default:false
			// },
			thumbCount: {
			    type: Number,  // 修改为 Number
			    required: true,
			    default: 0  // 默认值改为 0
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
			},
			userName: {
						type: String,
						default: ""
					},
			userHead:{
				type:String,
				required:false,
			},
			pubDate:{
				type:String,
				required:true,
			},
			itemName:{
				type:String,
				required:false,
			},
			reportCount:{
				type:Number,
				required:false
			},
			mode:{
				type:String,
				required:false,
				default:"full"
			}
					
		}
	}
	
</script>


	 <style scoped lang="scss">
	 	.report-wrap {
	 		.top-wrap {
	 			border: 2rpx solid #eee;
	 			position: relative;
	 			
	 			.report-image image {
	 				width: 100%;
	 			}
	 
	 			.report-title {
	 				font-size: 40rpx;
	 				color: #555;
	 				width: 100%;
	 				padding-bottom: 20rpx;
	 			}
	 
	 			.other-info {
	 				width: 100%;
	 				
	 				&.float{
	 					position: absolute;
	 					bottom: 0rpx;
	 					padding-bottom: 20rpx;
	 					background-color: rgba(255,255,255,0.7);
	 				}
	 				
	 				view {
	 					float: left;
	 
	 					&.report-comment,
	 					&.report-thumb {
	 						float: right;
	 					}
	 				}
	 
	 				&::after {
	 					content: "";
	 					display: block;
	 					clear: both;
	 				}
	 
	 				.user-head {
	 					width: 40rpx;
	 					height: 40rpx;
	 					image {
	 						width: 100%;
	 						height: 100%;
	 						border-radius: 50%;
	 					}
	 				}
	 
	 				.user-name {
	 					padding-left: 10rpx;
	 					font-size: 26rpx;
	 				}
	 			}
	 
	 			.pub-date {
	 				color: gray;
	 				padding-left: 20rpx;
	 				font-size: 26rpx
	 			}
	 		}
	 
	 		.try-item-info {
	 			margin-top: 10rpx;
	 			border: 2rpx solid #eee;
	 			font-size: 26rpx;
	 			color: gray;
	 			padding: 10rpx;
	 			text-align: center;
	 		}
	 	}
	 </style>
      

