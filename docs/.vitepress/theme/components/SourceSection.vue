<script setup>
const repos = [
  {
    name: 'Android 端',
    repo: 'gurecn/YuyanIme-android',
    desc: 'Kotlin 实现，全拼、双拼、笔画、手写与主题皮肤系统。',
    links: [
      { label: 'GitHub', url: 'https://github.com/gurecn/YuyanIme-android' },
      { label: 'Gitee', url: 'https://gitee.com/gurecn/YuyanIme-android' }
    ]
  },
  {
    name: 'iOS 端',
    repo: 'gurecn/YuyanIme-iOS',
    desc: 'Objective-C 实现，键盘扩展内嵌离线 Rime 引擎。',
    links: [{ label: 'GitHub', url: 'https://github.com/gurecn/YuyanIme-iOS' }]
  },
  {
    name: 'HarmonyOS 端',
    repo: 'gurecn/YuyanIme-ohos',
    desc: 'ArkTS 实现，接入鸿蒙输入法框架与 NAPI 引擎桥。',
    links: [{ label: 'GitHub', url: 'https://github.com/gurecn/YuyanIme-ohos' }]
  }
]
</script>

<template>
  <section id="source" class="source">
    <div class="section-inner">
      <header class="section-head">
        <h2 class="section-title">项目开源</h2>
        <p class="section-sub">三端应用全部开源，欢迎审查与反馈。</p>
      </header>

      <ul class="repo-grid">
        <li v-for="r in repos" :key="r.repo" class="repo-card">
          <h3 class="repo-name">{{ r.name }}</h3>
          <p class="repo-path">{{ r.repo }}</p>
          <p class="repo-desc">{{ r.desc }}</p>
          <div class="repo-links">
            <a
              v-for="l in r.links"
              :key="l.url"
              class="repo-link"
              :href="l.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              {{ l.label }}
            </a>
          </div>
        </li>
      </ul>

      <p class="source-license">源码以 BSD-3-Clause 协议开源 · 欢迎 Star 与 Issue</p>
    </div>
  </section>
</template>

<style scoped>
.source {
  padding: 88px 24px 72px;
  background: var(--yy-bg);
}

.repo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  max-width: 1152px;
  margin: 48px auto 0;
  padding: 0;
  list-style: none;
}

.repo-card {
  display: flex;
  flex-direction: column;
  padding: 24px 22px;
  border: 1px solid var(--yy-line);
  border-radius: var(--yy-radius);
  background: var(--yy-card);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.repo-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--yy-shadow);
}

.repo-name {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--yy-ink);
}

.repo-path {
  margin: 6px 0 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--yy-brand-deep);
  word-break: break-all;
}

.repo-desc {
  flex: 1;
  margin: 12px 0 20px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--yy-ink-2);
}

.repo-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.repo-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid var(--yy-line);
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--yy-ink-2);
  background: var(--yy-bg-soft);
  text-decoration: none !important;
  transition: all 0.2s ease;
}

.repo-link:hover {
  color: var(--yy-brand-deep);
  border-color: var(--yy-brand);
  background: var(--yy-brand-soft);
}

.source-license {
  margin: 40px 0 0;
  text-align: center;
  font-size: 13px;
  color: var(--yy-ink-3);
}

@media (max-width: 960px) {
  .source {
    padding: 64px 24px 56px;
  }

  .repo-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .repo-grid {
    grid-template-columns: 1fr;
  }
}
</style>
