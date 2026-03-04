<template>
	<view class="login-wrap">
		<!-- 状态栏 -->
		<view class="status_bar"></view>
		<!-- 顶部logo和标题 -->
		<view class="logo-section">
			<view class="logo-title">
				<view class="main-title">二手交易管理系统</view>
				<view class="sub-title">打造方便生活</view>
			</view>
		</view>
		
		<!-- 登录表单 - 卡片区域 -->
		<view class="form-card">
			<view class="form-section">
				<view class="input-group">
					<view class="input-icon">
						<uni-icons type="phone" color="#3cc51f" size="28"></uni-icons>
					</view>
					<view class="input-field">
						<input type="text" v-model="phone" placeholder="请输入手机号" placeholder-class="placeholder-style" />
					</view>
				</view>
				
				<view class="input-group">
					<view class="input-icon">
						<uni-icons type="locked" color="#3cc51f" size="28"></uni-icons>
					</view>
					<view class="input-field">
						<input type="password" v-model="password" placeholder="请输入密码" placeholder-class="placeholder-style" />
					</view>
				</view>
			</view>
			
			<!-- 注册和忘记密码 - 使用flex布局 -->
			<view class="action-links">
				<view class="register-now">
					<navigator url="/pages/reg/reg" open-type="navigate">马上注册</navigator>
				</view>
				<view class="forget-password">忘记密码？</view>
			</view>
			
			<!-- 登录按钮 -->
			<view class="login-btn-section">
				<button class="login-button" @tap="doLogin" hover-class="button-hover">登录</button>
			</view>
		</view>
		
		<!-- 第三方登录 - 美化分隔线及图标 -->
		<view class="third-party-login">
			<view class="divider">
				<span class="divider-text">第三方登录</span>
			</view>
			<view class="third-party-icons">
				<view class="third-party-item" hover-class="icon-hover">
					<view class="icon-circle weixin-bg">
						<uni-icons type="weixin" size="32" color="#ffffff"></uni-icons>
					</view>
					<text>微信</text>
				</view>
				<view class="third-party-item" hover-class="icon-hover">
					<view class="icon-circle qq-bg">
						<uni-icons type="qq" size="32" color="#ffffff"></uni-icons>
					</view>
					<text>QQ</text>
				</view>
				<view class="third-party-item" hover-class="icon-hover">
					<view class="icon-circle weibo-bg">
						<uni-icons type="weibo" size="32" color="#ffffff"></uni-icons>
					</view>
					<text>微博</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import UniIcons from "@/components/uni-icons/uni-icons.vue"
	export default {
		data() {
			return {
				phone: "",
				password: ""
			}
		},
		components: {
			UniIcons
		},
		methods: {
		doLogin() {
		    // 表单验证
		    if (!this.phone || !this.password) {
		        uni.showToast({
		            title: "请填写完整信息",
		            icon: "none"
		        });
		        return;
		    }
		    
		    // 手机号格式验证
		    if (!/^1[3-9]\d{9}$/.test(this.phone)) {
		        uni.showToast({
		            title: "请输入正确的手机号",
		            icon: "none"
		        });
		        return;
		    }
		    
		    // 显示加载状态
		    uni.showLoading({
		        title: '登录中...',
		        mask: true
		    });
		    
		    // 发送登录请求
		    uni.request({
		        url: "/api/user/login",
		        method: "GET",
		        header: {
		            'Content-Type': 'application/x-www-form-urlencoded'
		        },
		        data: {
		            phone: this.phone,
		            password: this.password
		        },
		        success: (ret) => {
		            uni.hideLoading();
		            
		            if (ret.data.code) {
		                // 登录失败
		                uni.showToast({
		                    title: ret.data.message || "登录失败",
		                    icon: "none"
		                });
		            } else {
		                // 登录成功
		                const userData = ret.data.data;
		                
		                // 保存用户信息
		                uni.setStorageSync("user", userData);
		                
		                // 如果需要，保存 token
		                if (userData.token) {
		                    uni.setStorageSync("token", userData.token);
		                }
		                
		                uni.showToast({
		                    title: "登录成功",
		                    icon: "success"
		                });
		                
		                // 延迟跳转，让用户看到成功提示
		                setTimeout(() => {
		                    // 跳转到首页或指定的页面
		                    uni.switchTab({
		                        url: "/pages/home/home"
		                    });
		                }, 1500);
		            }
		        },
		        fail: (error) => {
		            uni.hideLoading();
		            uni.showToast({
		                title: "网络错误，请检查网络连接",
		                icon: "none"
		            });
		            console.error("登录请求失败:", error);
		        }
		    });
		}

		}
	}
</script>

<style scoped lang="scss">
// 主题颜色变量
$primary-color: #3cc51f;
$text-color: #333;
$light-text: #999;
$border-radius: 48rpx;
$box-shadow: 0 20rpx 40rpx rgba(0, 0, 0, 0.05);

.login-wrap {
	height: 100vh;
	background: linear-gradient(180deg, #e1f5d6 0%, #ffffff 30%);
	display: flex;
	flex-direction: column;
	align-items: center;
	// 状态栏
	.status_bar {
		height: var(--status-bar-height, 40rpx);
		width: 100%;
	}
}

// Logo 区域
.logo-section {
	width: 100%;
	padding: 60rpx 0 40rpx;
	
	.logo-title {
		text-align: center;
		
		.main-title {
			font-size: 70rpx;
			font-weight: 600;
			color: $primary-color;
			line-height: 1.2;
			text-shadow: 0 6rpx 12rpx rgba(60, 197, 31, 0.2);
			letter-spacing: 4rpx;
		}
		
		.sub-title {
			font-size: 28rpx;
			color: #888;
			margin-top: 10rpx;
			letter-spacing: 2rpx;
		}
	}
}

// 表单卡片 - 提升视觉层次
.form-card {
	width: 630rpx;
	background-color: #ffffff;
	border-radius: 48rpx;
	box-shadow: $box-shadow;
	padding: 50rpx 40rpx;
	margin-top: 20rpx;
	backdrop-filter: blur(10rpx); // 轻微毛玻璃效果
}

.form-section {
	width: 100%;
	
	.input-group {
		display: flex;
		align-items: center;
		background-color: #f8f9fc;
		border-radius: 80rpx;
		margin-bottom: 40rpx;
		padding: 10rpx 20rpx;
		border: 2rpx solid transparent;
		transition: all 0.2s ease;
		
		&:focus-within {
			border-color: $primary-color;
			background-color: #ffffff;
			box-shadow: 0 0 0 6rpx rgba(60, 197, 31, 0.1);
		}
		
		.input-icon {
			width: 80rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			flex-shrink: 0;
		}
		
		.input-field {
			flex: 1;
			padding-right: 20rpx;
			
			input {
				height: 88rpx;
				font-size: 30rpx;
				color: $text-color;
				width: 100%;
			}
			
			.placeholder-style {
				color: #bbb;
				font-size: 28rpx;
			}
		}
	}
}

// 操作链接 - flex 替代浮动
.action-links {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin: 30rpx 0 50rpx;
	padding: 0 10rpx;
	
	.register-now, .forget-password {
		float: none; // 重置浮动
		font-size: 28rpx;
	}
	
	.register-now {
		color: $primary-color;
		font-weight: 500;
		
		navigator {
			display: inline-block;
			padding: 10rpx 0;
			position: relative;
			
			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 0;
				width: 100%;
				height: 2rpx;
				background-color: $primary-color;
				transform: scaleX(0);
				transition: transform 0.2s;
				transform-origin: right;
			}
			
			&:hover::after {
				transform: scaleX(1);
				transform-origin: left;
			}
		}
	}
	
	.forget-password {
		color: #aaa;
		
		&:active {
			color: $primary-color;
		}
	}
}

// 登录按钮
.login-btn-section {
	margin-top: 20rpx;
	
	.login-button {
		width: 100%;
		height: 96rpx;
		background: linear-gradient(145deg, $primary-color, #2a9e12);
		border-radius: 48rpx;
		color: #ffffff;
		font-size: 36rpx;
		font-weight: 600;
		display: flex;
		align-items: center;
		justify-content: center;
		border: none;
		box-shadow: 0 10rpx 20rpx rgba(60, 197, 31, 0.3);
		transition: all 0.2s;
		
		&::after {
			border: none;
		}
		
		&.button-hover {
			transform: scale(0.98);
			opacity: 0.9;
			box-shadow: 0 4rpx 12rpx rgba(60, 197, 31, 0.4);
		}
	}
}

// 第三方登录
.third-party-login {
	width: 630rpx;
	margin: 60rpx auto 0;
	text-align: center;
	
	.divider {
		position: relative;
		margin: 40rpx 0 50rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		
		&::before, &::after {
			content: '';
			flex: 1;
			height: 2rpx;
			background: linear-gradient(90deg, transparent, #ddd, transparent);
		}
		
		.divider-text {
			padding: 0 30rpx;
			font-size: 26rpx;
			color: $light-text;
			font-weight: 400;
			background-color: #ffffff; // 与背景融合，由于整体背景白色底部
			position: relative;
			z-index: 2;
		}
	}
	
	.third-party-icons {
		display: flex;
		justify-content: center;
		align-items: flex-end;
		gap: 60rpx;
	}
	
	.third-party-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		cursor: pointer;
		transition: transform 0.2s;
		
		&.icon-hover {
			transform: translateY(-6rpx);
		}
		
		.icon-circle {
			width: 96rpx;
			height: 96rpx;
			border-radius: 50%;
			display: flex;
			align-items: center;
			justify-content: center;
			margin-bottom: 16rpx;
			box-shadow: 0 8rpx 16rpx rgba(0, 0, 0, 0.1);
			
			&.weixin-bg {
				background: linear-gradient(145deg, #2baf2b, #09BB07);
			}
			&.qq-bg {
				background: linear-gradient(145deg, #3c9ae8, #12B7F5);
			}
			&.weibo-bg {
				background: linear-gradient(145deg, #e6402b, #E6162D);
			}
		}
		
		text {
			font-size: 24rpx;
			color: #666;
			margin-top: 8rpx;
			font-weight: 400;
		}
	}
}

// 重设一些默认样式
button {
	padding: 0;
	margin: 0;
	background: transparent;
	line-height: normal;
	
	&::after {
		border: none;
	}
}

// 移除之前的浮动遗留问题
.register-now, .forget-password {
	float: none !important;
}

// 兼容原样式中一些未使用的类，但保留不污染
</style>