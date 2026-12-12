# 竞品原文存档 INDEX（2026-12-12）

采集方式：curl + 浏览器 UA + Clash 7897 代理（沙箱默认代理对部分站返回 000），原文直存 HTML，未改写。挡 Cloudflare 的源删除并在下表标注，正文数据改由 WebSearch 摘要引用且降级为 🔶。

## 域名家族（query.domains / rdap 探活 + DR 快查）

| 域名 | 状态 | DR | 正文词数 | 判定 |
|---|---|---|---|---|
| buildanai.com | HTTP 200 但空壳（0 词） | 0 | 0 | 占坑，不入档 |
| buildanai.org | 活站 | 0 | 1156 | 相关内容站 → 存档 3 页 |
| buildanai.wiki | 活站 | 0 | 1294 | 相关内容站 → 存档 3 页（含 vs-hack 澄清页） |
| buildanai.online | 活站（Next.js） | 0 | 1182 | 相关内容站 → 存档 3 页 |
| buildanaiwiki.com/net/org/wiki | 未解析（HTTP 000） | — | — | 可注册但本站已拿 .online |
| **buildanaiwiki.online** | **本站（已注册）** | — | — | — |

**抢注聚类**：三活站内容 last checked 均 12-06~12-10，与游戏 11-14 上线 + 12-05 codes 出现同步 → batch 玩家已进场但全 DR0，无强敌。同行覆盖：codes / parts / properties / gamepasses / tierlist / updates / components / guide / vs-hack 澄清。
**我方差异化缺口**：①零件逐件数据库 + 可筛选（对手仅静态汇总表）②数值工具（算力/散热/电网预算计算器，全市场 0 工具页）③官方 API 动态 CCU（对手全是快照数字）④codes 分歧诚实双写（对手单站站队）。

## 存档文件清单

### domain-family/
| 文件 | 源 | 说明 |
|---|---|---|
| buildanai_org_home.html | https://buildanai.org/ | 首页，codes/wiki 导航 |
| buildanai_org_parts.html | https://buildanai.org/parts/ | **核心：完整零件数值表 9 sources** |
| buildanai_org_properties.html | https://buildanai.org/properties/ | **核心：房产阶梯 + Desert 活动 12-11** |
| buildanai_wiki_home.html | https://buildanai.wiki/ | 首页 |
| buildanai_wiki_vs_hack.html | https://buildanai.wiki/build-an-ai-vs-hack | **核心：同名双游戏对照表** |
| buildanai_wiki_gamepasses.html | https://buildanai.wiki/game-passes | gamepass 清单 |
| buildanai_online_home.html | https://buildanai.online/ | 首页 |
| buildanai_online_tierlist.html | https://buildanai.online/tierlist/ | tier list 索引（正文 299 词，薄） |
| buildanai_online_updates.html | https://buildanai.online/updates/build-an-ai-latest-update-patch-notes-december-2026/ | **核心：12 月补丁细节** |

### media/
| 文件 | 源 | 说明 |
|---|---|---|
| beebom_codes.html | https://beebom.com/build-an-ai-codes | 3 码 + redeem 步骤 |
| gamesgg_codes.html | https://games.gg/roblox/guides/build-an-ai-codes | 3 码 + 硬件/温度/电路建议 |
| dexerto_codes.html | https://dexerto.com/roblox/build-an-ai-codes-3434927 | 3 码 |
| newgamescout_guide.html | https://newgamescout.com/build-an-ai/guide | **2471 词逐帧攻略：键位/电路/收益样例** |
| newgamescout_codes.html | https://newgamescout.com/build-an-ai/codes | **核心：3 码 unconfirmed 分歧立场** |
| allthings_starter.html | allthings.how starter guide | ❌ 被 CF 拦（8 词），仅 WebSearch 摘要 → 🔶 引用 |
| progameguides_beginner.html | PGG beginner guide | ❌ 被 CF 拦（8 词），仅 WebSearch 摘要 → 🔶 引用 |

## 每次引入新源后的核对

- 零件表数字：buildanai.org parts 页逐项 grep 进 `docs/关键词素材.md` §2 ✅
- codes 三码：4 源一致 + 1 源反对 → 双写 ✅
- 同名对照：buildanai.wiki vs-hack ↔ ggaid HACK 版 ↔ newgame.co.jp 中文攻略，三方一致 ✅
