// store.js
const store = {
    state: {
        user: null
    },
    
    // 设置用户信息
    setUser(user) {
        this.state.user = user;
        // 同时存储到本地
        if(user) {
            uni.setStorageSync("user", JSON.stringify(user));
        } else {
            uni.removeStorageSync("user");
        }
    },
    
    // 获取用户信息
    getUser() {
        if(!this.state.user) {
            const userStr = uni.getStorageSync("user");
            if(userStr) {
                try {
                    this.state.user = JSON.parse(userStr);
                } catch(e) {
                    this.state.user = null;
                }
            }
        }
        return this.state.user;
    },
    
    // 清空用户信息
    clearUser() {
        this.state.user = null;
        uni.removeStorageSync("user");
    }
};

export default store;