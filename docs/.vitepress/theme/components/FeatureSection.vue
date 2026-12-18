<script setup>
const features = [
  {
    title: '完全离线',
    desc: '输入引擎与全部词库运行在本地，断网也能正常打字，永不请求网络。',
    icon: 'offline'
  },
  {
    title: '无痕模式',
    desc: '正常、隐私、无痕三档随心切换，敏感对话不留输入痕迹。',
    icon: 'incognito'
  },
  {
    title: '多输入方案',
    desc: '全拼、九宫格、双拼、五笔画、乱序 17 与智能英文，横竖屏自动适配，单手也轻松。',
    icon: 'keyboard'
  },
  {
    title: '智能联想',
    desc: '候选词实时联想，用户词频自动调频，越用越懂你。',
    icon: 'sparkles'
  },
  {
    title: '常用语',
    desc: '地址、邮箱等常用短语在键盘内一键上屏，免去反复输入。',
    icon: 'phrase'
  },
  {
    title: '剪贴板历史',
    desc: '复制过的文本本地留存、随取随用，可随时一键清空。',
    icon: 'clipboard'
  }
]
</script>

<template>
  <section id="features" class="features">
    <div class="section-inner">
      <header class="section-head">
        <h2 class="section-title">为专注输入而生</h2>
        <p class="section-sub">只做该做的事：把每一个字准确、安静地送到你想去的地方。</p>
      </header>

      <ul class="feature-grid">
        <li v-for="f in features" :key="f.title" class="feature-card">
          <span class="feature-icon" aria-hidden="true">
            <svg v-if="f.icon === 'offline'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12.5a4.5 4.5 0 0 1 1.2-8.86A6 6 0 0 1 17.7 6.6 4.5 4.5 0 0 1 18.9 12.3" />
              <path d="M8.5 15.5h9a3.5 3.5 0 0 0 .6-6.95" />
              <path d="M3 3l18 18" />
              <path d="M12 18.5v.01" />
            </svg>
            <svg v-else-if="f.icon === 'incognito'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9.5" cy="14.5" r="2.5" />
              <circle cx="14.5" cy="14.5" r="2.5" />
              <path d="M12 12.1V9.5" />
              <path d="M4 9.5c2.5-1 5.3-1.6 8-1.6s5.5.6 8 1.6" />
              <path d="M9.5 14.5a2.5 2.5 0 0 0-4.6-1.3" />
              <path d="M14.5 14.5a2.5 2.5 0 0 1 4.6-1.3" />
            </svg>
            <svg v-else-if="f.icon === 'keyboard'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
              <path d="M6.5 9.5h.01M10 9.5h.01M13.5 9.5h.01M17 9.5h.01M6.5 12.5h.01M10 12.5h.01M13.5 12.5h.01M17 12.5h.01M8 15.5h8" />
            </svg>
            <svg v-else-if="f.icon === 'sparkles'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 3.5l1.7 4.3 4.3 1.7-4.3 1.7L12 15.5l-1.7-4.3L6 9.5l4.3-1.7z" />
              <path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
              <path d="M5.5 16.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" />
            </svg>
            <svg v-else-if="f.icon === 'phrase'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 3.5h12a1.5 1.5 0 0 1 1.5 1.5v14.6a.9.9 0 0 1-1.4.76L12 16.5l-6.1 3.86a.9.9 0 0 1-1.4-.76V5A1.5 1.5 0 0 1 6 3.5z" />
              <path d="M9 8.5h6M9 11.5h4" />
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
              <rect x="7" y="4.5" width="10" height="16" rx="2" />
              <path d="M9.5 4.5V3.6a1.1 1.1 0 0 1 1.1-1.1h2.8a1.1 1.1 0 0 1 1.1 1.1v.9" />
              <path d="M10 10h4M10 13h4M10 16h2.5" />
            </svg>
          </span>
          <h3 class="feature-title">{{ f.title }}</h3>
          <p class="feature-desc">{{ f.desc }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.features {
  padding: 88px 24px;
  background: var(--yy-bg);
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  max-width: 1152px;
  margin: 48px auto 0;
  padding: 0;
  list-style: none;
}

.feature-card {
  padding: 28px 26px;
  border: 1px solid var(--yy-line);
  border-radius: var(--yy-radius);
  background: var(--yy-card);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.feature-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--yy-shadow);
}

.feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-bottom: 18px;
  border-radius: 12px;
  color: var(--yy-brand-deep);
  background: var(--yy-brand-soft);
}

.feature-icon svg {
  width: 22px;
  height: 22px;
}

.feature-title {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 700;
  color: var(--yy-ink);
}

.feature-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.75;
  color: var(--yy-ink-2);
}

@media (max-width: 960px) {
  .features {
    padding: 64px 24px;
  }

  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
    margin-top: 36px;
  }
}

@media (max-width: 640px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
