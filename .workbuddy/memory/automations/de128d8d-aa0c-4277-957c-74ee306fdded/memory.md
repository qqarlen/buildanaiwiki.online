# GSC 补页引擎 — 执行历史

## 2026-12-13（首次运行，建立基线）

**GSC 现状（28 天窗口 2026-11-15→12-13，sc-domain:buildanaiwiki.online）**：
- 数据极低：全站 28 天仅 ~30 展示、1 点击（首页 https 1 次）。属新站/早期爬取阶段。
- 7 个 query 维度词，全部 0 点击。

**本周 query 词表（基线，下周对照）**：
| query | 展示 | 点击 | 位置 | 落地页 |
|---|---|---|---|---|
| build an ai roblox wiki | 20 | 0 | 7.7 | 首页 (http+https 各) |
| build an ai wiki roblox | 4 | 0 | 7.5 | 首页 |
| roblox build an ai wiki | 2 | 0 | 6 | 首页 |
| build an ai | 1 | 0 | 9 | 首页 |
| build an ai code | 1 | 0 | 9 | 首页 |
| it is not cooling | 1 | 0 | 1 | /guide（杂音/误匹配，放弃） |
| rack node build an ai roblox | 1 | 0 | 11 | 首页（rack 簇，已承接于 /properties） |

**页面维度高展示零点击（本周快照）**：
- 首页 https 43 / http 17 / www 15 展示、位置 6-7.5、仅 1 点击 → 首页承接 codes/wiki 意图但快答太浅（本次已修）
- /properties 10 展示 pos 5
- /guide 6、/beginner-guide 4、/parts 3

**本周处置（三类）**：
1. **改现有页（执行）**：首页 app/page.tsx 加「Build an AI codes and rewards at a glance」快答段（~210 词）+ 首页 FAQ（4 条：当前码/如何兑换/怎么开始/是否给 Robux）+ FAQPage schema。承接 5 个 codes/wiki 意图词（build an ai code、build an ai、roblox build an ai wiki 等落首页 pos 6-9 零点击）。首页 main-body 字数 1366→1576（>1200 通过）。
2. **建新页（暂缓）**：rack node 词（1 展示 pos 11）已有 /properties 承接；无词达到「排名 2-10 且无页」建新页阈值。本周不建新页。
3. **放弃（记录原因）**：
   - "it is not cooling"（pos 1，1 展示）→ 通用短语误匹配，非游戏词，流量<3 杂音，放弃。
   - rack node / 其他零件词（<3 流量）→ 已有 /parts、/properties、/guide 承接，不重复建页。

**双源验证**：首页新增 codes 快答/FAQ 全部回溯 data/codes.json + docs/关键词素材.md 已核验事实（码值/奖励/兑换路径 M>GAME>REDEEM、大小写敏感、40KCCU=2 GPU Crates、首波 unconfirmed/次波两源一致）。未引入任何未核验数字。

**部署**：deploy-cf.mjs 全绿（typecheck✓ build✓ 15页全过1200 floor✓ SEO✓ CF上传✓ 生产200✓ IndexNow 15 URL→HTTP200）。生产验证：首页新 FAQ 段落+FAQPage schema 已 live，sitemap 仍 15 URL。

**GSC 服务账号**：workbuddy-reader@nanobanana-analytics 正常返回数据（无 403），无需提醒用户加 Full 用户。

**下周对照基线**：重点看「新增词/增长词」——尤其 codes 词（build an ai code）与 wiki 词（build an ai roblox wiki）是否因首页快答+FAQ schema 获得点击；rack 词若涨到 2-10 位可评估建 /rack-node 承接页。

## 2026-12-20（第二次运行）

**GSC 现状（28 天窗口 2026-11-22→12-20）**：
- 主词大幅爬升：「build an ai roblox wiki」260 imp / 25 clicks / pos 6.4；「build an ai」64 imp / 0 clicks / pos 6.5；「build an ai codes」6 imp / pos 28.5。
- 页面维度：/ 合计 1166 imp / 59 clicks；/guide 265 imp / 5 clicks / pos 6.5；/properties 337 imp / 2 clicks / pos 4.4；/parts 408 imp / 6 clicks。

**本周处置（三类）**：
1. **改现有页（执行）**：/guide 加页首 Quick answers + FAQ 两条（Network Switch / 买 CPU），/beginner-guide 加 Before you start 快答卡（CPU / Switch / 降温），/properties 加 Rack nodes quick answer 卡（rack node 定义/放置/冷却）。生产字数 1581/1404/1520，均 >1200。
2. **建新页（暂缓）**：新增词全部被现有页承接；无词达到“排名 2-10 且无对应页”建新页阈值。
3. **放弃（记录原因）**：非英语杂音 40+ 条（bu ne işe yarıyor / cara memasangnya / что делать / 왜이럼 等）；泛问杂音（how do i make more money / it is not cooling / what gpu 等 1-2 imp）；corbel r4（3 imp pos 5，已有 /properties + /parts 承接）。

**双源验证**：三页新增快答均回溯 docs/关键词素材.md 与 data/codes.json 已核验事实（Network Switch +4 PC / 不加电、CPU 购买路径、rack node 组成与放置、Corbel R4 八格 A1-A4/B1-B4、Gale Glacier 30 $45,000），未引入未核验数字。

**部署与 IndexNow**：node scripts/deploy-cf.mjs 全绿——typecheck ✓、build ✓、16 页字数 ✓、SEO ✓、CF Pages 上传 105 文件 ✓、生产 / /codes /sitemap.xml /robots.txt 均 200 ✓、IndexNow 16 URL → HTTP 200 ✓。生产验证 guide 页已 live，sitemap 16 URL。

**GSC 服务账号**：workbuddy-reader@nanobanana-analytics 正常返回数据（无 403）。

**下周对照基线词表**：
- build an ai roblox wiki 260/25/6.4；build an ai wiki roblox 65/4/6.1；build an ai 64/0/6.5；roblox build an ai wiki 35/3/6.2
- build an ai code 9/0/9.2；build an ai codes 6/0/28.5；codes for build an ai 2/0/7
- how to use network switch 3 变体 17/0/7-7.7；buy/get cpu 5 变体 10/0/2-10
- rack node 2 词 2/0/9-11；corbel r4 3/0/5；it is not cooling 2/0/1
- 下周期重点：观察 /guide /beginner-guide /properties CTR 是否提升；若 build an ai codes 进 2-10 位或 rack 词展示翻倍，再评估单建 /rack-node 或 /ship-gen-2 承接页。
