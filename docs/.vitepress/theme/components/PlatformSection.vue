<script setup>
const platforms = [
  {
    id: 'android',
    name: 'Android',
    status: '正式版',
    statusTone: 'ok',
    requirement: 'Android 6.0 及以上',
    desc: '功能最完整的一端：全拼、双拼、五笔画、手写与主题皮肤系统。',
    channels: [
      { label: 'GitHub Releases', url: 'https://github.com/gurecn/YuyanIme-android/releases' },
      { label: 'Gitee Releases', url: 'https://gitee.com/gurecn/YuyanIme-android/releases' }
    ]
  },
  {
    id: 'ios',
    name: 'iOS',
    status: '已上架 App Store',
    statusTone: 'ok',
    requirement: 'iOS 13.0 及以上',
    desc: '全键盘与九宫格拼音、联想调频、剪贴板与无痕模式，开箱即用。',
    channels: [
      { label: 'App Store 下载', url: 'https://apps.apple.com/cn/app/id6839591875' }
    ]
  },
  {
    id: 'harmony',
    name: 'HarmonyOS',
    status: '上架推进中',
    statusTone: 'pending',
    requirement: 'HarmonyOS NEXT 及以上',
    desc: '基于同一离线引擎的全键盘与九宫格拼音，应用市场审核中。',
    channels: []
  }
]

function onChannelClick(e, url) {
  if (window.innerWidth > 768) {
    e.preventDefault()
    window.dispatchEvent(
      new CustomEvent('yuyan:download', {
        detail: { url }
      })
    )
  }
}
</script>

<template>
  <section id="download" class="platforms">
    <div class="section-inner">
      <header class="section-head">
        <h2 class="section-title">选择你的平台</h2>
        <p class="section-sub">三端共用同一套离线输入引擎与词库，下载即用，无需注册登录。</p>
      </header>

      <div class="platform-grid">
        <article
          v-for="p in platforms"
          :key="p.id"
          class="platform-card"
          :class="{ 'is-pending': p.channels.length === 0 }"
        >
          <div class="platform-top">
            <h3 class="platform-name">{{ p.name }}</h3>
            <span class="platform-status" :class="p.statusTone">{{ p.status }}</span>
          </div>
          <p class="platform-req">{{ p.requirement }}</p>
          <p class="platform-desc">{{ p.desc }}</p>
          <div class="platform-actions">
            <template v-if="p.channels.length">
              <a
                v-for="c in p.channels"
                :key="c.label"
                class="btn"
                :class="p.channels.length === 1 ? 'btn-primary' : 'btn-soft'"
                :href="c.url"
                target="_blank"
                rel="noopener noreferrer"
                @click="onChannelClick($event, c.url)"
              >{{ c.label }}</a>
            </template>
            <span v-else class="btn btn-disabled" aria-disabled="true">应用市场上架中</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.platforms {
  padding: 88px 24px;
  background: var(--yy-bg-soft);
  border-top: 1px solid var(--yy-line);
  border-bottom: 1px solid var(--yy-line);
}

.platform-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  max-width: 1152px;
  margin: 48px auto 0;
}

.platform-card {
  display: flex;
  flex-direction: column;
  padding: 28px 26px 26px;
  border: 1px solid var(--yy-line);
  border-radius: var(--yy-radius);
  background: var(--yy-card);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.platform-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--yy-shadow);
}

.platform-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.platform-name {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--yy-ink);
}

.platform-status {
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.platform-status.ok {
  color: var(--yy-brand-deep);
  background: var(--yy-brand-soft);
}

.platform-status.pending {
  color: var(--yy-ink-2);
  background: var(--yy-bg-mute);
}

.platform-req {
  margin: 12px 0 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--yy-ink-3);
}

.platform-desc {
  flex: 1;
  margin: 10px 0 24px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--yy-ink-2);
}

.platform-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn-disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

@media (max-width: 960px) {
  .platforms {
    padding: 64px 24px;
  }

  .platform-grid {
    grid-template-columns: 1fr;
    margin-top: 36px;
  }
}
</style>
