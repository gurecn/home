<script setup>
const platforms = [
  {
    id: 'android',
    name: 'Android',
    status: '正式版',
    statusTone: 'ok',
    requirement: 'Android 6.0 及以上',
    desc: '功能最完整的一端：全拼、双拼、五笔画、乱序 17、手写、文本编辑键盘、菜单定制、悬浮模式、物理键盘、花漾字与主题皮肤，数据导出导入覆盖最全。',
    channels: [
      { label: 'GitHub', url: 'https://github.com/gurecn/YuyanIme-android/releases' },
      { label: 'Gitee', url: 'https://gitee.com/gurecn/YuyanIme-android/releases' }
    ],
    markets: [
      {
        label: '华为应用市场',
        url: 'https://appgallery.huawei.com/app/C120082121'
      },
      {
        label: 'Google Play（内测）',
        url: 'https://github.com/gurecn/YuyanIme-android/discussions/949'
      }
    ]
  },
  {
    id: 'ios',
    name: 'iOS',
    status: '已上架 App Store',
    statusTone: 'ok',
    requirement: 'iOS 15.0 及以上',
    desc: '全拼、双拼、五笔画、乱序 17 与智能英文，支持键盘调节、菜单定制、空格移光标、按键反馈、深色模式，以及设置、常用语、用户自造词、键盘布局与剪贴板的数据导出导入。',
    channels: [
      { label: 'App Store 下载', url: 'https://apps.apple.com/cn/app/id6839591875', title: 'App Store 下载' }
    ]
  },
  {
    id: 'harmony',
    name: 'HarmonyOS',
    status: '已上架华为应用市场',
    statusTone: 'ok',
    requirement: 'HarmonyOS NEXT 及以上',
    desc: '共用同一离线引擎，支持全拼、双拼、五笔画、乱序 17、键盘调节、菜单定制、空格移光标、深色模式，以及设置、常用语、用户自造词、键盘布局与剪贴板的数据导出导入，应用市场搜索「语燕输入法」即可安装。',
    channels: [
      { label: '华为应用市场', url: 'https://appgallery.huawei.com/app/detail?id=com.yuyan.pinyin.hm', title: '华为应用市场' }
    ]
  }
]

function onChannelClick(e, url, title) {
  if (window.innerWidth > 768) {
    e.preventDefault()
    window.dispatchEvent(
      new CustomEvent('yuyan:download', {
        detail: { url, title }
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
                @click="onChannelClick($event, c.url, c.title)"
              >{{ c.label }}</a>
            </template>
            <span v-else class="btn btn-disabled" aria-disabled="true">应用市场上架中</span>
            <a
              v-for="m in p.markets || []"
              :key="m.label"
              class="btn btn-primary platform-market-btn"
              :href="m.url"
              target="_blank"
              rel="noopener noreferrer"
              @click="onChannelClick($event, m.url, m.label)"
            >{{ m.label }}</a>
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

.platform-market-btn {
  flex: 1 1 calc(50% - 5px);
  min-width: 0;
  padding: 11px 10px;
  font-size: 13px;
}

@media (max-width: 960px) {
  .platforms {
    padding: 64px 24px;
  }

  .platform-grid {
    grid-template-columns: 1fr;
    margin-top: 36px;
  }

  .platform-market-btn {
    padding: 11px 8px;
    font-size: 12.5px;
  }
}
</style>
