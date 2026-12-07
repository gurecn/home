import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/',
  title: '语燕输入法',
  description:
    '纯净、安全、轻快的离线中文输入法，支持 Android、iOS、HarmonyOS，完全开源、不联网、不采集。',
  head: [['link', { rel: 'icon', href: '/logo.svg' }]],
  themeConfig: {
    aside: false,
    logo: '/logo.svg',
    nav: [
      { text: '下载', link: '/#download' },
      { text: '功能', link: '/#features' },
      { text: '键盘一览', link: '/#showcase' },
      { text: '三端对照', link: '/#parity' },
      { text: '源码', link: '/#source' },
      { text: '隐私政策', link: '/privacypolicy' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/gurecn/YuyanIme' },
      { icon: 'gitee', link: 'https://gitee.com/gurecn/YuyanIme' }
    ],
    footer: {
      copyright: 'Copyright © 2026 语燕输入法. All Rights Reserved.'
    }
  }
})
