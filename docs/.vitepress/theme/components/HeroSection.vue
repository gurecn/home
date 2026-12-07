<template>
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="hero-badge">
          <span class="hero-badge-dot"></span>
          开源免费 · 完全离线 · 三端支持
        </p>
        <h1 class="hero-title">语燕输入法</h1>
        <p class="hero-tagline">纯净、安全、轻快</p>
        <p class="hero-desc">
          无广告、不联网、不采集。输入引擎与词库全部运行在你的设备上，
          为 Android、iOS、HarmonyOS 带来一致的离线打字体验。
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#download">立即下载</a>
          <a
            class="btn btn-ghost"
            href="#source"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M8.5 7.5L4 12l4.5 4.5" />
              <path d="M15.5 7.5L20 12l-4.5 4.5" />
              <path d="M13.2 5.5l-2.4 13" />
            </svg>
            查看源码
          </a>
        </div>
        <ul class="hero-platforms" aria-label="支持平台">
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.2 9.1c-.5 0-.9.4-.9.9v5.4c0 .5.4.9.9.9s.9-.4.9-.9V10c0-.5-.4-.9-.9-.9zm11.6 0c-.5 0-.9.4-.9.9v5.4c0 .5.4.9.9.9s.9-.4.9-.9V10c0-.5-.4-.9-.9-.9zM9 21c0 .6.4 1 1 1s1-.4 1-1v-2H9v2zm4 0c0 .6.4 1 1 1s1-.4 1-1v-2h-2v2zM8.3 16.5h7.4c.4 0 .8-.4.8-.8v-6.3H7.5v6.3c0 .4.4.8.8.8zM15.1 3.9l.9-1.5c.1-.1 0-.3-.1-.4-.1-.1-.3 0-.4.1l-.9 1.6c-.8-.3-1.7-.5-2.6-.5s-1.8.2-2.6.5l-.9-1.6c-.1-.1-.3-.2-.4-.1-.1.1-.2.3-.1.4l.9 1.5C7.4 4.9 6.2 6.6 6.2 8.6h11.6c0-2-1.2-3.7-2.7-4.7zm-5.4 2.9c-.3 0-.5-.2-.5-.5s.2-.5.5-.5.5.2.5.5-.2.5-.5.5zm4.6 0c-.3 0-.5-.2-.5-.5s.2-.5.5-.5.5.2.5.5-.2.5-.5.5z"/></svg>
            Android
          </li>
          <li>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.05 12.54c-.03-2.62 2.14-3.88 2.24-3.94-1.22-1.79-3.12-2.03-3.8-2.06-1.61-.16-3.15.95-3.97.95-.82 0-2.08-.93-3.43-.9-1.76.03-3.39 1.02-4.3 2.6-1.83 3.18-.47 7.88 1.32 10.46.88 1.27 1.92 2.69 3.29 2.64 1.32-.05 1.82-.85 3.42-.85s2.05.85 3.45.82c1.43-.03 2.33-1.29 3.2-2.57 1-1.46 1.41-2.87 1.43-2.95-.03-.01-2.73-1.05-2.85-4.2zM14.44 4.86c.72-.88 1.21-2.1 1.08-3.32-1.04.04-2.3.69-3.05 1.57-.67.78-1.26 2.02-1.1 3.21 1.16.09 2.35-.59 3.07-1.46z"/></svg>
            iOS
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 3.5c4.7 0 8.5 3.8 8.5 8.5M12 20.5C7.3 20.5 3.5 16.7 3.5 12" stroke-linecap="round"/></svg>
            HarmonyOS
          </li>
        </ul>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-glow"></div>
        <div class="hero-deck">
          <figure class="hero-shot hero-shot-back">
            <img src="/screenshots/dark.jpg" alt="" width="1080" height="810" loading="eager" />
          </figure>
          <figure class="hero-shot hero-shot-front">
            <img src="/screenshots/qwerty_pinyin.jpg" alt="语燕输入法全拼键盘" width="1080" height="810" loading="eager" />
          </figure>
        </div>
        <div class="hero-chip hero-chip-top">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3.5l7 2.6v5.2c0 4.6-3 8.1-7 9.2-4-1.1-7-4.6-7-9.2V6.1z" />
            <path d="M9.2 12l2 2 3.6-3.8" />
          </svg>
          完全离线 · 数据不出设备
        </div>
        <div class="hero-chip hero-chip-bottom">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 4l1.6 4.1L17.7 9.7l-4.1 1.6L12 15.4l-1.6-4.1L6.3 9.7l4.1-1.6z" />
            <path d="M18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
          </svg>
          智能联想 · 越用越懂你
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: calc(var(--yy-nav-h) + 72px) 24px 88px;
  background:
    radial-gradient(1100px 520px at 78% -8%, var(--yy-brand-soft), transparent 62%),
    var(--yy-bg);
}

.hero-inner {
  display: flex;
  align-items: center;
  gap: 56px;
  max-width: 1152px;
  margin: 0 auto;
}

.hero-copy {
  flex: 1 1 460px;
  min-width: 0;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 20px;
  padding: 6px 14px;
  border: 1px solid var(--yy-line);
  border-radius: 999px;
  background: var(--yy-card);
  font-size: 13px;
  font-weight: 500;
  color: var(--yy-ink-2);
}

.hero-badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--yy-brand);
  box-shadow: 0 0 0 3px var(--yy-brand-soft);
}

.hero-title {
  margin: 0 0 10px;
  font-size: 52px;
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--yy-ink);
}

.hero-tagline {
  margin: 0 0 18px;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--yy-brand);
}

.hero-desc {
  margin: 0 0 32px;
  max-width: 30em;
  font-size: 16px;
  line-height: 1.8;
  color: var(--yy-ink-2);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 36px;
}

.hero-platforms {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.hero-platforms li {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 999px;
  background: var(--yy-bg-mute);
  font-size: 13px;
  font-weight: 600;
  color: var(--yy-ink-2);
}

.hero-platforms svg {
  width: 15px;
  height: 15px;
  fill: currentColor;
  stroke: none;
}

.hero-platforms li:nth-child(3) svg {
  fill: none;
  stroke: currentColor;
}

.hero-visual {
  position: relative;
  flex: 1 1 520px;
  min-width: 0;
  padding: 14px 18px;
}

.hero-glow {
  position: absolute;
  inset: -8% -6%;
  background: radial-gradient(closest-side, var(--yy-brand-soft), transparent 72%);
  filter: blur(6px);
}

.hero-deck {
  position: relative;
}

.hero-shot {
  margin: 0;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--yy-line);
  box-shadow: var(--yy-shadow);
}

.hero-shot img {
  display: block;
  width: 100%;
  height: auto;
}

.hero-shot-back {
  position: absolute;
  inset: 0;
  z-index: 1;
  transform: rotate(3.5deg) translate(30px, 14px) scale(0.96);
  opacity: 0.92;
}

.hero-shot-front {
  position: relative;
  z-index: 2;
  transition: transform 0.35s ease;
}

.hero-visual:hover .hero-shot-front {
  transform: translateY(-6px);
}

.hero-chip {
  position: absolute;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 14px;
  background: var(--yy-card);
  border: 1px solid var(--yy-line);
  box-shadow: 0 12px 32px rgba(23, 36, 43, 0.16);
  font-size: 13px;
  font-weight: 600;
  color: var(--yy-ink);
  white-space: nowrap;
}

.hero-chip svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: var(--yy-brand-deep);
}

.hero-chip-top {
  top: -6px;
  right: -14px;
  animation: chip-float 6s ease-in-out infinite alternate;
}

.hero-chip-bottom {
  bottom: -8px;
  left: -10px;
  animation: chip-float 7s ease-in-out infinite alternate-reverse;
}

@keyframes chip-float {
  from {
    transform: translateY(-4px);
  }
  to {
    transform: translateY(4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-chip {
    animation: none;
  }
}

@media (max-width: 960px) {
  .hero {
    padding: calc(var(--yy-nav-h) + 48px) 24px 64px;
  }

  .hero-inner {
    flex-direction: column;
    gap: 44px;
  }

  .hero-title {
    font-size: 40px;
  }

  .hero-tagline {
    font-size: 20px;
  }

  .hero-visual {
    padding: 10px 12px;
    max-width: 560px;
  }

  .hero-shot-back {
    transform: rotate(3deg) translate(18px, 10px) scale(0.96);
  }

  .hero-chip {
    font-size: 12px;
    padding: 8px 12px;
  }

  .hero-chip-top {
    right: -6px;
  }

  .hero-chip-bottom {
    left: -4px;
  }
}
</style>
