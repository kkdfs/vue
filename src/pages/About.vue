<template>
  <div class="about">
    <h2 class="page-title">关于我们</h2>
    
    <div class="about-intro">
      <div class="intro-content">
        <h3>EBook Store 简介</h3>
        <p>
          EBook Store 是领先的数字技术书籍销售平台。我们致力于为全球开发者、学生和技术爱好者提供高质量的编程和技术类电子书籍。
        </p>
        <p>
          自成立以来，我们已为超过50万用户提供服务，销售超过100万本书籍，成为国内最受信赖的技术书籍平台。
        </p>
      </div>
    </div>

    <div class="features-section">
      <h3 class="section-title">我们的特点</h3>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">📚</div>
          <h4>丰富的书籍库</h4>
          <p>涵盖Vue、React、Node.js、TypeScript等主流技术，不断更新最新书籍。</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">💎</div>
          <h4>优质内容</h4>
          <p>所有书籍均由行业专家撰写，内容专业、深入、实用。</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🚀</div>
          <h4>易于购买</h4>
          <p>简洁的购物流程，支持多种支付方式，购买后立即可阅读。</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <h4>学习支持</h4>
          <p>提供配套视频教程、代码示例和社区支持，助力学习。</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">⭐</div>
          <h4>用户评价</h4>
          <p>4.8星平均评分，数千用户好评和推荐。</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🌍</div>
          <h4>全球覆盖</h4>
          <p>支持多语言，覆盖全球100多个国家和地区。</p>
        </div>
      </div>
    </div>

    <div class="team-section">
      <h3 class="section-title">我们的团队</h3>
      <p class="team-intro">
        我们拥有来自谷歌、微软、阿里等知名公司的技术专家，以及经验丰富的出版编辑团队。我们的目标是为全球开发者提供最优质的学习资源。
      </p>
      <div class="team-stats">
        <div class="stat-card">
          <div class="stat-number">50万+</div>
          <div class="stat-title">活跃用户</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">100万+</div>
          <div class="stat-title">销售书籍</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">500+</div>
          <div class="stat-title">优质书籍</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">4.8★</div>
          <div class="stat-title">平均评分</div>
        </div>
      </div>
    </div>

    <div class="contact-section">
      <h3 class="section-title">联系我们</h3>
      <div class="contact-info">
        <div class="contact-item">
          <span class="icon">📧</span>
          <div>
            <h4>邮箱</h4>
            <p>contact@ebookstore.com</p>
          </div>
        </div>
        <div class="contact-item">
          <span class="icon">📱</span>
          <div>
            <h4>电话</h4>
            <p>+86 400-123-4567</p>
          </div>
        </div>
        <div class="contact-item">
          <span class="icon">📍</span>
          <div>
            <h4>地址</h4>
            <p>北京市朝阳区科技园路1号</p>
          </div>
        </div>
        <div class="contact-item">
          <span class="icon">⏰</span>
          <div>
            <h4>工作时间</h4>
            <p>周一至周五 9:00-18:00</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 关于我们页面
</script>

<style scoped>
.about {
  padding: 40px 20px;
  background-color: #f9f9f9;
}

.page-title {
  text-align: center;
  font-size: 28px;
  margin-bottom: 40px;
  color: #333;
}

.about-intro {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin-bottom: 50px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.intro-content h3 {
  font-size: 22px;
  margin-bottom: 20px;
  color: #333;
}

.intro-content p {
  color: #666;
  line-height: 1.8;
  font-size: 15px;
  margin-bottom: 15px;
}

.section-title {
  font-size: 22px;
  margin-bottom: 30px;
  color: #333;
  text-align: center;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 50px;
}

.feature-card {
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.feature-icon {
  font-size: 40px;
  margin-bottom: 15px;
}

.feature-card h4 {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
}

.feature-card p {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.team-section {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin-bottom: 50px;
}

.team-intro {
  text-align: center;
  color: #666;
  line-height: 1.8;
  font-size: 15px;
  margin-bottom: 30px;
}

.team-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
}

.stat-card {
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
  padding: 25px;
  border-radius: 8px;
  text-align: center;
}

.stat-number {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
}

.stat-title {
  font-size: 14px;
  opacity: 0.9;
}

.contact-section {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.contact-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
}

.contact-item .icon {
  font-size: 32px;
  flex-shrink: 0;
}

.contact-item h4 {
  font-size: 16px;
  margin-bottom: 5px;
  color: #333;
}

.contact-item p {
  color: #666;
  font-size: 14px;
  margin: 0;
}
</style>
