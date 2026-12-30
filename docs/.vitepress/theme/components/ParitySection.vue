<script setup>
const rows = [
  { name: '中文输入（全拼 / 九宫格 / 双拼 / 五笔画 / 乱序 17）', a: 'yes', i: 'yes', h: 'yes' },
  { name: '候选联想 · 词频调频', a: 'yes', i: 'yes', h: 'yes' },
  { name: '常用语快捷输入', a: 'yes', i: 'yes', h: 'yes' },
  { name: '剪贴板历史', a: 'yes', i: 'yes', h: 'yes' },
  { name: '无痕模式（三档）', a: 'yes', i: 'yes', h: 'yes' },
  { name: '键盘尺寸与位置调节', a: 'yes', i: 'yes', h: 'yes' },
  { name: '深色模式', a: 'yes', i: 'yes', h: 'yes' },
  { name: '菜单定制', a: 'yes', i: 'yes', h: 'yes' },
  { name: '用户数据导出 / 导入', a: 'yes', i: 'partial', h: 'partial' },
  { name: '手写识别', a: 'yes', i: 'no', h: 'no' },
  { name: '文本编辑键盘（光标控制）', a: 'yes', i: 'no', h: 'no' },
  { name: '悬浮模式', a: 'yes', i: 'no', h: 'no' },
  { name: '物理键盘支持', a: 'yes', i: 'no', h: 'no' },
  { name: '花漾字', a: 'yes', i: 'no', h: 'no' },
  { name: '主题与皮肤', a: 'yes', i: 'no', h: 'no' }
]

const cols = [
  { key: 'a', label: 'Android' },
  { key: 'i', label: 'iOS' },
  { key: 'h', label: 'HarmonyOS' }
]
</script>

<template>
  <section id="parity" class="parity">
    <div class="section-inner">
      <header class="section-head">
        <h2 class="section-title">三端功能对照</h2>
        <p class="section-sub">核心输入、词库与隐私能力三端一致；手写识别、文本编辑键盘、悬浮模式、物理键盘、花漾字与主题皮肤为 Android 端独有。</p>
      </header>

      <div class="parity-table-wrap">
        <table class="parity-table">
          <thead>
            <tr>
              <th scope="col" class="parity-feature-col">功能</th>
              <th v-for="c in cols" :key="c.key" scope="col">{{ c.label }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rows" :key="r.name">
              <th scope="row">{{ r.name }}</th>
              <td v-for="c in cols" :key="c.key">
                <span v-if="r[c.key] === 'yes'" class="cell-yes" aria-label="已支持">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4.5 12.5l5 5 10-11" />
                  </svg>
                  已支持
                </span>
                <span v-else-if="r[c.key] === 'partial'" class="cell-partial" title="仅部分数据模块">部分支持</span>
                <span v-else class="cell-planned">规划中</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="parity-note">对照结果基于三端源码逐项核对（2026 年 12 月），功能同步随版本更新推进。<br />「部分支持」指用户数据导出 / 导入：iOS 与 HarmonyOS 覆盖设置、常用语、用户自造词、键盘布局与大小、剪贴板历史五个模块，未开启「允许完全访问」（iOS）或「完整体验模式」（HarmonyOS）时受限模块置灰不可选；Android 另覆盖键盘菜单与符号布局、自定义主题。</p>
    </div>
  </section>
</template>

<style scoped>
.parity {
  padding: 88px 24px;
  background: var(--yy-bg);
}

.parity-table-wrap {
  max-width: 880px;
  margin: 44px auto 0;
  border: 1px solid var(--yy-line);
  border-radius: var(--yy-radius);
  background: var(--yy-card);
  overflow-x: auto;
  box-shadow: var(--yy-shadow);
}

.parity-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  min-width: 560px;
}

.parity-table thead th {
  padding: 16px 20px;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
  color: var(--yy-ink);
  background: var(--yy-bg-soft);
  border-bottom: 1px solid var(--yy-line);
  white-space: nowrap;
}

.parity-table thead th.parity-feature-col {
  text-align: left;
}

.parity-table tbody th {
  padding: 14px 20px;
  text-align: left;
  font-weight: 500;
  color: var(--yy-ink-2);
  border-bottom: 1px solid var(--yy-line);
  white-space: nowrap;
}

.parity-table tbody td {
  padding: 14px 20px;
  text-align: center;
  border-bottom: 1px solid var(--yy-line);
  white-space: nowrap;
}

.parity-table tbody tr:last-child th,
.parity-table tbody tr:last-child td {
  border-bottom: none;
}

.cell-yes {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--yy-brand-deep);
}

.cell-yes svg {
  width: 14px;
  height: 14px;
}

.cell-partial {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border: 1px solid var(--yy-line);
  border-radius: 999px;
  background: var(--yy-bg-mute);
  font-size: 12px;
  font-weight: 600;
  color: var(--yy-ink-2);
}

.cell-planned {
  font-size: 12.5px;
  color: var(--yy-ink-3);
}

.parity-note {
  max-width: 880px;
  margin: 20px auto 0;
  text-align: center;
  font-size: 12.5px;
  color: var(--yy-ink-3);
}

@media (max-width: 960px) {
  .parity {
    padding: 64px 24px;
  }
}
</style>
