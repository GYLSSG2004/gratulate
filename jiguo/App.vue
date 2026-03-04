// App.vue
<script>
    import TitleBar from '@/components/TitleBar.vue'
    export default {
        onLaunch: function() {
            console.log('App Launch')
            // 初始化时从本地存储加载用户信息
            const user = uni.getStorageSync("user");
            if (user) {
                this.globalData.user = user;
            }
        },
        onShow: function() {
            console.log('App Show')
        },
        onHide: function() {
            console.log('App Hide')
        },
        globalData: {
            imageServer: "http://127.0.0.1:8088/images/",
            user: null
        },
        components: {
            TitleBar
        }
    }
</script>

<style>
	@import url(common/iconfont.css);
	/*每个页面公共css */
	.status_bar{
		height: var(--status-bar-height);
		width: 100%;
	}
	.icon-big{
		font-size: 64rpx;
	}
	.icon-red{
		color: red;
	}
	.split{
		height: 20rpx;
		background-color: lightgray;
	}
</style>
