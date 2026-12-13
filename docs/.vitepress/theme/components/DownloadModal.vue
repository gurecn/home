<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import QrcodeVue from 'qrcode.vue'

const visible = ref(false)
const url = ref('')
const host = ref('')
const markets = ref([])

function openDownloadModal(e) {
  const detail = e.detail || {}
  if (detail.markets?.length) {
    markets.value = detail.markets
    url.value = ''
    host.value = ''
    visible.value = true
    return
  }
  const target = detail.url
  if (!target) return
  markets.value = []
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

      <h3 class="dl-title">{{ markets.length ? '应用市场下载' : '下载语燕输入法' }}</h3>
      <p class="dl-sub">
        {{ markets.length ? '使用手机扫码，跳转对应商店或内测申请页' : '用手机扫描二维码，直达下载页面' }}
      </p>

      <template v-if="markets.length">
        <div class="dl-markets">
          <div v-for="m in markets" :key="m.label" class="dl-market">
            <div class="dl-market-qr" :class="{ 'is-live': m.url }">
              <QrcodeVue v-if="m.url" :value="m.url" :size="132" level="M" />
              <template v-else>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="6" height="6" rx="1" />
                  <rect x="14.5" y="3.5" width="6" height="6" rx="1" />
                  <rect x="3.5" y="14.5" width="6" height="6" rx="1" />
                  <path d="M14.5 14.5H17V17h-2.5z" />
                  <path d="M19.5 14.5H21V18M21 20v.5h-3.5M14.5 20.5h2" />
                </svg>
                <span>即将上架</span>
              </template>
            </div>
            <p class="dl-market-name">{{ m.label }}</p>
          </div>
        </div>
        <p class="dl-market-note">扫码后前往对应商店或申请页</p>
      </template>

      <template v-else>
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
      </template>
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

.dl-markets {
  display: flex;
  justify-content: center;
  gap: 18px;
  margin-bottom: 16px;
}

.dl-market {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
}

.dl-market-qr {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 132px;
  height: 132px;
  border: 1.5px dashed var(--yy-line);
  border-radius: 12px;
  background: var(--yy-bg-soft);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--yy-ink-3);
}

.dl-market-qr.is-live {
  border-style: solid;
  background: #fff;
}

.dl-market-qr :deep(canvas) {
  border-radius: 6px;
}

.dl-market-qr svg {
  width: 34px;
  height: 34px;
  opacity: 0.7;
}

.dl-market-name {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--yy-ink-2);
}

.dl-market-note {
  margin: 0;
  font-size: 12px;
  color: var(--yy-ink-3);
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
