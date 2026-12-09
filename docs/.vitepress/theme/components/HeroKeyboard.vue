<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const items = [
  { pinyin: 'chunjing', word: '纯净', detail: '无广告 · 不采集' },
  { pinyin: 'anquan', word: '安全', detail: '完全离线' },
  { pinyin: 'qingkuai', word: '轻快', detail: '引擎轻量' }
]

const rows = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['分词', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫'],
  ['123', ',', '空格', '。', '↵']
]

const fullText = items.map((item) => item.word).join(' · ')

const typed = ref(fullText)
const pinyin = ref('')
const activeKey = ref('')
const litCount = ref(items.length)

let alive = false

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function typeLoop() {
  while (alive) {
    typed.value = ''
    litCount.value = 0
    for (let i = 0; i < items.length && alive; i++) {
      const item = items[i]
      pinyin.value = ''
      for (const letter of item.pinyin) {
        pinyin.value += letter
        activeKey.value = letter.toUpperCase()
        await wait(130)
        if (!alive) return
        activeKey.value = ''
        await wait(45)
      }
      await wait(360)
      if (!alive) return
      activeKey.value = '空格'
      typed.value = typed.value ? `${typed.value} · ${item.word}` : item.word
      litCount.value = i + 1
      pinyin.value = ''
      await wait(180)
      if (!alive) return
      activeKey.value = ''
      await wait(520)
    }
    await wait(2400)
  }
}

function keyClass(key) {
  return [
    activeKey.value === key ? 'is-hit' : '',
    ['分词', '123', ',', '。'].includes(key) ? 'hk-key-fn' : '',
    ['分词', '⌫'].includes(key) ? 'hk-key-wide' : '',
    key === '空格' ? 'hk-key-space' : '',
    key === '↵' ? 'hk-key-enter' : ''
  ]
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  alive = true
  typeLoop()
})

onBeforeUnmount(() => {
  alive = false
})
</script>

<template>
  <div class="hk" aria-hidden="true">
    <div class="hk-grid"></div>
    <div class="hk-glow"></div>

    <div class="hk-card">
      <div class="hk-top">
        <span class="hk-engine"><i class="hk-dot"></i>离线引擎运行中</span>
        <span class="hk-meta">0 网络请求 · 0 上传</span>
      </div>

      <div class="hk-editor">
        <div class="hk-output">
          <span>{{ typed }}</span>
          <i class="hk-caret"></i>
        </div>
        <div class="hk-compose">
          <span class="hk-pinyin">{{ pinyin || '\u200b' }}</span>
        </div>
      </div>

      <div class="hk-keys">
        <div v-for="(row, ri) in rows" :key="ri" class="hk-row" :class="`hk-row-${ri}`">
          <span
            v-for="key in row"
            :key="key"
            class="hk-key"
            :class="keyClass(key)"
          >{{ key }}</span>
        </div>
      </div>
    </div>

    <div
      v-for="(chip, i) in items"
      :key="chip.word"
      class="hk-chip"
      :class="[`hk-chip-${i + 1}`, { 'is-on': litCount > i }]"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <template v-if="i === 0">
          <path d="M20 4.5c-6.8-.8-11.2 2-13 5.6-1.5 3-.7 6.3 1.6 8.1 2.4 1.9 5.9 1.6 7.9-.8 2.3-2.7 2.7-7.3 3.5-12.9z" />
          <path d="M4.5 19.5c2.5-4 5.4-6.5 9-8.5" />
        </template>
        <template v-else-if="i === 1">
          <path d="M12 3.5l7 2.6v5.2c0 4.6-3 8.1-7 9.2-4-1.1-7-4.6-7-9.2V6.1z" />
          <path d="M9.2 12l2 2 3.6-3.8" />
        </template>
        <template v-else>
          <path d="M13.2 3.5L5.6 13.6h5.2l-1 6.9 7.6-10.1h-5.2z" />
        </template>
      </svg>
      <strong>{{ chip.word }}</strong>
      <em>{{ chip.detail }}</em>
    </div>
  </div>
</template>

<style scoped>
.hk {
  position: relative;
  width: 100%;
  padding: 18px 22px 26px;
}

.hk-grid {
  position: absolute;
  inset: -2% -3% 0;
  z-index: 0;
  background-image: radial-gradient(var(--yy-line) 1px, transparent 1px);
  background-size: 20px 20px;
  opacity: 0.55;
  -webkit-mask-image: radial-gradient(closest-side, #000 32%, transparent 76%);
  mask-image: radial-gradient(closest-side, #000 32%, transparent 76%);
}

.hk-glow {
  position: absolute;
  inset: -10% -8%;
  z-index: 0;
  background: radial-gradient(closest-side, var(--yy-brand-soft), transparent 70%);
  filter: blur(8px);
  animation: hk-breathe 7s ease-in-out infinite;
}

.hk-card {
  position: relative;
  z-index: 2;
  padding: 14px 16px 16px;
  border: 1px solid var(--yy-line);
  border-radius: 22px;
  background: linear-gradient(168deg, var(--yy-card), var(--yy-bg-soft));
  box-shadow: 0 1px 2px rgba(23, 36, 43, 0.04), 0 28px 60px -24px rgba(23, 36, 43, 0.32);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.hk:hover .hk-card {
  transform: translateY(-4px);
  box-shadow: 0 1px 2px rgba(23, 36, 43, 0.04), 0 36px 70px -24px rgba(23, 36, 43, 0.38);
}

.hk-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 11.5px;
  color: var(--yy-ink-3);
}

.hk-engine {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-weight: 600;
  color: var(--yy-ink-2);
}

.hk-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--yy-brand);
  box-shadow: 0 0 0 3px var(--yy-brand-soft);
  animation: hk-pulse 2s ease-in-out infinite;
}

.hk-meta {
  white-space: nowrap;
}

.hk-editor {
  margin: 10px 0;
  padding: 10px 14px;
  border: 1px solid var(--yy-line);
  border-radius: 14px;
  background: var(--yy-bg-soft);
}

.hk-output {
  display: flex;
  align-items: center;
  min-height: 26px;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--yy-ink);
}

.hk-caret {
  width: 2px;
  height: 1.05em;
  margin-left: 3px;
  border-radius: 1px;
  background: var(--yy-brand);
  animation: hk-blink 1.06s steps(1) infinite;
}

.hk-compose {
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: 20px;
  margin-top: 4px;
  overflow: hidden;
}

.hk-pinyin {
  flex-shrink: 0;
  min-width: 80px;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--yy-brand-deep);
}

.hk-keys {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.hk-row {
  display: flex;
  gap: 6px;
}

.hk-row-1 {
  padding: 0 4.4%;
}

.hk-row-2 {
  padding: 0 1.2%;
}

.hk-key {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 38px;
  border: 1px solid var(--yy-line);
  border-radius: 8px;
  background: var(--yy-card);
  box-shadow: 0 1px 2px rgba(23, 36, 43, 0.05);
  font-size: 13px;
  font-weight: 600;
  color: var(--yy-ink-2);
  transition: background 0.12s ease, color 0.12s ease, border-color 0.12s ease,
    transform 0.12s ease, box-shadow 0.12s ease;
}

.hk-key.is-hit {
  border-color: var(--yy-brand);
  background: var(--yy-brand);
  color: #fff;
  transform: translateY(1px);
  box-shadow: 0 0 0 4px var(--yy-brand-soft);
}

.hk-key-fn {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--yy-ink-3);
}

.hk-key-wide {
  flex-grow: 1.35;
}

.hk-key-space {
  flex-grow: 3.2;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--yy-ink-3);
}

.hk-key-enter {
  background: var(--yy-brand-soft);
  color: var(--yy-brand-deep);
}

.hk-chip {
  position: absolute;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px 7px 10px;
  border: 1px solid var(--yy-line);
  border-radius: 12px;
  background: var(--yy-card);
  box-shadow: 0 10px 28px rgba(23, 36, 43, 0.14);
  font-size: 12px;
  font-weight: 600;
  color: var(--yy-ink-2);
  white-space: nowrap;
  transition: border-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
}

.hk-chip svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  color: var(--yy-ink-3);
  transition: color 0.3s ease;
}

.hk-chip strong {
  font-weight: 700;
  color: var(--yy-ink);
}

.hk-chip em {
  font-style: normal;
  font-weight: 500;
  color: var(--yy-ink-3);
}

.hk-chip em::before {
  content: '·';
  margin-right: 6px;
}

.hk-chip.is-on {
  border-color: var(--yy-brand);
  color: var(--yy-brand-deep);
  box-shadow: 0 10px 30px var(--yy-brand-soft);
}

.hk-chip.is-on svg {
  color: var(--yy-brand);
}

.hk-chip-1 {
  top: -4px;
  left: 12px;
  animation: hk-float 6s ease-in-out infinite alternate;
}

.hk-chip-2 {
  top: -4px;
  right: -8px;
  animation: hk-float 7s ease-in-out infinite alternate-reverse;
}

.hk-chip-3 {
  bottom: -6px;
  left: 30px;
  animation: hk-float 6.5s ease-in-out infinite alternate;
}

:global(.dark) .hk-card {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 28px 60px -24px rgba(0, 0, 0, 0.6);
}

:global(.dark) .hk-editor {
  background: var(--yy-bg-mute);
}

:global(.dark) .hk-key {
  background: var(--yy-bg-mute);
}

:global(.dark) .hk-key-enter {
  background: var(--yy-brand-soft);
}

@keyframes hk-blink {
  0%,
  55% {
    opacity: 1;
  }
  56%,
  100% {
    opacity: 0;
  }
}

@keyframes hk-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 3px var(--yy-brand-soft);
  }
  50% {
    box-shadow: 0 0 0 5px transparent;
  }
}

@keyframes hk-breathe {
  0%,
  100% {
    opacity: 0.7;
    transform: scale(0.98);
  }
  50% {
    opacity: 1;
    transform: scale(1.02);
  }
}

@keyframes hk-float {
  from {
    transform: translateY(-3px);
  }
  to {
    transform: translateY(3px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hk-chip,
  .hk-glow,
  .hk-dot,
  .hk-caret {
    animation: none;
  }
}

@media (max-width: 960px) {
  .hk {
    padding: 16px 18px 24px;
  }

  .hk-chip-2 {
    right: -12px;
  }
}

@media (max-width: 560px) {
  .hk {
    padding: 14px 10px 22px;
  }

  .hk-card {
    padding: 12px 12px 14px;
    border-radius: 18px;
  }

  .hk-meta {
    display: none;
  }

  .hk-output {
    font-size: 18px;
  }

  .hk-pinyin {
    min-width: 62px;
    letter-spacing: 0.1em;
  }

  .hk-key {
    height: 34px;
    border-radius: 6px;
    font-size: 12px;
  }

  .hk-row {
    gap: 4px;
  }

  .hk-keys {
    gap: 4px;
  }

  .hk-chip {
    padding: 6px 9px;
    font-size: 11px;
  }

  .hk-chip em {
    display: none;
  }

  .hk-chip-1 {
    left: 4px;
  }

  .hk-chip-2 {
    right: 4px;
  }

  .hk-chip-3 {
    left: 14px;
  }
}
</style>
