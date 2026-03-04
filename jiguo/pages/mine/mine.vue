<template>
	<view class="mine-wrap">
		<view class="top-wrap">
			<view v-if="user!=null" class="exit-view" @tap="doExit()">
				<uni-icons type="upload" size="24" color="white"></uni-icons>
			</view>
			<!-- 未登录状态 -->
			<view v-if="user==null" class="top-view">
				<view class="head-image">
					<uni-icons type="person" size="100rpx"></uni-icons>
				</view>
				<view class="user-name" @tap="gotoLogin">点击登录</view>
			</view>
			
			<!-- 已登录状态 -->
			<view v-else class="top-view">
				<view class="head-image">
					<image :src="imageServer+user.image" mode=""></image>
					<view class="edit-icon"><uni-icons type="compose" color="white" size="18"></uni-icons></view>
				</view>
				<view class="user-info">
					<view class="user-name">{{user.name}}</view>
					<view class="user-sologan">个性签名</view>
					<view class="user-other">
						<view>关注</view>
						<view class="cyan">{{user.followCount || 0}}</view>
						<view>|</view>
						<view>粉丝</view>
						<view class="cyan">{{user.fansCount || 0}}</view>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 已登录才显示下半部分 -->
		<view v-if="user!=null" class="bottom-wrap">
			<view class="user-list-view">
				<view class="user-item">
					<uni-icons type="list"></uni-icons>
					<text>我的订单</text>
					<uni-icons type="forward"></uni-icons>
				</view>
				<view class="user-item">
					<uni-icons type="heart"></uni-icons>
					<text>我的关注</text>
					<uni-icons type="forward"></uni-icons>
				</view>
				<view class="user-item">
					<uni-icons type="star"></uni-icons>
					<text>我的收藏</text>
					<uni-icons type="forward"></uni-icons>
				</view>
				<view class="user-item">
					<uni-icons type="calendar"></uni-icons>
					<text>我的发布</text>
					<uni-icons type="forward"></uni-icons>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	// 引入uni-icons组件
	import UniIcons from "@/components/uni-icons/uni-icons.vue"
	
	export default {
		components: {
			UniIcons
		},
		data() {
			return {
				user: null, // 用户信息，初始为null表示未登录
				imageServer: "http://your-image-server.com/", // 图片服务器地址，请根据实际情况修改
			}
		},
		
		
		onLoad() {
			this.imageServer=getApp().globalData.imageServer;
			// this.user=uni.getStorageSync("user");
		},
		onShow() {
			// 页面显示时检查登录状态
			// this.checkLoginStatus()
			this.user=uni.getStorageSync("user");
			if(this.user==""){
				this.user=null;
			}
		},
		methods: {
			// 检查登录状态
			checkLoginStatus() {
				const app = getApp()
				if (app.globalData.user) {
					this.user = app.globalData.user
				} else {
					this.user = null
				}
			},
			
			// 跳转到登录页面
			gotoLogin() {
				uni.navigateTo({
					url: '/pages/login/login' // 请根据你的实际页面路径修改
				})
			},
			doExit(){
				uni.request({
					url:"/api/user/logoff"
				})
				this.user=null;
				uni.removeStorageSync("user");
			}
		}
	}
</script>

<style scoped lang="scss">
.mine-wrap {
  min-height: 100vh;
  background-color: #f8f8f8;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

/* 顶部区域 - 渐变背景 */
.top-wrap {
  position: relative;
  background: linear-gradient(145deg, #4cd964, #2ecc71);
  padding: 30rpx 30rpx 60rpx;
  border-bottom-left-radius: 48rpx;
  border-bottom-right-radius: 48rpx;
  box-shadow: 0 8rpx 20rpx rgba(46, 204, 113, 0.3);

  .exit-view {
    position: absolute;
    top: 30rpx;
    right: 30rpx;
    z-index: 10;
    width: 64rpx;
    height: 64rpx;
    background-color: rgba(255, 255, 255, 0.25);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.2s;

    &:active {
      background-color: rgba(255, 255, 255, 0.4);
    }
  }

  .top-view {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 20rpx;

    .head-image {
      position: relative;
      width: 140rpx;
      height: 140rpx;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
      border: 4rpx solid rgba(255, 255, 255, 0.6);

      image {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
        background-color: #fff;
      }

      .edit-icon {
        position: absolute;
        bottom: 0;
        right: 0;
        width: 44rpx;
        height: 44rpx;
        background-color: #2c3e50;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2rpx solid #fff;
        box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.2);
      }
    }

    .user-name {
      margin-top: 20rpx;
      font-size: 44rpx;
      font-weight: 600;
      color: #fff;
      text-shadow: 0 2rpx 4rpx rgba(0,0,0,0.1);
    }

    .user-sologan {
      margin-top: 8rpx;
      font-size: 28rpx;
      color: rgba(255, 255, 255, 0.9);
      letter-spacing: 0.5rpx;
    }

    .user-other {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 30rpx;
      background-color: rgba(255, 255, 255, 0.2);
      border-radius: 60rpx;
      padding: 16rpx 36rpx;
      gap: 24rpx;

      view {
        font-size: 28rpx;
        color: #fff;
        font-weight: 400;
      }

      .cyan {
        font-weight: 600;
        color: #fffc;
        background-color: rgba(0,0,0,0.1);
        padding: 4rpx 12rpx;
        border-radius: 30rpx;
      }
    }
  }
}

/* 底部卡片区域 */
.bottom-wrap {
  margin: 30rpx 20rpx 20rpx;
  background-color: #fff;
  border-radius: 32rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  overflow: hidden;

  .user-list-view {
    .user-item {
      display: flex;
      align-items: center;
      padding: 28rpx 32rpx;
      border-bottom: 2rpx solid #f0f0f0;
      transition: background-color 0.2s;

      &:active {
        background-color: #f9f9f9;
      }

      &:last-child {
        border-bottom: none;
      }

      uni-icons:first-child {
        margin-right: 28rpx;
        color: #4cd964;
        font-size: 40rpx;
      }

      text {
        flex: 1;
        font-size: 32rpx;
        font-weight: 400;
        color: #333;
      }

      uni-icons:last-child {
        color: #aaa;
        font-size: 36rpx;
      }
    }
  }
}

/* 未登录状态提示 */
.top-view .head-image uni-icons[type="person"] {
  color: #fff;
  font-size: 80rpx;
}
</style>