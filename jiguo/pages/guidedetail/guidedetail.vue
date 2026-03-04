<template>
  <div class="container">
    <!-- 顶部导航 -->
    <div class="nav">
      <div class="logo">🏠 极果·生活</div>
      <div class="nav-links">
        <span>首页</span>
        <span>酷品</span>
        <span>改造</span>
        <span>灵感</span>
      </div>
      <div class="icons">
        <span>🔍</span>
        <span>👤</span>
        <span>🛒</span>
      </div>
    </div>

    <!-- 面包屑 -->
    <div class="breadcrumb">
      <span>首页</span> › <span>家居改造</span> ›
      <span>{{ product ? product.title : '商品详情' }}</span>
    </div>

    <!-- 加载中 -->
    <div v-if="loading" class="loading">加载中...</div>

    <!-- 错误提示 -->
    <div v-else-if="error" class="error">{{ error }}</div>

    <!-- 商品详情内容 -->
    <div v-else>
      <!-- 商品主区域 -->
      <div class="product-main">
        <div class="product-gallery">
          <div class="gallery-placeholder">
            <!-- 动态图片，假设图片放在 /images/ 目录下 -->
            <img :src="imageServer + product.image" alt="商品图" style="max-width: 100%; border-radius: 16px;">
          </div>
        </div>
        <div class="product-info">
          <h1>{{ product.title }}</h1>
          <div class="subtitle">15㎡小户型扩容200% · 模块化系统</div>
          <div class="price-box">
            <span class="current-price"><small>¥</small>9,999</span>
            <span class="original-price">¥16,800</span>
            <span class="badge">限时直降</span>
          </div>
          <!-- 可选的动态点赞/评论数展示（如有需要） -->
          <div style="margin: 10px 0; color: #3e5e7e;">
            <span>❤️ {{ product.thumbCount || 0 }}</span>
            <span style="margin-left: 15px;">💬 {{ product.commentCount || 0 }}</span>
            <span style="margin-left: 15px;">📅 {{ product.issueDate || '' }}</span>
          </div>
          <div class="tags">
            <span>🛏️ 隐藏式床</span>
            <span>🛋️ 变形沙发</span>
            <span>🍽️ 折叠餐桌</span>
            <span>👕 智能衣柜</span>
            <span>💡 氛围照明</span>
          </div>
          <div class="services">
            <span>✔️ 免费上门设计</span>
            <span>🚚 包邮包安装</span>
            <span>🛡️ 5年质保</span>
          </div>
          <div class="btn-group">
            <div class="btn">加入购物车</div>
            <div class="btn btn-light">立即购买</div>
          </div>
          <p style="margin-top: 15px; color: #6e8bb0;">⏰ 24期免息，30天无忧退换</p>
        </div>
      </div>

      <!-- 详情选项卡 -->
      <div class="detail-tabs">
        <div class="tab active">方案详情</div>
        <div class="tab">规格参数</div>
        <div class="tab">用户评价 (128)</div>
        <div class="tab">常见问题</div>
      </div>

      <!-- 详情内容（静态） -->
      <div>
        <h3 style="margin: 20px 0 10px;">一键切换 · 小空间的大智慧</h3>
        <p style="color: #2e405b;">
          本套「蜗居豪宅」智能改造方案包含多功能变形家具、嵌入式收纳系统和智能环境控制。白天收起床铺，客厅宽敞明亮；夜晚一键切换，温馨卧室诞生。万元预算即可实现堪比豪宅的生活体验，专为都市青年设计。
        </p>

        <!-- 改造前后对比 -->
        <div class="compare-section">
          <div class="compare-item">
            <div class="icon">📦</div>
            <h4>改造前 · 蜗居</h4>
            <p>拥挤杂乱，功能缺失，朋友来访无处下脚。</p>
          </div>
          <div class="compare-item">
            <div class="icon">🏰</div>
            <h4>改造后 · 豪宅</h4>
            <p>宽敞通透，会客/睡眠/用餐模式瞬间切换。</p>
          </div>
        </div>

        <!-- 规格参数 -->
        <h3 style="margin: 30px 0 10px;">规格参数</h3>
        <div class="specs">
          <div class="spec-item">
            <span class="spec-label">适用面积</span><span class="spec-value">10-25㎡</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">套餐包含</span><span class="spec-value">6件变形家具</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">材质</span><span class="spec-value">E0级实木颗粒+航空铝</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">智能控制</span><span class="spec-value">APP/语音/遥控</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">安装周期</span><span class="spec-value">预约后3天安装</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">保修</span><span class="spec-value">整机5年，电机10年</span>
          </div>
        </div>

        <!-- 用户评价 -->
        <h3 style="margin: 30px 0 10px;">用户说 · 真实改造</h3>
        <div class="reviews">
          <div class="review-card">
            <div class="reviewer">
              <div class="avatar">L</div>
              <div><strong>林先生</strong> · 上海 18㎡</div>
            </div>
            <div class="stars">★★★★★</div>
            <p>“真的太值了！朋友以为我花了几十万重新装修，其实只要一万。电动床收起来客厅超大，强烈推荐。”</p>
          </div>
          <div class="review-card">
            <div class="reviewer">
              <div class="avatar">Z</div>
              <div><strong>Zoey</strong> · 北京 15㎡</div>
            </div>
            <div class="stars">★★★★★</div>
            <p>“设计师上门测量很专业，所有家具严丝合缝。收纳空间多了一倍，蜗居终于不再压抑。”</p>
          </div>
          <div class="review-card">
            <div class="reviewer">
              <div class="avatar">W</div>
              <div><strong>王工</strong> · 广州 20㎡</div>
            </div>
            <div class="stars">★★★★☆</div>
            <p>“智能系统稍微有点学习成本，但客服很耐心。整体效果惊艳，性价比无敌。”</p>
          </div>
        </div>

        <!-- 你可能还喜欢（静态推荐） -->
        <h3 style="margin: 30px 0 10px;">你可能还喜欢</h3>
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px">
          <div style="background: #f3f8ff; border-radius: 16px; padding: 15px; text-align: center">
            <div style="font-size: 40px;">🧩</div>
            <div>模块地板</div>
            <div style="color: #b04545">¥2,499</div>
          </div>
          <div style="background: #f3f8ff; border-radius: 16px; padding: 15px; text-align: center">
            <div style="font-size: 40px;">🤖</div>
            <div>智能窗帘</div>
            <div style="color: #b04545">¥1,299</div>
          </div>
          <div style="background: #f3f8ff; border-radius: 16px; padding: 15px; text-align: center">
            <div style="font-size: 40px;">🚪</div>
            <div>折叠隔断</div>
            <div style="color: #b04545">¥3,599</div>
          </div>
          <div style="background: #f3f8ff; border-radius: 16px; padding: 15px; text-align: center">
            <div style="font-size: 40px;">📦</div>
            <div>壁挂收纳</div>
            <div style="color: #b04545">¥899</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部 -->
    <div class="footer">
      <p>© 2025 极果生活 | 本页面为静态演示，商品信息仅供参考</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Guidedetail',
  data() {
    return {
      product: null,      // 商品详情数据
      loading: true,      // 是否加载中
	  imageServer: 'http://localhost:8088/images/',
      error: null         // 错误信息
    }
  },
  created() {
    this.fetchProductDetail()
  },
  methods: {
    fetchProductDetail() {
      // 从 URL 查询参数获取商品 id (例如 /guide/detail?id=1)
      const id = this.$route.query.id
      if (!id) {
        this.error = '缺少商品ID'
        this.loading = false
        return
      }

      // 使用 fetch 发送请求
      fetch(`http://localhost:8088/guide/detail?id=${id}`)
        .then(response => response.json())
        .then(res => {
          if (res.code === 0) {   // 假设后端返回 code=0 表示成功
            this.product = res.data
          } else {
            this.error = res.msg || '获取商品失败'
          }
          this.loading = false
        })
        .catch(err => {
          console.error('请求失败', err)
          this.error = '网络错误，请稍后重试'
          this.loading = false
        })
    }
  }
}
</script>

<style>
/* 从原 HTML 迁移的样式，保持完全相同的视觉效果 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  background: #f5f7fa;
  color: #1e2b3c;
  line-height: 1.5;
}
.container {
  max-width: 1000px;
  margin: 20px auto;
  background: white;
  border-radius: 24px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  padding: 30px;
}
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid #eaeff5;
  margin-bottom: 20px;
}
.logo {
  font-weight: bold;
  font-size: 20px;
  color: #1f3a5f;
}
.nav-links {
  display: flex;
  gap: 30px;
  color: #3e5e7e;
}
.icons {
  display: flex;
  gap: 15px;
  color: #3e5e7e;
}
.breadcrumb {
  color: #7b8fa2;
  font-size: 14px;
  margin-bottom: 25px;
}
.breadcrumb span {
  color: #1f3a5f;
  font-weight: 500;
}
.product-main {
  display: flex;
  gap: 40px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}
.product-gallery {
  flex: 1;
  min-width: 250px;
  background: #e9f0f8;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}
.gallery-placeholder {
  text-align: center;
  color: #597a9f;
}
.gallery-placeholder .big-icon {
  font-size: 80px;
  margin-bottom: 10px;
}
.product-info {
  flex: 1;
  min-width: 250px;
}
.product-info h1 {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 10px;
  color: #0b1f33;
}
.product-info .subtitle {
  font-size: 18px;
  color: #2c5779;
  background: #e9f1fa;
  display: inline-block;
  padding: 6px 16px;
  border-radius: 40px;
  margin-bottom: 20px;
}
.price-box {
  background: #f2f6fc;
  border-radius: 30px;
  padding: 18px 25px;
  display: flex;
  align-items: baseline;
  gap: 15px;
  margin: 20px 0;
  flex-wrap: wrap;
}
.current-price {
  font-size: 40px;
  font-weight: 700;
  color: #1d3557;
}
.current-price small {
  font-size: 20px;
  font-weight: 500;
  color: #527a9c;
}
.original-price {
  font-size: 18px;
  color: #8f9fb1;
  text-decoration: line-through;
}
.badge {
  background: #d62828;
  color: white;
  padding: 5px 15px;
  border-radius: 40px;
  font-weight: 600;
  font-size: 14px;
  margin-left: auto;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 15px 0;
}
.tags span {
  background: white;
  border: 1px solid #d7e4f2;
  border-radius: 40px;
  padding: 6px 18px;
  font-size: 14px;
}
.services {
  display: flex;
  gap: 25px;
  color: #2b4b6e;
  border-top: 1px dashed #cbd6e6;
  padding-top: 20px;
  margin: 20px 0;
}
.services span {
  display: flex;
  align-items: center;
  gap: 6px;
}
.btn-group {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}
.btn {
  flex: 1 1 180px;
  padding: 14px 20px;
  border-radius: 60px;
  font-weight: 600;
  border: none;
  background: #1d3557;
  color: white;
  font-size: 16px;
  cursor: default;
  text-align: center;
}
.btn-light {
  background: white;
  color: #1d3557;
  border: 2px solid #1d3557;
}
.detail-tabs {
  display: flex;
  gap: 30px;
  border-bottom: 2px solid #e5ecf5;
  margin: 40px 0 20px;
  padding-bottom: 10px;
}
.tab {
  font-weight: 600;
  color: #496f92;
  font-size: 18px;
}
.tab.active {
  color: #1d3557;
  border-bottom: 4px solid #1d3557;
  padding-bottom: 8px;
}
.compare-section {
  display: flex;
  gap: 20px;
  background: #f4faff;
  border-radius: 20px;
  padding: 20px;
  margin: 25px 0;
}
.compare-item {
  flex: 1;
  text-align: center;
}
.compare-item .icon {
  font-size: 48px;
  margin-bottom: 10px;
}
.specs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 10px 20px;
  background: #f8fcff;
  padding: 20px;
  border-radius: 20px;
  margin: 20px 0;
}
.spec-item {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px dotted #bed0e7;
  padding: 6px 0;
}
.spec-label {
  font-weight: 600;
  color: #1d3557;
}
.spec-value {
  color: #38658f;
}
.reviews {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin: 20px 0;
}
.review-card {
  background: #f7faff;
  border-radius: 20px;
  padding: 20px;
  border: 1px solid #dbe7f5;
}
.reviewer {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.avatar {
  width: 45px;
  height: 45px;
  background: #b3cef0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: white;
}
.stars {
  color: #f9b43a;
  margin: 5px 0;
}
.footer {
  text-align: center;
  color: #6d8bb0;
  border-top: 1px solid #d0dfef;
  padding-top: 25px;
  margin-top: 30px;
  font-size: 14px;
}
.icon-emoji {
  font-size: 24px;
}
.loading, .error {
  text-align: center;
  padding: 50px;
  font-size: 18px;
  color: #1d3557;
}
.error {
  color: #d62828;
}
</style>