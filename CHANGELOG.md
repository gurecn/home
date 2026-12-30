# 更新日志

本仓为官网，尚未纳入发布列车，按日期记录变更；线上由 `main` 推送后的 GitHub Pages 构建决定。

## [未发布]

- 三端功能对照表（`ParitySection.vue`）：「菜单定制」在 iOS 与 HarmonyOS 由「规划中」改为「已支持」并上移到已支持分组；「用户数据导出 / 导入」脚注改写为 iOS 与 HarmonyOS 覆盖设置、常用语、用户自造词、键盘布局与大小、剪贴板历史五个模块，未开启「允许完全访问」（iOS）或「完整体验模式」（HarmonyOS）时受限模块置灰不可选，Android 另覆盖键盘菜单与符号布局、自定义主题；小标题里「菜单定制为 Android 端独有」一并移除。
- 平台卡片（`PlatformSection.vue`）：iOS 与 HarmonyOS 补「菜单定制」，导出导入文案由「设置与剪贴板」/「设置、键盘布局与剪贴板」改为五个模块。
- 截图脚注（`ShowcaseSection.vue`）：「菜单定制」不再列为 Android 独有。
- 键盘一览（`ShowcaseSection.vue`）：「单手键盘」截图换为新界面实拍（`screenshots/onehand.jpg`，`96a4219`）。

## [2026-12-19]

已随 `3695e2d`（2026-12-13）、`cfd450c` 与 `5188b69`（2026-12-19）推送上线。

- 键盘一览（`ShowcaseSection.vue`）：「输入方案」新增乱序 17 键（`screenshots/double_lx17.jpg`），「键盘与面板」新增编辑键盘（`screenshots/textedit.jpg`，光标控制与复制粘贴）。
- 三端功能对照表（`ParitySection.vue`）：精简为 15 项大功能对照，移除空格键滑动移动光标、按键音效 / 振动 / 字号等细项；「用户数据导出 / 导入」在 iOS 与 HarmonyOS 标为「部分支持」并注明各自覆盖模块；手写识别、文本编辑键盘、菜单定制、悬浮模式、物理键盘、花漾字、主题与皮肤标为 Android 端独有。
- 平台卡片（`PlatformSection.vue`）：同步三端能力与数据导出范围文案；iOS 系统要求由 13.0 更正为 15.0（与工程 `IPHONEOS_DEPLOYMENT_TARGET` 一致）；HarmonyOS 卡片为「已上架华为应用市场」并挂 AppGallery 直链；Android 卡片拆分为「华为应用市场」「Google Play（内测）」两个并排一行的直达按钮。
- 下载弹窗（`DownloadModal.vue`）：桌面端点击任一渠道（含应用市场）弹出该链接的二维码与可点击链接，标题按渠道显示；手机端不拦截、直接打开链接；移除原多市场同屏弹窗。
- 功能卡片（`FeatureSection.vue`）：「全拼与九键」改为「多输入方案」，覆盖双拼 / 五笔画 / 乱序 17 / 智能英文。
- 截图脚注（`ShowcaseSection.vue`）：注明手写识别、文本编辑键盘、菜单定制、悬浮模式、物理键盘、花漾字与自定义主题为 Android 独有。
- `README.md`：三端获取方式补华为应用市场两条链接与 Google Play 封闭测试入口。

## [2026-12-09]

- 优化下载界面效果（`87f4be1`）
- 优化项目目标描述（`25f8d6c`）
- 首页整体风格重构：三端叙述、8 个区块组件，隐私页改为三端口径（`907abf9`）

## [2026-11-01]

- 优化下载按钮（`a52e3e5`）
- 优化主页显示（`7284530`）
