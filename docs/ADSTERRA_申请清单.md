# Adsterra 广告位申请清单 — Build an AI Wiki（方案 A 新手稳妥版）

> 站点：https://www.buildanaiwiki.online
> 策略：可见广告位 2–3 个 + 1 Social Bar + Smartlink 点缀。**不开 Popunder、不开插屏。**
> 原则：申请后把你拿到的**代码片段整段发回给我**，我来填进 `lib/adsterra.ts` 并部署。

---

## 一、需要申请的 5 个广告单元

| # | 后台类型 | 尺寸/格式 | 代码形式 | 放在本站哪里 |
|---|---|---|---|---|
| 1 | Banner（展示横幅） | **728×90** 桌面leaderboard | atOptions + invoke.js（老式 iframe） | 每个攻略页 hero 下方、正文之前 |
| 2 | Banner（展示横幅） | **320×50** 移动端 | atOptions + invoke.js（老式 iframe） | header 下方，仅手机显示 |
| 3 | Native Banner（原生）第 1 个 | Widget layout 4:1（宽度自动撑满容器，无固定高度概念） | **container-div 式**：`<script src=...></script>` + `<div id="container-XXX"></div>`（后台默认就是这个，✅ 已确认） | 顶部横幅之后、正文第一段之前 |
| 4 | **Native Banner（原生）第 2 个**（新单元，不是 Banner！） | 同上，Widget layout 4:1 | 同上，container-div 式 | 桌面右侧 sticky 栏，≥1024px 才显示；移动端不渲染 |
| 5 | Social Bar | Social Bar（后台默认） | 单个 `<script src=...></script>` | `</body>` 前，全站一页一份 |

**另需 1 个（可选，不算可见广告位）：**

| # | 后台类型 | 拿到什么 | 用在哪 |
|---|---|---|---|
| 6 | Smartlink | 一条 URL（形如 `https://...`） | "更多工具 / 相关攻略 / 补丁下载"这类文字链接上点缀 |

---

## 二、申请时怎么选（避免踩坑）

1. **#1 / #2 顶部横幅**：后台创建两个独立 Banner 单元，一个设 728×90、一个设 320×50。Adsterra 给的横幅代码通常是 `window.atOptions = {...}` + 一段 `invoke.js` 的 script src。**两个都要，因为桌面/移动互斥由本站代码控制**。
2. **#3 / #4 都是 Native Banner**：后台 "Widget layout" 选 **4:1** 即可（2026-12-12 截图已确认，Native Banner 默认给的就是 container-div 格式：`<script>` + `<div id="container-XXX">`，与本站组件完全匹配）。它没有"自适应尺寸"选项是正常的——宽度自动撑满容器。Font size / Font color 保持 Inherit。
   **#4 必须再建一个独立的 Native Banner 单元**（同一个单元的代码不能一页放两份；普通 Banner 只有 atOptions 老式代码会跟顶部横幅冲突，所以侧边栏也用原生）。两个单元的其他设置完全一样没关系，ID 不同即可。
3. **#5 Social Bar**：一页只能放一份脚本，本站已按"全站一份"接好。
4. **#6 Smartlink**：申请后是一条可直接点击的 URL，不是 script。拿到后我挑几处相关文字挂上去。
5. **不要申请 / 不要启用**：Popunder、Interstitial（插屏）。方案 A 明确不开，本站也已不挂载这两类组件。

---

## 三、发回给我时，请按这个格式贴

```
1) 顶部横幅 728×90：
<paste 完整代码片段>

2) 顶部横幅 320×50：
<paste 完整代码片段>

3) 原生 Native：
<paste 完整代码片段，含 container-XXX id>

4) 侧边栏 300×250：
<paste 完整代码片段，含 container-XXX id>

5) Social Bar：
<paste 完整 script src>

6) Smartlink：
<URL>
```

我收到后：填配置 → `ADSTERRA_ENABLED=true` → typecheck → build → 部署 → 线上核验广告 DOM + 移动视口回归。

---

## 四、风控备注（已在本站实现）

- 攻略表格、截图、步骤、BOSS 打法区域**不插广告**；原生只在 hero 结束、正文开始前一处。
- 侧边栏仅桌面 ≥1024px 渲染，移动端彻底关掉，避免挤变形。
- 顶部桌面/移动横幅用媒体查询互斥，同页只有一个 atOptions 单元。
- Social Bar 全站一份；无 Popunder、无插屏叠加。
- 广告脚本 `async` + `data-cfasync=false`，不阻塞攻略图片/表格渲染。
- 如后续要上 AdSense，需再评估两边政策兼容（侵入式叠加风险）。
