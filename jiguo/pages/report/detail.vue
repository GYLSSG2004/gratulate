<template>
  <div>
    <!-- 数据加载成功时显示报告主体 -->
    <div class="container" v-if="report">
      <!-- 顶部导航 -->
      <div class="nav">
        <div class="logo">极果·生活</div>
        <div class="nav-links">
          <span>首页</span>
          <span>酷品</span>
          <span>健康</span>
          <span>报告</span>
        </div>
        <div class="icons">
          <span class="icon-search">🔍</span>
          <span class="icon-user">👤</span>
          <span class="icon-cart">🛒</span>
        </div>
      </div>

      <!-- 面包屑 -->
      <div class="breadcrumb">
        <span>首页</span> › <span>酷品</span> › <span>健康</span> ›
        <span class="current">{{ report.tryItem.title }}</span>
      </div>

      <!-- 商品主卡片 -->
      <div class="product-hero">
        <div class="product-gallery">
          <!-- 商品图片：拼接完整 URL，加载失败时显示占位符 -->
          <img
            v-if="report.tryItem.image"
            :src="imageBase + report.tryItem.image"
            :alt="report.tryItem.title"
            @error="handleImageError($event, 'product')"
            class="product-image"
          />
          <div v-else class="image-placeholder">
            <span>{{ report.tryItem.title.charAt(0) }}</span>
          </div>
        </div>
        <div class="product-info">
          <h1 class="product-title">{{ report.tryItem.title }}</h1>
          <div class="product-badges">
            <span class="badge category">{{ report.tryItem.category }}</span>
            <span class="badge quantity" v-if="report.tryItem.quantity">剩余 {{ report.tryItem.quantity }} 件</span>
          </div>
          <div class="product-price">
            ¥{{ report.tryItem.price.toFixed(2) }}
          </div>
          <div class="product-meta">
            <span class="report-count">📄 {{ report.reportCount }} 篇专业评测</span>
          </div>
          <div class="product-actions">
            <span class="btn btn-primary">立即试用</span>
            <span class="btn btn-outline">加入心愿单</span>
          </div>
        </div>
      </div>

      <!-- 报告主体 -->
      <div class="report-section">
        <h2 class="section-title">最新深度报告</h2>
        <div class="report-card">
          <div class="reviewer">
            <!-- 作者头像：拼接完整 URL，加载失败显示首字母 -->
            <img
              v-if="report.author.image"
              :src="imageBase + report.author.image"
              :alt="report.author.name"
              @error="handleImageError($event, 'author')"
              class="avatar-img"
            />
            <div v-else class="avatar">
              {{ report.author.name.charAt(0) }}
            </div>
            <div class="reviewer-info">
              <strong>{{ report.author.name }}</strong>
              <span class="pub-date">{{ formatDate(report.pubDate) }}</span>
            </div>
          </div>
          <div class="stars">★★★★★</div>
          <p class="report-title">{{ report.title }}</p>
          <div class="report-stats">
            <span>👍 {{ report.thumbCount }}</span>
            <span>💬 {{ report.commentCount }}</span>
          </div>
          <div class="report-footer">
            <span class="read-more">阅读全文 →</span>
          </div>
        </div>
      </div>

      <!-- 底部 -->
      <div class="footer">
        <p>© 2025 极果生活 | 本页面为静态演示，商品信息仅供参考，实际以官方发布为准</p>
      </div>
    </div>

    <!-- 错误提示 -->
    <div v-if="error" class="error-state">
      错误：{{ error }}
    </div>

    <!-- 加载状态 -->
    <div v-else-if="!report" class="loading-state">
      加载中...
    </div>
  </div>
</template>

<script>
export default {
  name: 'ReportDetail',
  data() {
    return {
      report: null,
      loading: false,
      error: null,
      imageBase: 'http://localhost:8088/images/'   // 图片服务器基础路径
    }
  },
  onLoad(options) {
    const id = options.id
    this.fetchReport(id)
  },
  methods: {
    async fetchReport(id) {
      if (!id) {
        this.error = '缺少报告ID'
        return
      }
      this.loading = true
      try {
        const response = await fetch(`http://localhost:8088/report/${id}`)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const data = await response.json()
        if (data.code === 0) {
          this.report = data.data
        } else {
          this.error = data.msg || '获取数据失败'
        }
      } catch (err) {
        this.error = '网络错误：' + err.message
        console.error(err)
      } finally {
        this.loading = false
      }
    },
    formatDate(dateStr) {
      if (!dateStr) return ''
      const date = new Date(dateStr)
      return `${date.getFullYear()}.${date.getMonth() + 1}.${date.getDate()}`
    },
    // 图片加载失败时的处理
    handleImageError(event, type) {
      const img = event.target
      img.style.display = 'none'  // 隐藏失效图片
      // 创建对应的占位符
      const parent = img.parentNode
      const placeholder = document.createElement('div')
      placeholder.className = type === 'product' ? 'image-placeholder' : 'avatar'
      if (type === 'product') {
        placeholder.innerHTML = `<span>${this.report.tryItem.title.charAt(0)}</span>`
      } else {
        placeholder.textContent = this.report.author.name.charAt(0)
      }
      parent.appendChild(placeholder)
    }
  }
}
</script>

<style>
/* ========== 全局样式 ========== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background: #f4f7fc;
  color: #1a2e44;
  line-height: 1.5;
  padding: 24px;
}
.container {
  max-width: 1100px;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 36px;
  box-shadow: 0 25px 50px -12px rgba(0, 32, 64, 0.25);
  overflow: hidden;
  padding: 32px 40px;
}

/* ========== 导航 ========== */
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid #eef2f8;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}
.logo {
  font-weight: 700;
  font-size: 22px;
  color: #0a2540;
  letter-spacing: -0.02em;
}
.nav-links {
  display: flex;
  gap: 36px;
  color: #3d5a78;
  font-weight: 500;
  font-size: 16px;
}
.nav-links span {
  cursor: default;
  transition: color 0.2s;
}
.nav-links span:hover { color: #1d4e89; }
.icons {
  display: flex;
  gap: 24px;
  color: #3d5a78;
  font-size: 20px;
}

/* ========== 面包屑 ========== */
.breadcrumb {
  color: #7b8fa2;
  font-size: 14px;
  margin-bottom: 28px;
}
.breadcrumb span {
  color: #1f3a5f;
  font-weight: 500;
}
.breadcrumb .current {
  color: #0a2540;
  font-weight: 600;
}

/* ========== 商品卡片 ========== */
.product-hero {
  display: flex;
  gap: 40px;
  margin-bottom: 48px;
  background: #f9fcff;
  border-radius: 32px;
  padding: 28px;
  box-shadow: 0 10px 20px -8px rgba(28, 52, 84, 0.12);
  border: 1px solid #e6edf6;
  transition: transform 0.25s ease;
}
.product-hero:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 30px -12px rgba(28, 52, 84, 0.2);
}
.product-gallery {
  flex: 1 1 40%;
  min-width: 200px;
}
.product-image {
  width: 100%;
  aspect-ratio: 1/1;
  border-radius: 24px;
  object-fit: cover;
  background-color: #eef4fa;
}
.image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(145deg, #d6e2f0, #b5c9e0);
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 64px;
  font-weight: 600;
  color: white;
  aspect-ratio: 1/1;
}
.product-info {
  flex: 1 1 60%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.product-title {
  font-size: 34px;
  font-weight: 700;
  color: #0b2b4a;
  margin-bottom: 12px;
  line-height: 1.2;
  letter-spacing: -0.02em;
}
.product-badges {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.badge {
  padding: 6px 14px;
  border-radius: 40px;
  font-size: 14px;
  font-weight: 600;
  background: #eef4fa;
  color: #1f4973;
}
.badge.category {
  background: #dde9fc;
  color: #1a3e66;
}
.badge.quantity {
  background: #f0ebe5;
  color: #7b6350;
}
.product-price {
  font-size: 42px;
  font-weight: 800;
  color: #1a3d62;
  margin: 10px 0 16px;
  letter-spacing: -0.02em;
}
.product-price::before {
  content: '¥';
  font-size: 26px;
  font-weight: 500;
  margin-right: 4px;
  color: #3f6792;
}
.product-meta {
  margin-bottom: 24px;
}
.report-count {
  background: #eef3f9;
  padding: 8px 18px;
  border-radius: 40px;
  font-size: 16px;
  font-weight: 500;
  color: #254e77;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #cddef5;
}
.product-actions {
  display: flex;
  gap: 16px;
  margin-top: 8px;
}
.btn {
  padding: 14px 28px;
  border-radius: 60px;
  font-weight: 600;
  font-size: 16px;
  cursor: default;
  transition: 0.15s;
  text-align: center;
}
.btn-primary {
  background: #1d3e6b;
  color: white;
  box-shadow: 0 8px 18px -6px #1d3e6b80;
}
.btn-primary:hover {
  background: #143250;
}
.btn-outline {
  background: transparent;
  border: 2px solid #c1d5f0;
  color: #1a3a5a;
}
.btn-outline:hover {
  background: #f0f7ff;
  border-color: #8fb0da;
}

/* ========== 报告部分 ========== */
.report-section {
  max-width: 700px;
  margin: 0 auto 40px;
}
.section-title {
  font-size: 24px;
  font-weight: 600;
  color: #17345c;
  margin-bottom: 24px;
  padding-left: 16px;
  border-left: 6px solid #30649b;
}
.report-card {
  background: #ffffff;
  border-radius: 32px;
  padding: 32px;
  border: 1px solid #e4eefb;
  box-shadow: 0 20px 35px -12px rgba(20, 50, 90, 0.15);
}
.reviewer {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}
.avatar, .avatar-img {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #aac3e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: white;
  font-size: 22px;
  object-fit: cover;
}
.avatar-img {
  background: #f0f5ff;
}
.reviewer-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.reviewer-info strong {
  font-size: 18px;
  color: #122f4e;
}
.pub-date {
  color: #6f92b9;
  font-size: 15px;
  font-weight: 400;
}
.stars {
  color: #f9b43a;
  font-size: 20px;
  margin: 12px 0 16px;
  letter-spacing: 3px;
}
.report-title {
  font-size: 26px;
  font-weight: 600;
  margin: 16px 0 20px;
  color: #0f2f4f;
  line-height: 1.4;
}
.report-stats {
  display: flex;
  gap: 30px;
  color: #1e4880;
  font-size: 18px;
  font-weight: 500;
  border-top: 1px dashed #cbdaf0;
  padding-top: 20px;
  margin-top: 10px;
}
.report-footer {
  margin-top: 24px;
  text-align: right;
}
.read-more {
  color: #2c609c;
  font-weight: 600;
  font-size: 18px;
  cursor: default;
  border-bottom: 2px solid transparent;
  transition: border 0.2s;
  padding-bottom: 4px;
}
.read-more:hover {
  border-bottom-color: #2c609c;
}

/* ========== 底部 ========== */
.footer {
  text-align: center;
  color: #6f92b5;
  border-top: 1px solid #d6e4f2;
  padding-top: 28px;
  margin-top: 40px;
  font-size: 15px;
}

/* ========== 加载/错误状态 ========== */
.loading-state, .error-state {
  padding: 60px;
  text-align: center;
  font-size: 18px;
  background: white;
  border-radius: 36px;
  max-width: 600px;
  margin: 40px auto;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
}
.error-state {
  color: #b33c3c;
}

/* ========== 响应式 ========== */
@media (max-width: 700px) {
  .container { padding: 20px; }
  .product-hero { flex-direction: column; }
  .product-gallery { max-width: 300px; margin: 0 auto; }
  .nav-links { display: none; }
}
</style>