# 语燕输入法 · 官网

在线地址：<https://www.emzz.cn/>

语燕输入法官方网站的源码 —— 单页站点，承载三端的介绍、下载入口与隐私政策。

技术栈：[VitePress](https://vitepress.dev/) 1.6 + Vue 3，外加 [qrcode.vue](https://github.com/scopewu/qrcode.vue) 生成下载二维码。
**页面不加载任何第三方脚本、字体 CDN 或统计代码**，访问者的请求只发生在本机与站点之间。

## 三端应用仓库

| 平台 | 仓库 | 获取方式 |
|---|---|---|
| Android | [gurecn/YuyanIme-android](https://github.com/gurecn/YuyanIme-android) | [华为应用市场](https://appgallery.huawei.com/app/C120082121) / [GitHub Releases](https://github.com/gurecn/YuyanIme-android/releases) / [Gitee Releases](https://gitee.com/gurecn/YuyanIme-android/releases)；[Google Play](https://github.com/gurecn/YuyanIme-android/discussions/949) 封闭测试中，按该页申请加入 |
| iOS | [gurecn/YuyanIme-iOS](https://github.com/gurecn/YuyanIme-iOS) | [App Store](https://apps.apple.com/cn/app/id6839591875) |
| HarmonyOS | [gurecn/YuyanIme-ohos](https://github.com/gurecn/YuyanIme-ohos) | [华为应用市场](https://appgallery.huawei.com/app/detail?id=com.yuyan.pinyin.hm) |

- 隐私政策：<https://www.emzz.cn/privacypolicy.html>（仓库内源文件：[docs/privacypolicy.md](./docs/privacypolicy.md)）

## 目录结构

```
docs/
├─ index.md                     首页，正文只有一个 <HomePage />
├─ privacypolicy.md             隐私政策（线上 <https://www.emzz.cn/privacypolicy.html> 的源文件）
├─ public/
│  ├─ logo.svg                  站点 logo 与 favicon
│  └─ screenshots/              键盘截图，统一 1080×810
└─ .vitepress/
   ├─ config.mts                站点标题、导航、社交链接
   └─ theme/
      ├─ index.ts               注册全局组件、引入样式
      ├─ custom.css             设计令牌与区块共用样式
      └─ components/            首页的 8 个区块组件
.github/workflows/deploy.yml    构建并发布到 GitHub Pages
```

区块与导航锚点的对应关系：`#download` 选择平台 · `#features` 功能 · `#showcase` 键盘一览 · `#parity` 三端对照 · `#source` 项目开源。

## 本地开发与构建

需要 Node.js 18 及以上。

```sh
npm ci                  # 安装依赖
npm run docs:dev        # 开发服务器 → http://localhost:5173/
npm run docs:build      # 构建，产物在 docs/.vitepress/dist
npm run docs:preview    # 预览构建结果 → http://localhost:4173/
```

构建阶段会做 SSR 预渲染，所以 `window` / `document` 只能出现在事件处理函数与 `onMounted` 中；`dist/` 与 `.vitepress/cache/` 已 gitignore，不要提交产物。

## 部署

推送到 `main` 即触发 GitHub Actions（`.github/workflows/deploy.yml`）：`npm ci` → `npm run docs:build` → 发布 `docs/.vitepress/dist` 到 GitHub Pages。自定义域名配置在仓库 **Settings → Pages**，不在仓库文件里，Pages 的构建源为 **GitHub Actions**。

因此：**改动只有推送到远端 `main` 才会出现在线上**，本地提交不影响已发布的页面。

## 改内容时的几条约定

- 首页是**单页滚动 + 页内锚点**，不是多页站点。新增区块要同时补 `config.mts` 的导航项与区块的 `id`。
- 图片标签请写 `width` / `height`。缺少尺寸时懒加载会改变页面高度，导致锚点定位偏移。

- 功能描述按各端**实际已实现**的能力写；尚未上线的写「规划中」，不要按某单一端的口径概括三端。

## 参与方式

本仓库以 [BSD-3-Clause](./LICENSE) 协议开源，欢迎 Star 与 Issue。

为维护项目提交的干净与管理，**暂不接受 Pull Request**；发现错别字、信息过期或显示问题，直接开 Issue 说明即可。

## 许可与第三方声明

- 本站点源码：[LICENSE](./LICENSE)（BSD-3-Clause），与三端应用仓库同协议。
- [Inter](https://rsms.me/inter/) 字体文件随 VitePress 默认主题一并输出，遵循 [SIL Open Font License 1.1](https://scripts.sil.org/OFL)。
- [qrcode.vue](https://github.com/scopewu/qrcode.vue)：MIT，Copyright (c) 2017 scope.wu。
- 三端应用仓库各自附 `LICENSE` 与 `NOTICE`，其中含 librime 等上游组件的许可声明。

## 联系与反馈

- 输入法本身的问题（候选、键盘、兼容性）：请到对应端的仓库提 Issue。
- 站点内容、显示与下载入口的问题：在本仓库提 Issue。
