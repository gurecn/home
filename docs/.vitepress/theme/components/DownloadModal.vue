<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import QrcodeVue from 'qrcode.vue'

const visible = ref(false)
const url = ref('')
const title = ref('')

function openDownloadModal(e) {
  const detail = e.detail || {}
  const target = detail.url
  if (!target) return
  url.value = target
  title.value = detail.title || ''
  visible.value = true
}

function closeModal() {
  visible.value = false
}

function onOverlayClick(e) {
  if (e.target === e.currentTarget) closeModal()
}

function onKeydown(e) {
  if (e.key === 'Escape' && visible.value) closeModal()
}

onMounted(() => {
  window.addEventListener('yuyan:download', openDownloadModal)
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('yuyan:download', openDownloadModal)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div v-if="visible" class="dl-overlay" @click="onOverlayClick">
    <div class="dl-modal" role="dialog" aria-modal="true" :aria-label="title || '下载语燕输入法'">
      <button class="dl-close" aria-label="关闭" @click="closeModal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <h3 class="dl-title">{{ title || '下载语燕输入法' }}</h3>
      <p class="dl-sub">用手机扫描二维码，或点击下方链接打开</p>

      <div class="dl-qr">
        <QrcodeVue :value="url" :size="180" level="M" />
      </div>

      <a class="dl-link" :href="url" target="_blank" rel="noopener noreferrer">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
        <span>{{ url }}</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.dl-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(15, 23, 20, 0.55);
  backdrop-filter: blur(4px);
}

.dl-modal {
  position: relative;
  width: 100%;
  max-width: 380px;
  padding: 36px 32px 28px;
  border: 1px solid var(--yy-line);
  border-radius: 18px;
  background: var(--yy-card);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.dl-close {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  border: none;
  border-radius: 8px;
  background: none;
  color: var(--yy-ink-3);
  cursor: pointer;
  transition: all 0.15s ease;
}

.dl-close:hover {
  color: var(--yy-ink);
  background: var(--yy-bg-mute);
}

.dl-title {
  margin: 0 0 6px;
  font-size: 19px;
  font-weight: 700;
  color: var(--yy-ink);
}

.dl-sub {
  margin: 0 0 24px;
  font-size: 13.5px;
  color: var(--yy-ink-2);
}

.dl-qr {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.dl-qr :deep(canvas) {
  border-radius: 10px;
}

.dl-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border: 1px solid var(--yy-line);
  border-radius: 10px;
  background: var(--yy-bg-soft);
  font-size: 13px;
  line-height: 1.45;
  text-align: left;
  color: var(--yy-brand-deep) !important;
  text-decoration: none !important;
  word-break: break-all;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.dl-link:hover {
  border-color: var(--yy-brand);
  background: var(--yy-brand-soft);
}

.dl-link svg {
  flex: none;
}
</style>
