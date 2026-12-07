<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import QrcodeVue from 'qrcode.vue'

const visible = ref(false)
const url = ref('')
const host = ref('')

function openDownloadModal(e) {
  const target = e.detail?.url
  if (!target) return
  url.value = target
  host.value = new URL(target).hostname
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
    <div class="dl-modal" role="dialog" aria-modal="true" aria-label="下载语燕输入法">
      <button class="dl-close" aria-label="关闭" @click="closeModal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <h3 class="dl-title">下载语燕输入法</h3>
      <p class="dl-sub">用手机扫描二维码，直达下载页面</p>

      <div class="dl-qr">
        <QrcodeVue :value="url" :size="180" level="M" />
        <p class="dl-host">{{ host }}</p>
      </div>

      <a class="dl-direct" :href="url" target="_blank" rel="noopener noreferrer">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        在浏览器中打开下载页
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
  max-width: 360px;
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
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
}

.dl-qr :deep(canvas) {
  border-radius: 10px;
}

.dl-host {
  margin: 0;
  font-size: 12px;
  color: var(--yy-ink-3);
}

.dl-direct {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: 10px;
  background: var(--yy-brand);
  font-size: 14px;
  font-weight: 600;
  color: #fff !important;
  text-decoration: none !important;
  transition: background 0.2s ease, transform 0.2s ease;
}

.dl-direct:hover {
  background: var(--yy-brand-deep);
  transform: translateY(-1px);
}
</style>
