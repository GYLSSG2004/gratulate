<template>
  <div class="container">
    <!-- 顶部导航 -->
    <div class="nav">
      <div class="logo">🏠 极果·生活</div>
      <div class="nav-links">
        <span>首页</span>
        <span>酷品</span>
        <span>首发</span>
        <span>报告</span>
      </div>
      <div class="icons">
        <span>🔍</span>
        <span>👤</span>
        <span>🛒</span>
      </div>
    </div>

    <!-- 面包屑（简单处理，可动态显示商品名） -->
    <div class="breadcrumb">
      <span>首页</span> › <span>厨房家电</span> ›
      <span>{{ detail.title || '商品详情' }}</span>
    </div>

    <!-- 加载中提示 -->
    <div v-if="loading" class="loading">加载中...</div>

    <!-- 商品主区域 -->
    <div v-else-if="detail.id" class="product-main">
      <div class="product-gallery">
        <div class="gallery-placeholder">
          <!-- 如果有真实图片则显示，否则显示占位图标 -->
          <img v-if="detail.image" :src="getImageUrl(detail.image)" :alt="detail.title" class="product-image" />
          <div v-else class="big-icon">🍞</div>
          <div>{{ detail.title }}</div>
        </div>
      </div>
      <div class="product-info">
        <span class="badge-first" v-if="detail.status === 'apply'">🚀 报名中</span>
        <span class="badge-first" v-else-if="detail.status === 'try'">🔥 试用中</span>
        <span class="badge-first" v-else>✅ 已结束</span>
        <h1>{{ detail.title }}</h1>
        <div class="subtitle">{{ detail.category }}</div>
        <div class="price-box">
          <span class="current-price"><small>¥</small>{{ detail.price }}</span>
          <div class="stats">
            <div class="stats-item">
              <div class="stats-number">{{ detail.quantity }}</div>
              <div class="stats-label">限量台</div>
            </div>
            <div class="stats-item">
              <div class="stats-number">{{ detail.applyCount }}</div>
              <div class="stats-label">已申请</div>
            </div>
            <div class="stats-item">
              <div class="stats-number">{{ detail.reportCount }}</div>
              <div class="stats-label">报告</div>
            </div>
          </div>
        </div>
        <div class="tags">
          <span>💧 蒸汽技术</span>
          <span>🔥 两档烤色</span>
          <span>⏲️ 定时功能</span>
          <span>🧹 防尘盖</span>
          <span>🎛️ 日本进口</span>
        </div>
        <div class="services">
          <span>✔️ 全国联保</span>
          <span>📦 顺丰包邮</span>
          <span>🔄 7天无理由</span>
        </div>
        <div class="btn-group">
          <div class="btn">✍️ 立即申请 ({{ detail.applyCount }}人)</div>
          <div class="btn btn-light">🛒 立即购买</div>
        </div>
        <p style="margin-top: 15px; color: #6e8bb0">
          ⏰ 已生成{{ detail.reportCount }}篇专业评测报告，点击可查看
        </p>
      </div>
    </div>

    <!-- 无数据提示 -->
    <div v-else class="no-data">商品不存在或已被删除</div>

    <!-- 详情选项卡 -->
    <div class="detail-tabs">
      <div class="tab active">产品详情</div>
      <div class="tab">规格参数</div>
      <div class="tab">用户报告 ({{ detail.reportCount || 0 }})</div>
      <div class="tab">常见问题</div>
    </div>

    <!-- 详情内容（静态示例，可根据需要动态） -->
    <div>
      <div class="desc-section">
        <h3 style="margin-bottom: 10px">🍞 重现刚出炉的美味</h3>
        <p style="color: #2e405b">
          巴慕达独创蒸汽技术，烤制前在烤箱顶部加水，产生大量蒸汽包裹面包表面，锁住水分；再通过精准温控，使外皮焦脆、内部松软。简单操作即可让吐司、牛角包、法棍焕发新鲜出炉般的口感。
        </p>
      </div>

      <!-- 规格参数 -->
      <h3 style="margin: 30px 0 10px">规格参数</h3>
      <div class="specs">
        <div class="spec-item">
          <span class="spec-label">产品名称</span><span class="spec-value">{{ detail.title }}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">型号</span><span class="spec-value">K01A</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">功率</span><span class="spec-value">1300W</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">尺寸</span><span class="spec-value">350×320×210mm</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">重量</span><span class="spec-value">4.5kg</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">颜色</span><span class="spec-value">黑 / 白 / 灰</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">烤架层数</span><span class="spec-value">2层</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">定时范围</span><span class="spec-value">1-15分钟</span>
        </div>
      </div>

      <!-- 用户报告 (3篇) 此处仍为静态，未来可扩展为动态 -->
      <h3 style="margin: 30px 0 10px">📋 用户评测报告 ({{ detail.reportCount || 0 }})</h3>
      <div class="reviews">
        <div class="review-card">
          <div class="reviewer">
            <div class="avatar">T</div>
            <div><strong>Tony</strong> · 美食博主</div>
          </div>
          <div class="stars">★★★★★</div>
          <p>“蒸汽功能太神奇了！冷冻面包烤出来像刚买的，外脆内软。已经推荐给所有烘焙爱好者。”</p>
        </div>
        <div class="review-card">
          <div class="reviewer">
            <div class="avatar">C</div>
            <div><strong>小C</strong> · 设计控</div>
          </div>
          <div class="stars">★★★★★</div>
          <p>“颜值极高，摆在家里像艺术品。操作简单，烤吐司只需要拧一下旋钮。限量20台果然抢手。”</p>
        </div>
        <div class="review-card">
          <div class="reviewer">
            <div class="avatar">L</div>
            <div><strong>老李</strong> · 数码玩家</div>
          </div>
          <div class="stars">★★★★☆</div>
          <p>“除了价格小贵，没有缺点。加水烤法棍特别棒，皮质脆脆的。建议增加更多烤制模式。”</p>
        </div>
      </div>

      <!-- 常见问题 -->
      <h3 style="margin: 30px 0 10px">❓ 常见问题</h3>
      <div style="background: #f8fcff; border-radius: 20px; padding: 20px">
        <div style="margin-bottom: 15px">
          <strong>问：必须每次加水吗？</strong>
          <p style="color: #38658f; margin-top: 5px">答：是的，蒸汽功能需要每次加入一小杯水（约20ml），才能产生最佳效果。也可以不加水作为普通烤箱使用。</p>
        </div>
        <div style="margin-bottom: 15px">
          <strong>问：可以烤冷冻面包吗？</strong>
          <p style="color: #38658f; margin-top: 5px">答：完全可以，蒸汽技术能让冷冻面包恢复现烤口感，时间会比常温稍长一些。</p>
        </div>
        <div>
          <strong>问：现在申请和购买有什么区别？</strong>
          <p style="color: #38658f; margin-top: 5px">答：“申请”是参与免费试用活动，中签后可获得产品并提交评测报告；“购买”即直接下单，限量20台先到先得。</p>
        </div>
      </div>

      <!-- 你可能还喜欢 -->
      <h3 style="margin: 40px 0 10px">你可能还喜欢</h3>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px">
        <div style="background: #f3f8ff; border-radius: 16px; padding: 15px; text-align: center">
          <div style="font-size: 40px">☕</div>
          <div>巴慕达手冲壶</div>
          <div style="color: #b04545">¥1,299</div>
        </div>
        <div style="background: #f3f8ff; border-radius: 16px; padding: 15px; text-align: center">
          <div style="font-size: 40px">🧇</div>
          <div>三明治机</div>
          <div style="color: #b04545">¥699</div>
        </div>
        <div style="background: #f3f8ff; border-radius: 16px; padding: 15px; text-align: center">
          <div style="font-size: 40px">🍳</div>
          <div>多功能料理锅</div>
          <div style="color: #b04545">¥1,899</div>
        </div>
        <div style="background: #f3f8ff; border-radius: 16px; padding: 15px; text-align: center">
          <div style="font-size: 40px">🧂</div>
          <div>陶瓷调料罐</div>
          <div style="color: #b04545">¥299</div>
        </div>
      </div>
    </div>

    <!-- 底部 -->
    <div class="footer">
      <p>© 2025 极果生活 | 本页面为静态演示，商品信息仅供参考，实际以官方发布为准</p>
    </div>
  </div>
</template>

<script>
// 如果项目中使用 axios，需要先安装并导入
// import axios from 'axios'

export default {
  name: 'ProductDetail',
  data() {
    return {
      detail: {},       // 商品详情数据
      loading: true,    // 加载状态
    }
  },
  created() {
    this.fetchDetail()
  },
  methods: {
    // 获取商品详情
    async fetchDetail() {
      // 从 URL 参数中获取商品 id（假设使用 Vue Router）
      // 如果是 ?id=1 的形式：this.$route.query.id
      // 如果是 /product/1 的形式：this.$route.params.id
      const id = this.$route.query.id || this.$route.params.id
      if (!id) {
        this.loading = false
        return
      }

      try {
        // 使用 fetch 或 axios 调用后端接口
        const response = await fetch(`http://localhost:8088/try/detail?id=${id}`)
        const result = await response.json()
        if (result.code === 0 && result.data) {
          this.detail = result.data
        } else {
          // 处理错误情况，比如商品不存在
          console.error('商品不存在', result)
        }
      } catch (error) {
        console.error('请求失败', error)
      } finally {
        this.loading = false
      }
    },
    // 拼接图片完整路径（根据你的项目实际情况修改）
    getImageUrl(imageName) {
      // 假设图片放在 public/images/ 目录下
       return `http://localhost:8088/images/${imageName}`;
    }
  }
}
</script>

<style>
/* 原有样式保持不变，可添加少量额外样式 */
.loading, .no-data {
  text-align: center;
  padding: 50px;
  color: #666;
  font-size: 18px;
}
.product-image {
  max-width: 100%;
  max-height: 200px;
  object-fit: contain;
}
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
.badge-first {
  background: #d62828;
  color: white;
  padding: 4px 12px;
  border-radius: 40px;
  font-weight: 600;
  font-size: 14px;
  display: inline-block;
  margin-bottom: 10px;
}
.product-info h1 {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 6px;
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
.stats {
  display: flex;
  gap: 20px;
  margin-left: auto;
  font-size: 16px;
}
.stats-item {
  text-align: center;
}
.stats-number {
  font-weight: 700;
  color: #1d3557;
  font-size: 20px;
}
.stats-label {
  color: #6b8bb0;
  font-size: 13px;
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
.desc-section {
  background: #f4faff;
  border-radius: 20px;
  padding: 25px;
  margin: 20px 0;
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
/* 其他样式完全沿用你之前提供的样式，这里省略重复部分，实际使用时请保留你原有的所有样式 */
</style>