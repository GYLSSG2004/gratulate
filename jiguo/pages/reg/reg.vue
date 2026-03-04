<template>
	<view>
		<view class="status_bar"></view>
		
		<!-- 顶部导航栏 -->
		<view class="nav-bar">
			<view class="nav-back" @tap="goBack">
				<uni-icons type="arrowleft" size="24" color="#333"></uni-icons>
				<text class="nav-title">注册</text>
			</view>
		</view>
		
		<!-- 注册表单 -->
		<view class="register-container">
			<!-- 表单标题 -->
			<view class="form-header">
				<view class="form-title">注册交易平台账号</view>
				<view class="form-subtitle">加入我们，体验智能生活</view>
			</view>
			
			<!-- 注册表单 -->
			<view class="form-section">
				<view class="input-group">
					<view class="input-icon">
						<uni-icons type="person" color="#3cc51f" size="20"></uni-icons>
					</view>
					<view class="input-field">
						<input 
							type="text" 
							v-model="formData.username" 
							placeholder="请输入姓名"
							maxlength="20"
							placeholder-class="placeholder-style"
						/>
					</view>
				</view>
				
				<view class="input-group">
					<view class="input-icon">
						<uni-icons type="phone" color="#3cc51f" size="20"></uni-icons>
					</view>
					<view class="input-field">
						<input 
							type="number" 
							v-model="formData.phone" 
							placeholder="请输入手机号"
							maxlength="11"
							placeholder-class="placeholder-style"
						/>
					</view>
				</view>
				
				<view class="input-group">
					<view class="input-icon">
						<uni-icons type="locked" color="#3cc51f" size="20"></uni-icons>
					</view>
					<view class="input-field">
						<input 
							type="password" 
							v-model="formData.password" 
							placeholder="请输入密码(6-20位)"
							maxlength="20"
							placeholder-class="placeholder-style"
						/>
					</view>
				</view>
				
				<view class="input-group">
					<view class="input-icon">
						<uni-icons type="locked" color="#3cc51f" size="20"></uni-icons>
					</view>
					<view class="input-field">
						<input 
							type="password" 
							v-model="formData.confirmPassword" 
							placeholder="请确认密码"
							maxlength="20"
							placeholder-class="placeholder-style"
						/>
					</view>
				</view>
			</view>
			
			<!-- 注册按钮 -->
			<view class="btn-section">
				<button class="register-btn" @tap="doRegister" :disabled="loading">
					{{ loading ? '注册中...' : '注册' }}
				</button>
			</view>
			
			<!-- 跳转到登录 -->
			<view class="login-link" @tap="goToLogin">
				已有账号？立即登录
			</view>
		</view>
	</view>
</template>

<script>
	import UniIcons from "@/components/uni-icons/uni-icons.vue"
	
	export default{
		data(){
			return{
				formData: {
					username: '',
					phone: '',
					password: '',
					confirmPassword: ''
				},
				loading: false
			}
		},
		components: {
			UniIcons
		},
		methods:{
			goBack(){
				uni.navigateBack();
			},
			
			goToLogin() {
				uni.navigateTo({
					url: '/pages/login/login'
				});
			},
			
			async doRegister() {
			    // 表单验证
			    if (!this.validateForm()) {
			        return;
			    }
			    
			    this.loading = true;
			    
			    // 构造请求数据，匹配后端接口要求
			    const requestData = {
			        name: this.formData.username,      // 后端User实体的name字段
			        phone: String(this.formData.phone), // 后端User实体的phone字段
			        password: this.formData.password,   // 后端User实体的password字段
			        confirm: this.formData.confirmPassword // 后端需要的confirm参数
			    };
			    
			    console.log('注册请求数据:', requestData);
			    
			    uni.request({
			        url: 'http://localhost:8088/user/register', // 后端接口路径，匹配@RequestMapping("user")
			        method: 'POST',
			        data: requestData,
			        header: {
			            'Content-Type': 'application/x-www-form-urlencoded'
			        },
			        success: (res) => {
			            this.loading = false;
			            console.log('注册响应:', res);
			            console.log('响应状态码:', res.statusCode);
			            console.log('响应数据code:', res.data.code);
			            console.log('响应数据message:', res.data.message);
			            
			            // 调试：显示完整的响应结构
			            console.log('完整响应结构:', JSON.stringify(res.data, null, 2));
			            
			            // 根据后端JsonData格式处理响应
			            // 首先检查是否有错误信息
			            if (res.data.code === 200||res.data.code === 0) {
			                uni.showToast({
			                    title: '注册成功',
			                    icon: 'success'
			                });
			                
			                // 可以保存用户信息到本地存储（如果需要自动登录）
			                if (res.data.data) {
			                    uni.setStorageSync('user', res.data.data);
			                }
			                
			                setTimeout(() => {
			                    uni.navigateTo({
			                        url: '/pages/login/login'
			                    });
			                }, 1500);
			            } else {
			                // 根据错误码显示具体错误信息
			                let errorMessage = '注册失败';
			                
			                // 如果后端返回了message，使用它
			                if (res.data.message) {
			                    errorMessage = res.data.message;
			                } else if (res.data.msg) {
			                    errorMessage = res.data.msg;
			                }
			                
			                // 如果有具体的错误码，显示更详细的错误信息
			                if (res.data.code) {
			                    switch(res.data.code) {
			                        case 405:
			                            errorMessage = '手机号不能为空';
			                            break;
			                        case 406:
			                            errorMessage = '密码不能为空';
			                            break;
			                        case 407:
			                            errorMessage = '名称不能为空';
			                            break;
			                        case 408:
			                            errorMessage = '确认密码不能为空';
			                            break;
			                        case 409:
			                            errorMessage = '手机号格式错误';
			                            break;
			                        case 410:
			                            errorMessage = '密码格式错误';
			                            break;
			                        case 411:
			                            errorMessage = '用户注册失败';
			                            break;
			                        case 412:
			                            errorMessage = res.data.message || '注册异常';
			                            break;
			                        case 413:
			                            errorMessage = '确认密码与密码不一致';
			                            break;
			                        default:
			                            // 如果是其他错误码，显示通用错误信息
			                            errorMessage = `注册失败，错误码：${res.data.code}`;
			                    }
			                }
			                
			                uni.showToast({
			                    title: errorMessage,
			                    icon: 'error'
			                });
			            }
			        },
			        fail: (error) => {
			            this.loading = false;
			            console.error('注册失败:', error);
			            uni.showToast({
			                title: '网络错误，请重试',
			                icon: 'error'
			            });
			        }
			    });
			},
			
			// 表单验证
			validateForm() {
				if (!this.formData.username.trim()) {
					uni.showToast({
						title: '请输入姓名',
						icon: 'error'
					});
					return false;
				}
				
				if (!this.formData.phone.trim()) {
					uni.showToast({
						title: '请输入手机号',
						icon: 'error'
					});
					return false;
				}
				
				// 手机号格式验证，匹配后端正则：1\\d{10}
				const phoneReg = /^1\d{10}$/;
				if (!phoneReg.test(this.formData.phone)) {
					uni.showToast({
						title: '手机号格式不正确',
						icon: 'error'
					});
					return false;
				}
				
				if (!this.formData.password) {
					uni.showToast({
						title: '请输入密码',
						icon: 'error'
					});
					return false;
				}
				
				// 密码长度验证，匹配后端正则：.{6,20}
				if (this.formData.password.length < 6 || this.formData.password.length > 20) {
					uni.showToast({
						title: '密码长度为6-20位',
						icon: 'error'
					});
					return false;
				}
				
				if (!this.formData.confirmPassword) {
					uni.showToast({
						title: '请确认密码',
						icon: 'error'
					});
					return false;
				}
				
				if (this.formData.password !== this.formData.confirmPassword) {
					uni.showToast({
						title: '两次密码不一致',
						icon: 'error'
					});
					return false;
				}
				
				return true;
			}
		}
	}
</script>

<style scoped>
/* 全局页面背景 */
page {
	background-color: #f5f7fa;
}

.status_bar {
	height: var(--status-bar-height);
	width: 100%;
	background-color: #ffffff;
}

/* 导航栏 - 增加轻微阴影 */
.nav-bar {
	padding: 20rpx 30rpx;
	background-color: #ffffff;
	box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.03);
	position: relative;
	z-index: 10;
}

.nav-back {
	display: flex;
	align-items: center;
}

.nav-title {
	font-size: 36rpx;
	font-weight: 600;
	margin-left: 20rpx;
	color: #1a1a1a;
	letter-spacing: 0.5rpx;
}

/* 主容器 */
.register-container {
	padding: 40rpx 40rpx 60rpx;
}

/* 标题区域 */
.form-header {
	margin-bottom: 60rpx;
	text-align: left;
}

.form-title {
	font-size: 48rpx;
	font-weight: 700;
	color: #1a1a1a;
	margin-bottom: 16rpx;
	line-height: 1.2;
}

.form-subtitle {
	font-size: 28rpx;
	color: #8e98a3;
	letter-spacing: 0.3rpx;
}

/* 表单卡片区域 */
.form-section {
	margin-top: 20rpx;
}

/* 输入组 - 独立卡片样式 */
.input-group {
	display: flex;
	align-items: center;
	background-color: #ffffff;
	border-radius: 24rpx;
	padding: 24rpx 32rpx;
	margin-bottom: 30rpx;
	box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.02), 0 2rpx 6rpx rgba(0, 0, 0, 0.03);
	transition: box-shadow 0.25s ease, transform 0.2s ease;
	border: 2rpx solid transparent; /* 预留边框位，避免focus时抖动 */
}

/* 输入组获得焦点效果 */
.input-group:focus-within {
	box-shadow: 0 0 0 4rpx rgba(60, 197, 31, 0.15), 0 8rpx 24rpx rgba(0, 0, 0, 0.06);
	border-color: rgba(60, 197, 31, 0.2);
}

/* 图标容器 */
.input-icon {
	margin-right: 24rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 48rpx;
	color: #3cc51f;
}

/* 图标本身微调 */
.input-icon .uni-icons {
	font-size: 44rpx !important; /* 覆盖默认大小，使图标更清晰 */
}

/* 输入框容器 */
.input-field {
	flex: 1;
}

.input-field input {
	width: 100%;
	height: 80rpx;
	line-height: 80rpx;
	font-size: 32rpx;
	color: #1e2a3a;
	background: transparent;
	border: none;
	outline: none;
	padding: 0;
}

/* 自定义placeholder样式 */
.placeholder-style {
	color: #b4bcc6;
	font-size: 30rpx;
	font-weight: 300;
}

/* 按钮区域 */
.btn-section {
	margin-top: 100rpx;
}

.register-btn {
	background: linear-gradient(145deg, #3cc51f, #2eae12);
	color: #ffffff;
	border-radius: 60rpx;
	height: 96rpx;
	line-height: 96rpx;
	font-size: 36rpx;
	font-weight: 600;
	border: none;
	box-shadow: 0 12rpx 28rpx rgba(60, 197, 31, 0.25);
	transition: all 0.2s ease;
	letter-spacing: 1rpx;
}

.register-btn:active {
	opacity: 0.85;
	transform: scale(0.98);
	box-shadow: 0 6rpx 14rpx rgba(60, 197, 31, 0.3);
}

.register-btn[disabled] {
	background: linear-gradient(145deg, #b0d8a3, #9fc092);
	box-shadow: none;
	opacity: 0.7;
	transform: none;
	color: rgba(255, 255, 255, 0.9);
}

/* 登录链接 */
.login-link {
	text-align: center;
	margin-top: 60rpx;
	color: #3cc51f;
	font-size: 30rpx;
	font-weight: 500;
	padding: 20rpx 0;
	/* 增大点击区域 */
	display: inline-block;
	width: 100%;
}

.login-link:active {
	opacity: 0.7;
}

/* 适配不同屏幕下的一致性 */
@media (prefers-color-scheme: light) {
	/* 保留现有风格 */
}
</style>