<template>
  <section class="privacy-band">
    <div class="privacy-inner">
      <h2 class="privacy-title">你的输入，只属于你</h2>
      <p class="privacy-text">
        不注册、不联网、不采集。输入引擎与全部词库都在你的设备本地运行，
        敏感场景还可以开启无痕模式——离开即清理，不留一点痕迹。
      </p>
      <a class="privacy-link" href="/privacypolicy">
        阅读完整隐私政策
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </a>
    </div>
  </section>
</template>

<style scoped>
.privacy-band {
  padding: 80px 24px;
  background:
    radial-gradient(900px 360px at 50% 120%, rgba(255, 255, 255, 0.14), transparent 70%),
    linear-gradient(135deg, #04893f, #07c160);
}

.privacy-inner {
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.privacy-title {
  margin: 0 0 16px;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #fff;
}

.privacy-text {
  margin: 0 0 28px;
  font-size: 15.5px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.86);
}

.privacy-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: 999px;
  background: #fff;
  font-size: 14.5px;
  font-weight: 700;
  color: #04893f;
  text-decoration: none !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.privacy-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
}

.privacy-link svg {
  width: 15px;
  height: 15px;
}

@media (max-width: 960px) {
  .privacy-band {
    padding: 60px 24px;
  }

  .privacy-title {
    font-size: 24px;
  }
}
</style>
