<script setup>
import { ref } from 'vue'

const groups = [
  {
    id: 'input',
    label: '输入方案',
    shots: [
      { src: '/screenshots/qwerty_pinyin.jpg', name: '全拼 · 全键盘', desc: '26 键布局，分词键辅助长句输入' },
      { src: '/screenshots/t9_pinyin.jpg', name: '全拼 · 九宫格', desc: '九键拼音，单手快速打字' },
      { src: '/screenshots/double_pinyin.jpg', name: '双拼', desc: '小鹤、自然码、微软等 7 种方案' },
      { src: '/screenshots/double_lx17.jpg', name: '乱序 17 键', desc: '17 键韵母乱序布局，支持拼音选择' },
      { src: '/screenshots/stroke_pinyin.jpg', name: '五笔画', desc: '横竖撇捺折，不会拼音也能打' },
      { src: '/screenshots/writing_pinyin.jpg', name: '手写识别', desc: '生僻字手写即出，识别精准' }
    ]
  },
  {
    id: 'panel',
    label: '键盘与面板',
    shots: [
      { src: '/screenshots/dark.jpg', name: '深色模式', desc: '跟随系统自动切换明暗主题' },
      { src: '/screenshots/onehand.jpg', name: '单手键盘', desc: '左右手布局，大屏不踮指' },
      { src: '/screenshots/float.jpg', name: '悬浮键盘', desc: '可移动可缩放，随时随地输入' },
      { src: '/screenshots/clipboard.jpg', name: '剪贴板历史', desc: '本地留存复制记录，一键上屏' },
      { src: '/screenshots/textedit.jpg', name: '编辑键盘', desc: '光标控制与复制粘贴，长文修改更顺手' },
      { src: '/screenshots/emoji.jpg', name: '表情与符号', desc: 'Emoji、符号分类齐全' }
    ]
  }
]

const active = ref(groups[0].id)
</script>

<template>
  <section id="showcase" class="showcase">
    <div class="section-inner">
      <header class="section-head">
        <h2 class="section-title">键盘一览</h2>
        <p class="section-sub">多种输入方案与键盘形态，适配你的每一种输入场景。</p>
      </header>

      <div class="showcase-tabs" role="tablist" aria-label="截图分组">
        <button
          v-for="g in groups"
          :key="g.id"
          class="showcase-tab"
          :class="{ active: active === g.id }"
          role="tab"
          :aria-selected="active === g.id"
          @click="active = g.id"
        >
          {{ g.label }}
        </button>
      </div>

      <ul class="showcase-grid">
        <li v-for="s in groups.find((g) => g.id === active).shots" :key="s.src" class="showcase-item">
          <figure class="showcase-figure">
            <img :src="s.src" :alt="s.name" width="1080" height="810" loading="lazy" />
          </figure>
          <h3 class="showcase-name">{{ s.name }}</h3>
          <p class="showcase-desc">{{ s.desc }}</p>
        </li>
      </ul>

      <p class="showcase-note">截图来自 Android 端；手写识别、文本编辑键盘、菜单定制、悬浮模式、物理键盘、花漾字与自定义主题为 Android 独有，iOS 与 HarmonyOS 界面风格一致、细节略有差异。</p>
    </div>
  </section>
</template>

<style scoped>
.showcase {
  padding: 88px 24px;
  background: var(--yy-bg-soft);
  border-top: 1px solid var(--yy-line);
  border-bottom: 1px solid var(--yy-line);
}

.showcase-tabs {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 36px;
}

.showcase-tab {
  padding: 8px 20px;
  border: 1px solid var(--yy-line);
  border-radius: 999px;
  background: var(--yy-card);
  font-size: 14px;
  font-weight: 600;
  color: var(--yy-ink-2);
  cursor: pointer;
  transition: all 0.2s ease;
}

.showcase-tab:hover {
  color: var(--yy-ink);
  border-color: var(--yy-brand);
}

.showcase-tab.active {
  color: #fff;
  background: var(--yy-brand);
  border-color: var(--yy-brand);
}

.showcase-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px 20px;
  max-width: 1152px;
  margin: 32px auto 0;
  padding: 0;
  list-style: none;
}

.showcase-figure {
  margin: 0;
  border: 1px solid var(--yy-line);
  border-radius: 14px;
  overflow: hidden;
  background: var(--yy-card);
  box-shadow: var(--yy-shadow);
  transition: transform 0.25s ease;
}

.showcase-item:hover .showcase-figure {
  transform: translateY(-3px);
}

.showcase-figure img {
  display: block;
  width: 100%;
  height: auto;
}

.showcase-name {
  margin: 14px 0 4px;
  font-size: 15px;
  font-weight: 700;
  color: var(--yy-ink);
}

.showcase-desc {
  margin: 0;
  font-size: 13px;
  color: var(--yy-ink-3);
}

.showcase-note {
  max-width: 1152px;
  margin: 36px auto 0;
  text-align: center;
  font-size: 12.5px;
  color: var(--yy-ink-3);
}

@media (max-width: 960px) {
  .showcase {
    padding: 64px 24px;
  }

  .showcase-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .showcase-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
