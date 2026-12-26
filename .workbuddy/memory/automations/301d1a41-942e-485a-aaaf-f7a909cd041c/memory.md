# BAI 每日情报核验 — 自动化执行记忆

基线判读口径：以本文件最新一条为官方 API 对比基准。首次执行（2026-12-12）本文件不存在，临时以项目根目录 `_bai_game.json`（同日 09:53 GMT+8 快照）为前序基线。

## 2026-12-12 13:15 GMT+8（首次执行）

- codes：指定 5 源全部只列旧三码（20KCCU / GARAGE / OVERCLOCK），无 expired。B 段 WebSearch 发现新码线索：MrGuider（Dec 11）与 Pro Game Guides（Dec 11）两独立源一致给出 DESERT（2x Cash 10min）、SANDSTORM（2x Training 10min）、40KCCU（2 GPU Crates），达到 ≥2 源门槛 → 已收录并部署。
- 裁决细节：newgamescout（Dec 10）的 "unconfirmed" 早于新波次且非 expired 列表，按消极证据≠失效处理；历史三码不降级。
- 官方 API：name = `[UPD] Build an AI`（未变）；updated = 2026-12-12T04:59:09.965Z（前序 01:53:19.208Z）；playing = 37,565（前序 37,819）；visits = 8,670,424（前序 8,601,914）；favorited = 54,469。判读：仅 updated 前移、名称标签未变 = 静默重发布，记录不建页。
- 观察清单：①官方 description 的 `NEW: buy land out in the desert, hire an architect...` 已在上线页覆盖（updates/properties），本次只做文案保鲜，不建新页；②BloxRadar 显示官方活动 `UPD + Out in the Desert` 至 2026-12-14 08:00 UTC，需盯活动结束后的下一波码；③12-11 更新后 CCU 峰值 56.6K（BloxRadar），里程碑码节奏验证；④PGG/MrGuider 比指定 5 源更新更快，后续把 PGG 加入首选核对清单。
- 部署：`node scripts/deploy-cf.mjs` 第一次被 SEO 审计拦截（codes description 172 字符），改到 147 后重跑成功；15 页字数审计 0 below floor，SEO 全过，CF Pages 上传成功，/, /codes, /sitemap.xml, /robots.txt 全部 200，IndexNow 15 URL HTTP 200；生产带 cache-buster 确认 6 码全部在线，canonical 仍为 www.buildanaiwiki.online。

### 本条基线（供下次 diff）
name=`[UPD] Build an AI` | updated=`2026-12-12T04:59:09.965Z` | playing=37565 | visits=8670424 | active codes=6

## 2026-12-13 08:55 GMT+8

- codes：5 指定源 + 3 补充源（PGG Dec 11 / MrGuider.org Dec 11 / bloxwaypoint Dec 11 / BloxRadar Dec 12 check）全部一致确认现役 6 码（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU），无新增无失效 → 短路，未改代码未部署。beebom 页面已更新（Dec 12 快照收编 DESERT/SANDSTORM/40KCCU）；newgamescout 仍标 unconfirmed（其核查早于新波次，按消极证据≠失效维持）。games.gg 也已收编 6 码（昨天还停在 3 码）——上一轮收录的 DESERT 波次现已获 5+ 源共识。
- 官方 API：name = `[UPD] Build an AI`（未变）；updated = 2026-12-12T18:57:30.009Z（前序 04:59:09.965Z）；playing = 49,850（前序 37,565，+33%）；visits = 11,300,068（前序 8,670,424，+30%）；favorited = 66,497（前序 54,469）。判读：仅 updated 前移 = 静默重发布；但 CCU/visits 大幅跳涨，游戏处于爆发爬坡段。BloxRadar 记录 Dec 11 description 变更（沙漠地产文案已收录）。
- 观察：①官方活动 "UPD + Out in the Desert" 至 2026-12-14 08:00 UTC（16:00 北京时间），结束后盯下一波码；②CCU 逼近 50K——里程碑码模式已验证（20KCCU→40KCCU），50KCCU/60KCCU 概率高，codes 日检是生命线；③CCU 峰值 43.7K（NGSC Dec 12）已被官方 API 实时值 49.85K 超越 = 创新高；④description 无新 NEW 章节，C 段未触发建页。

### 本条基线（供下次 diff）
name=`[UPD] Build an AI` | updated=`2026-12-12T18:57:30.009Z` | playing=49850 | visits=11300068 | favorited=66497 | active codes=6

### 2026-12-13 执行摘要（本轮含一次性子任务：全站群提示词改造）
- 用户在触发消息里追加指令：所有游戏站定时任务的「观察版/不自动建页」提示词统一改为自动建页。已完成：BAI/Slayers2(v2→v3)/APL/SYI/TFFA/ABR 六个任务经 automation_update 升级为「授权建页版」（≥2 独立源核实→当天建页，大内容建新页/小改动改既有页，保留 1200 词+零编造+时间预算纪律；APL 保留英雄页字段不全不建实体页特例）。KaijuAlpha/AnimeZero/HussValley/MagicLoot/RTA51 原本已有授权未动。game-hotword-site SKILL.md 附 C 已回写。
- 本轮 BAI 每日核验本身：codes 无变化（8 源一致 6 码）→ 短路未部署；CCU 49,850 创新高。SendMessage(main) 与 send_automation_result 在本环境不可用（非 team 会话），简报以最终回复文本形式输出，已如实记录。

## 2026-12-13 19:01 GMT+8

- codes：指定 5 源 + WebSearch 补充（robloxdatabase / gamewave.fr / freshcodes）确认现役 6 码（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU），无新增无失效 → 短路，未改代码未部署。beebom（Dec 12）与 games.gg（Dec 12）已收编 6 码共识稳定；dexerto（Dec 8 快照）/ robloxtools（checked Dec 9）/ newgamescout（Dec 10 unconfirmed）/ robloxdatabase / gamewave.fr（法语站旧 3 码 + 误标"大小写不敏感"）为滞后快照，非 expired 列表，按消极证据≠失效处理，不翻案。gamewave.fr 单源大小写争议：codes.json 维持"case-sensitive"定案（≥2 权威源 + 官方 Roblox 页面口径），单源法语站不翻案。
- 官方 API：name = `[UPD] Build an AI`（未变）；updated = `2026-12-13T05:35:53.695Z`（前序 `2026-12-12T18:57:30.009Z`，前移 ~10.7 小时）；playing = 66,832（前序 49,850，**+34%**，CCU 创新高）；visits = 12,435,798（前序 11,300,068，+10%）；favorited = 70,795（前序 66,497，+6.5%）。判读：仅 updated 前移、name 标签未变、description 仍只含 5 个旧章节 + 1 个 🏜️ NEW 沙漠地产章节（无新章节）= 静默重发布，C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新码、无新建筑/系统/区域信号；freshcodes 只列 Steal an Anime 码，无 BAI。
- 观察：①CCU 66.8K 已超 40K 里程碑码发放时点（40KCCU 为 Dec 11 发），50KCCU/60KCCU/70KCCU 下一波概率极高，codes 日检继续是生命线；②官方活动 "UPD + Out in the Desert" 至 2026-12-14 08:00 UTC（16:00 北京时间）已结束（本轮执行时 19:01 北京时间已超 12-14 08:00 UTC = 12-14 16:00 北京时间，实际 12-14 08:00 UTC = 12-14 16:00 北京时间，本轮 12-13 19:01 北京时间尚未到该时点），活动窗口还剩约 21 小时，结束后盯下一波码；③gamewave.fr 大小写争议记录留档，下次若再遇 ≥2 源翻案则启动重审；④description 无新 NEW 章节，C 段未触发建页。
- 部署：无代码改动，未跑 deploy-cf。SendMessage(main) 与 send_automation_result 在本环境不可用（非 team 会话，同 12-13 08:55 记录），简报以最终回复文本形式输出。

### 本条基线（供下次 diff）
name=`[UPD] Build an AI` | updated=`2026-12-13T05:35:53.695Z` | playing=66832 | visits=12435798 | favorited=70795 | active codes=6

## 2026-12-14 19:01 GMT+8

- codes：5 指定源 + 1 补充源（games.gg/zh-CN Dec 12）一致确认现役 6 码（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU），无新增无失效 → 短路，未改代码未部署。beebom（Dec 12）/ games.gg（Dec 12）/ newgamescout（Dec 14 已更新）均确认 6 码共识稳定；dexerto（Dec 8 快照）/ robloxtools（Dec 9 快照）为滞后旧快照，按消极证据≠失效维持；newgamescout（Dec 14 检查）把 6 码全标为 "may have expired" 且单源把 DESERT/SANDSTORM 时长改 15min（与 beebom/games.gg/robloxtools 的 10min 冲突）= 单源分歧不翻案，留人工周检。
- 官方 API：name = `[UPD] Build an AI`（未变）；updated = `2026-12-14T05:20:09.61Z`（前序 `2026-12-13T05:35:53.695Z`，前移 ~23.7 小时，静默重发布）；playing = 40,069（前序 66,832，**-40%**，沙漠活动 12-14 08:00 UTC 结束后 CCU 自然回落）；visits = 15,389,367（前序 12,435,798，+24%）；favorited = 82,461（前序 70,795，+16.5%）。description 仍只有 5 个旧章节 + 1 个 🏜️ NEW 沙漠地产章节，无新 NEW 章节 = C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新码、无新建筑/系统/区域信号；命中项全部为 Roblox 平台级 Build 工具（美国开放 / 30 万款游戏发布 / 90% 成本下降）与 QQ/VGT 旧文，均与 BAI 游戏本体无关，不触发建页。
- 观察：①沙漠活动已于 12-14 08:00 UTC（北京时间 16:00）结束，CCU 回落 -40% 符合活动收口预期；②codes 日检继续是生命线——活动收口 + CCU 回落 + 下一波码（50KCCU/60KCCU）可能在 CCU 重新爬升或新建筑章节时发放；③newgamescout（Dec 14）把 DESERT/SANDSTORM 时长改 15min 与 4 权威源的 10min 冲突，下次若再遇 ≥2 源翻案则启动重审；④description 无新 NEW 章节，C 段未触发建页。
- 部署：无代码改动，未跑 deploy-cf。SendMessage(main) 与 send_automation_result 在本环境不可用（非 team 会话，同 12-13 记录），简报以最终回复文本形式输出。

### 本条基线（供下次 diff）
name=`[UPD] Build an AI` | updated=`2026-12-14T05:20:09.61Z` | playing=40069 | visits=15389367 | favorited=82461 | active codes=6

## 2026-12-15 19:00 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 12 / dexerto Dec 8 / robloxtools Dec 9 / newgamescout Dec 14）+ WebSearch 补充（gamewave.fr / rallycodes / robloxdatabase / supercheats / levelgeeks）全部确认现役 6 码（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU）。**beebom（Dec 15 当日更新）新增 80KCCU = Marble statue of your own avatar (NEW)**，但 WebSearch 全部命中仍指回 beebom 自身，无第二独立源确认 → 按 ≥2 源门槛**不收录**，留人工周检。80KCCU 为 CCU 里程碑码模式兑现（CCU 实时 40.5K，visits 18M），与 20KCCU/40KCCU 同族，高概率为真码，下轮优先补第二源。
- 裁决细节：gamewave.fr 把 DESERT/SANDSTORM reward 对调（DESERT→Training、SANDSTORM→Cash），与 beebom/games.gg/robloxtools 的 10min Cash/Training 冲突 = 单源法语站误写，按历史定案不翻案。newgamescout（Dec 14）仍把 6 码全标 "may have expired" 且无 80KCCU，按消极证据≠失效处理。
- 官方 API：name = `Build an AI`（前序 `[UPD] Build an AI` 标签已消失，游戏进入稳定期）；updated = `2026-12-15T07:25:21.968Z`（前序 `2026-12-14T05:20:09.61Z`，前移 ~26 小时，静默重发布）；playing = 40,465（前序 40,069，+1%）；visits = 18,040,836（前序 15,389,367，**+17.2%**）；favoritedCount = 92,423（前序 82,461，**+12%**）。description 仍只有 5 个旧章节 + 1 个 🏜️ NEW 沙漠地产章节，无新 NEW 章节 = C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新码（除 80KCCU 单源）、无新建筑/系统/区域信号。
- 观察：①80KCCU 单源待补第二确认，下轮 codes 日检优先查 MrGuider/Pro Game Games 是否同步收录；②CCU 40.5K 持平 + visits 18M 持续增长 = 游戏从沙漠活动收口后进入稳定期，下一个里程碑码（100KCCU 或 200KCCU）可能在新建筑章节时发放；③name 标签 `[UPD]` 已消失，活动标签周期结束；④favoritedCount 92K 创新高（+12%），用户粘性持续上升。
- 部署：无代码改动（80KCCU 未达 ≥2 源门槛），未跑 deploy-cf。

### 本条基线（供下次 diff）
name=`Build an AI` | updated=`2026-12-15T07:25:21.968Z` | playing=40465 | visits=18040836 | favorited=92423 | active codes=6（80KCCU 单源待确认）

## 2026-12-16 19:01 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 12 / dexerto Dec 15 / robloxtools Dec 14 / newgamescout Dec 14）+ recon WebSearch 补充。**80KCCU 由单源升级为 ≥2 独立源达标**（recon 查到 dexerto Dec 15 + claimcodes Dec 15 + stealthygaming 一致，reward=Marble statue of your own avatar）→ **收录，active 6→7**。DESERt/SANDSTORM 10min vs newgamescout 15min 仍单源分歧，维持历史 10min 定案不翻案。
- 官方 API：name = `Build an AI`（标签维持消失，稳定期）；updated = `2026-12-16T10:28:51.448Z`（前序 `2026-12-15T07:25:21.968Z`，前移 ~27 小时，静默重发布）；playing = 44,045（前序 40,465，+8.9%）；visits = 20,814,059（前序 18,040,836，**+15.4%**）；favoritedCount = 102,291（前序 92,423，**+10.7%**）。description 仍只有 5 旧章节 + 1 🏜️ NEW 沙漠地产章节，无新 NEW 章节 = C 段不触发建页。
- B 段 WebSearch（7d）：80KCCU 二次确认达标（4 独立源）；"Out in the Desert" 12-11 已上线（非预告），内容=沙漠买地+建筑师+crew 自动建造+可驾驶载具+新未训练 AI 模型——已在 /updates + /properties 覆盖，本次只补 80KCCU 码，不建新页；平台级 Roblox Build 工具新闻（美国开放/30万款游戏/90%成本降）判定无关已剔除。
- 观察：①CCU 44K 回稳 + visits 20.8M + favorited 102K 创新高（+10.7%）= 稳定期用户粘性持续上升；②80KCCU 兑现第三 CCU 里程碑（20K→40K→80K），下一里程碑 100KCCU/200KCCU 概率高，codes 日检继续是生命线；③80KCCU 为里程碑首个非 crate 奖励（雕像），奖励体系开始多样化；④description 无新 NEW 章节，C 段未触发建页。
- 部署：有代码改动 → 跑 deploy-cf.mjs，首次被 /codes description 177 字符拦截，缩到 159 后重跑全绿（15 页 0 below floor，SEO 全过，CF Pages 直传成功，/ + /codes + /sitemap.xml + /robots.txt 全 200，IndexNow 15 URL HTTP 200）；git 清代理后 push 成功（78cf41a）。本次改动：data/codes.json + app/codes + app/page + app/updates + app/which-game 共 5 文件。

### 本条基线（供下次 diff）
name=`Build an AI` | updated=`2026-12-16T10:28:51.448Z` | playing=44045 | visits=20814059 | favorited=102291 | active codes=7

## 2026-12-17 19:00 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 12 / dexerto Dec 15 / robloxtools Dec 14 / newgamescout Dec 17）+ WebSearch 补充（robloxden / geschampionship / dor.gg / ofzenandcomputing）。**80KCCU 维持 active（4 独立源共识：beebom Dec 15 / dexerto Dec 15 / claimcodes Dec 15 / stealthygaming）**。无新增码，无降级。
  - 分歧记录：dexerto Dec 15 把 DESERT/SANDSTORM reward 写成 "15 mins"（beebom 10min，games.gg 10min，robloxtools 未列时长）= 单源 drift，不翻案；newgamescout Dec 17 把 7 码全标 "may have expired"（消极证据，4 源共识维持 active）；games.gg Dec 12 快照无 80KCCU（滞后，非 expired 列表）。
  - 裁决：codes.json lastChecked 12-16→12-17，80KCCU consensus 备注补 Dec 17 sweep 结果，无 active 追加，无 expired 追加 → 短路，未改代码未部署。
- 官方 API：name = `Build an AI`（`[UPD]` 标签维持消失，稳定期）；updated = `2026-12-17T09:47:12.735Z`（前序 `2026-12-16T10:28:51.448Z`，前移 ~23.3 小时，静默重发布）；playing = 43,030（前序 44,045，-2.3%）；visits = 23,531,812（前序 20,814,059，**+13.1%**）；favoritedCount = 111,575（前序 102,291，**+9.1%**）。description 仍只有 5 个旧章节 + 1 🏜️ NEW 沙漠地产章节，无新 NEW 章节 = C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新码、无新建筑/系统/区域信号。命中项：①geschampionship "Out in the Desert Update Guide"（12-11 活动预告，内容已在 /updates + /properties 覆盖）②Roblox Build 平台级新闻（美国开放 / 30 万款游戏 / 90% 成本下降，与 BAI 游戏本体无关）③dor.gg 繁体中文攻略（12-14 快照，无新信息）。均不触发建页。
- 观察：①CCU 43K 持平 + visits 23.5M + favorited 111.6K 持续爬升（+9.1%）= 稳定期用户粘性继续上升；②80KCCU 为第三 CCU 里程碑（20K→40K→80K），下一里程碑 100KCCU/200KCCU 概率高，codes 日检继续是生命线；③dexerto 15min 单源 drift 记录留档，下次若再遇 ≥2 源翻案则启动重审；④description 无新 NEW 章节，C 段未触发建页。
- 部署：无代码改动（lastChecked 字段更新不触发部署），未跑 deploy-cf。

### 本条基线（供下次 diff）
name=`Build an AI` | updated=`2026-12-17T09:47:12.735Z` | playing=43030 | visits=23531812 | favorited=111575 | active codes=7

## 2026-12-18 19:00 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 12 / dexerto Dec 15 / robloxtools 被 Cloudflare 拦截 / newgamescout Dec 17）+ WebSearch 补充（pockettactics / eurogamer / robloxtools 攻略页 / games.gg-zh / geschampionship）。**7 码共识维持（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU/80KCCU），无新增码，无降级** → 仅更新 lastChecked 12-17→12-18 与 80KCCU consensus 备注，无代码改动，未跑 deploy-cf。
- 裁决细节：①pockettactics + eurogamer Dec 15 与 beebom/dexerto 一致确认 7 码（DESERT/SANDSTORM 15min 措辞为 dexerto/pockettactics/eurogamer 共同 drift，与 beebom/games.gg 的 10min 冲突，按历史定案维持 10min 不翻案）；②robloxtools 主码页被 Cloudflare 拦截（重试 1 次仍失败），但其攻略页（Dec 14 快照）列 6 码，80KCCU 前于快照；③newgamescout Dec 17 把 7 码全标 "may have expired"（消极证据，不翻案）；④CCU 实时 53,236（较 12-17 基线 43,030 +23.9%），6 天峰值 75.8K（NGSC 统计）= 距 100K 里程碑很近，下一波码（100KCCU/200KCCU）概率高，codes 日检继续是生命线。
- 官方 API：name = `Build an AI`（标签维持消失，稳定期）；updated = `2026-12-18T03:34:08.965Z`（前序 `2026-12-17T09:47:12.735Z`，前移 ~17.9 小时，静默重发布）；playing = 53,236（前序 43,030，**+23.9%**，CCU 重新爬坡）；visits = 26,532,467（前序 23,531,812，**+12.8%**）；favoritedCount = 122,162（前序 111,575，**+9.5%**）。description 仍只有 5 个旧章节 + 1 个 🏜️ NEW 沙漠地产章节，无新 NEW 章节 = C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新建筑/系统/区域信号。命中项：geschampionship 沙漠活动（12-11 已上线，内容已在 /updates + /properties 覆盖）、dor.gg 繁体攻略（12-14 快照，无新信息）、robloxtools 攻略页（Dec 14 快照，6 码 + game pass 价格列表，无新码）。均不触发建页。
- 观察：①CCU 53K 重新爬坡 + 峰值 75.8K = 距 100K CCU 里程碑很近，下一波码（100KCCU/200KCCU）概率极高；②favorited 122K 持续创新高（+9.5%）；③robloxtools 主码页 Cloudflare 拦截，下次若仍拦截则从指定源清单移除换下家；④description 无新 NEW 章节，C 段未触发建页。
- 部署：无代码改动（仅 data/codes.json 的 lastChecked + consensus 备注更新，不触发页面渲染变化），未跑 deploy-cf。

### 本条基线（供下次 diff）
name=`Build an AI` | updated=`2026-12-18T03:34:08.965Z` | playing=53236 | visits=26532467 | favorited=122162 | active codes=7

## 2026-12-19 19:00 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 12 / dexerto Dec 15 / robloxtools Dec 14 / newgamescout Dec 17）全部确认现役 7 码（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU/80KCCU），无新增无降级。beebom 与 dexerto 均把 80KCCU 列为 active（4 源共识），games.gg 与 robloxtools 快照滞后未收编；newgamescout 仍标 7 码 "may have expired"（消极证据≠失效）→ 仅更新 lastChecked 12-18→12-19，不改代码不部署。
- 官方 API：name = `Build an AI`（`[UPD]` 标签维持消失，稳定期）；updated = `2026-12-19T07:24:17.117Z`（前序 `2026-12-18T03:34:08.965Z`，前移 ~27.8 小时，静默重发布）；playing = **81,716**（前序 53,236，**+53.5%**，CCU 创新高，逼近 100K 里程碑）；visits = 30,570,511（前序 26,532,467，**+15.2%**）；favoritedCount = 135,168（前序 122,162，**+10.6%**）。description 仍只有 5 个旧章节 + 1 个 🏜️ NEW 沙漠地产章节，**无新 NEW 章节**（Rocket 尚未进官方 description）。
- B 段 WebSearch（7d 窗口）：**重大发现 — Rocket Program 活动**（12-19 17:00 UTC = 北京时间 12-20 01:00 开始，至 12-21 08:00 UTC）。obbydesk + geschampionship + 官方 Roblox listing 三源一致：6 个新系统（launch range / Rhea 工程师团队 / supplier / 6 段火箭 / 试车 / Contracts 回归）。后续预告：12-26 17:00 UTC 还有一个 ??? 活动。CCU 实时 81.7K = 活动预热效应。
- C 段触发：发现即建页。已建 `app/rocket-program/page.tsx`（1485 词全绿，6 个 FAQ，FAQPage JSON-LD，canonical /rocket-program，title 51 字符，description 158 字符）；sitemap.ts 加路由 priority 0.9 daily；lib/site.ts currentUpdate 改为 "The Rocket Program"，Progression 组加 /rocket-program 导航；/updates 加 12-19 章节 + 改 description（172→134）；/properties FAQ 加 Rocket 链接。deploy-cf.mjs 全绿（16 页 0 below floor，SEO 全过，CF Pages 直传成功，/ + /codes + /sitemap.xml + /robots.txt 全 200，IndexNow 16 URL HTTP 200）；git 清代理后 push 成功（370a70d）。
- 部署：有代码改动 → 跑 deploy-cf.mjs，首次被 /updates description 172 字符拦截，缩到 134 后重跑全绿。
- 观察：①CCU 81.7K 创新高（前序 75.8K 6 天峰值），距 100K 里程碑很近，下一波码（100KCCU/200KCCU）概率极高；②Rocket Program 12-19 17:00 UTC 开始（北京时间 12-20 01:00），活动 39 小时，盯活动结束后的官方 description 是否更新 Rocket 章节；③favorited 135K 持续创新高（+10.6%）；④12-26 ??? 活动待观察。

### 本条基线（供下次 diff）
name=`Build an AI` | updated=`2026-12-20T07:35:30.662Z` | playing=85870 | visits=35414319 | favorited=150260 | active codes=7 | Rocket Program live (Dec 19 17:00 UTC → Dec 21 08:00 UTC)

## 2026-12-23 19:00 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 22 / dexerto Dec 15 / robloxtools Dec 14 / newgamescout Dec 17）+ WebSearch 补充（pockettactics / ofzenandcomputing / stealthygaming / funsoft.app / games.gg-zh-CN Dec 22）确认现役 7 码共识（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU/80KCCU），无新增码，无降级 → 仅更新 lastChecked 12-22→12-23，不改代码不部署。beebom 与 dexerto 双源确认 80KCCU active（4 源共识）；games.gg Dec 22 与 robloxtools Dec 14 快照滞后未收编 80KCCU（非 expired 列表）；newgamescout Dec 17 把 7 码全标 "may have expired"（消极证据，不翻案）；dexerto Dec 15 把 DESERT/SANDSTORM 写成 15min，与 beebom/games.gg 的 10min 冲突，按历史定案维持 10min 不翻案。
- 官方 API：name = `Build an AI`（`[UPD]` 标签维持消失，稳定期）；updated = `2026-12-23T09:44:33.035Z`（前序 `2026-12-22T07:46:07.903Z`，前移 ~26 小时，静默重发布）；playing = 49,009（前序 53,425，-8.3%）；visits = 46,397,623（前序 43,163,385，**+7.5%**）；favoritedCount = 178,076（前序 170,921，**+4.2%**，持续创新高）。description 仍只有 5 旧章节 + 1 🏜️ NEW 沙漠地产章节，无新 NEW 章节 = C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新码、无新建筑/系统/区域信号。命中项：①pockettactics（Dec 15 快照，7 码共识，无新码）②ofzenandcomputing（Dec 15 快照，7 码，无新码）③stealthygaming（Dec 16，7 码，无新码）④funsoft.app（Dec 22，7 码，无新码）⑤games.gg-zh（Dec 22，7 码，无新码）。均不触发建页。
- 观察：①CCU 49K 稳定期（较 Rocket Program 结束前 85.9K 回落 -42.9%），favorited 178K 持续创新高（+4.2%），用户粘性继续上升；②codes 日检继续是生命线，下一波码（100KCCU/200KCCU）概率高，12-26 17:00 UTC 活动（上次记录）待观察；③description 无新 NEW 章节，C 段不触发建页；④SendMessage(main) 与 send_automation_result 在本环境不可用（非 team 会话，同 12-13 起记录），简报以最终回复文本形式输出。
- 部署：无代码改动（仅 lastChecked 字段更新），未跑 deploy-cf。git 清代理后 push 成功（credential.username=qqarlen）。

### 本条基线（供下次 diff）
name=`Build an AI` | updated=`2026-12-23T09:44:33.035Z` | playing=49009 | visits=46397623 | favorited=178076 | active codes=7

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 12 / dexerto Dec 15 / robloxtools Dec 14 / newgamescout Dec 17）+ WebSearch 补充（zh.vgtimes Dec 16 快照）确认现役 7 码共识（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU/80KCCU），无新增无降级 → 仅更新 lastChecked 12-21→12-22，未改页面代码未部署。beebom 与 dexerto 双源确认 80KCCU active（4 源共识）；games.gg Dec 12 与 robloxtools Dec 14 快照滞后未收编 80KCCU（非 expired 列表）；newgamescout Dec 17 把 7 码全标 "may have expired"（消极证据，不翻案）；dexerto Dec 15 把 DESERT/SANDSTORM 写成 15min，与 beebom/games.gg 的 10min 冲突，按历史定案维持 10min 不翻案。
- 官方 API：name = `Build an AI`（`[UPD]` 标签维持消失，稳定期）；updated = `2026-12-22T07:46:07.903Z`（前序 `2026-12-21T09:48:10.134Z`，前移 ~21.9 小时，静默重发布）；playing = 53,425（前序 58,640，-8.9%，Rocket Program 12-21 08:00 UTC 结束后回落持续）；visits = 43,163,385（前序 39,494,556，**+9.3%**）；favoritedCount = 170,921（前序 162,111，**+5.4%**，持续创新高）。description 仍只有 5 旧章节 + 1 🏜️ NEW 沙漠地产章节，无新 NEW 章节（Rocket Program 未进 description）= C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新码、无新建筑/系统/区域信号。命中项：①zh.vgtimes Dec 16 快照（旧 3 码 + 10-15min 模糊措辞，无新码）②Roblox 平台级 AI 工具新闻（Customuse/Flowstate 收购、Build 美国开放、片头广告、AI 做游戏）与 BAI 游戏本体无关③百度百科 "Build" 词条（Roblox Build 工具，非 BAI 游戏）。均不触发建页。
- 观察：①CCU 53.4K 持平（较 Rocket Program 结束前 85.9K 回落 -37.8%，活动收口后稳定期），下一波码（100KCCU/200KCCU）概率高，codes 日检继续是生命线；②favorited 171K 持续创新高（+5.4%），用户粘性继续上升；③description 无新 NEW 章节，C 段未触发建页；④12-26 ??? 活动（上次记录）是否已上线需盯。
- 部署：无代码改动（仅 lastChecked 字段更新，不触发页面渲染变化），未跑 deploy-cf。git 清代理后 push 成功（511d471，credential.username=qqarlen）。
- SendMessage(main) 与 send_automation_result 在本环境不可用（非 team 会话，同 12-13 起记录），简报以最终回复文本形式输出。

### 本条基线（供下次 diff）
name=`Build an AI` | updated=`2026-12-22T07:46:07.903Z` | playing=53425 | visits=43163385 | favorited=170921 | active codes=7

## 2026-12-21 19:00 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 12 / dexerto Dec 15 / robloxtools Dec 14 / newgamescout Dec 17）+ WebSearch 补充（vgtimes Dec 16 / zh.vgtimes）确认现役 7 码共识（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU/80KCCU），无新增无降级 → 仅更新 lastChecked 12-20→12-21，未改代码未部署。beebom 与 dexerto 双源确认 80KCCU active；games.gg Dec 12 与 robloxtools Dec 14 快照滞后未收编 80KCCU；newgamescout Dec 17 把 7 码全标 "may have expired"（消极证据，不翻案）。
- 官方 API：name = `Build an AI`（`[UPD]` 标签维持消失，稳定期）；updated = `2026-12-21T09:48:10.134Z`（前序 `2026-12-20T07:35:30.662Z`，前移 ~26.2 小时，静默重发布）；playing = **58,640**（前序 85,870，**-31.7%**，CCU 回落，Rocket Program 12-21 08:00 UTC 结束）；visits = **39,494,556**（前序 35,414,319，**+11.5%**）；favoritedCount = **162,111**（前序 150,260，**+7.9%**）。description 仍只有 5 个旧章节 + 1 🏜️ NEW 沙漠地产章节，无新 NEW 章节 = C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新码、无新建筑/系统/区域信号；命中项全部为 Roblox 平台级 Build 工具新闻或旧攻略快照（vgtimes Dec 16 / 腾讯新闻 Dec 16），均不触发建页。
- 观察：①CCU 58.6K 回落 -31.7% = Rocket Program 12-21 08:00 UTC 结束后自然收口；②Rocket Program 活动已结束，盯 12-26 ??? 活动是否更新官方 description；③favorited 162K 创新高（+7.9%），用户粘性持续上升；④description 无新 NEW 章节，C 段未触发建页。
- 部署：无代码改动（仅 lastChecked 字段更新），未跑 deploy-cf。

## 2026-12-20 19:00 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 12 / dexerto Dec 15 / robloxtools Dec 14 / newgamescout Dec 17）+ WebSearch 补充（bloxcodehub Dec 16 / vgtimes Dec 16 / pockettactics Dec 15）确认现役 7 码共识（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU/80KCCU），无新增无降级 → 仅更新 lastChecked 12-19→12-20，未改代码未部署。dexerto Dec 15 把 DESERT/SANDSTORM 写成 15min，与 beebom/games.gg/robloxtools 的 10min 冲突，按历史定案维持 10min 不翻案；newgamescout Dec 17 把 7 码全标 "may have expired"（消极证据），不翻案；games.gg Dec 12 快照无 80KCCU（滞后，非 expired 列表）。
- 官方 API：name = `Build an AI`（`[UPD]` 标签维持消失，稳定期）；updated = `2026-12-20T07:35:30.662Z`（前序 `2026-12-19T07:24:17.117Z`，前移 ~24.2 小时，静默重发布）；playing = **85,870**（前序 81,716，+5.1%，CCU 继续爬升）；visits = 35,414,319（前序 30,570,511，**+15.8%**）；favoritedCount = 150,260（前序 135,168，**+11.2%**）。description 仍只有 5 个旧章节 + 1 🏜️ NEW 沙漠地产章节，无新 NEW 章节 = C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新码、无新建筑/系统/区域信号；命中项全部为 Roblox 平台级 Build 工具新闻或旧攻略快照（vgtimes Dec 16 / bloxcodehub Dec 16 / pockettactics Dec 15 / thespike.gg Dec 16），均不触发建页。
- 观察：①CCU 85.9K 创新高（前序 81.7K），距 100K 里程碑更近，下一波码（100KCCU/200KCCU）概率极高；②Rocket Program 活动 12-19 17:00 UTC 开始（北京时间 12-20 01:00），活动 39 小时，12-21 08:00 UTC 结束；③12-26 ??? 活动待观察；④description 无新 NEW 章节，C 段未触发建页。
- 部署：无代码改动（仅 lastChecked 字段更新），未跑 deploy-cf。git push 前已清代理。

## 2026-12-24 19:00 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 22 / dexerto Dec 15 / robloxtools Dec 14 / newgamescout Dec 17）+ WebSearch 补充（games.gg/zh Dec 22 / funsoft.app Dec 22 / gachapocket Dec 18 / getrobloxcodes Dec 22）确认现役 7 码共识（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU/80KCCU），无新增码，无降级 → 仅更新 lastChecked 12-23→12-24，不改代码不部署。beebom/games.gg/dexerto 三源双确认 7 码 active；robloxtools Dec 14 快照（80KCCU 前于快照，滞后）；newgamescout Dec 17 把 7 码全标 "may have expired"（消极证据，不翻案）；dexerto Dec 15 把 DESERT/SANDSTORM 写成 15min，与 beebom/games.gg 的 10min 冲突，按历史定案维持 10min 不翻案。
- 官方 API：name = `Build an AI`（`[UPD]` 标签维持消失，稳定期）；updated = `2026-12-24T10:04:41.55Z`（前序 `2026-12-23T09:44:33.035Z`，前移 ~24.3 小时，静默重发布）；playing = 43,693（前序 49,009，-10.8%）；visits = 49,231,800（前序 46,397,623，+6.1%）；favoritedCount = 184,560（前序 178,076，+3.6%，持续创新高）。description 仍只有 5 旧章节 + 1 🏜️ NEW 沙漠地产章节，无新 NEW 章节 = C 段不触发建页。
- B 段 WebSearch（7d 窗口）：无新码、无新建筑/系统/区域信号。命中项：①Roblox 平台级新闻（Customuse/Flowstate 收购、Build 工具美国开放）与 BAI 游戏本体无关 ②roblox-game-finder Dec 24 快照（CCU 33.3K / 峰值 60.5K / favorites 183.6K）无新信息 ③thestar.com.my Dec 24 Build 工具新闻，与 BAI 无关。均不触发建页。
- 观察：①CCU 43.7K 持平稳定期（较 12-19 Rocket 峰值 85.9K 回落 -49%），favorited 184.6K 持续创新高（+3.6%）；②12-26 17:00 UTC ??? 活动（上轮记录）距今 2 天，盯是否已上线或预告；③codes 日检继续是生命线，下一波码（100KCCU/200KCCU）概率高；④description 无新 NEW 章节，C 段未触发建页。
- 部署：无代码改动（仅 lastChecked 字段更新），未跑 deploy-cf。

### 本条基线（供下次 diff）
name=`Build an AI` | updated=`2026-12-24T10:04:41.55Z` | playing=43693 | visits=49231800 | favorited=184560 | active codes=7

## 2026-12-25 19:00 GMT+8

- codes：指定 5 源（beebom Dec 15 / games.gg Dec 22 / dexerto Dec 15 / robloxtools Dec 14 / newgamescout Dec 17）+ WebSearch 补充（tryhardguides Dec 24 / stealthygaming Dec 24 / games.gg-zh Dec 22 / bloxcodehub Dec 22 / getrobloxcodes Dec 24）确认现役 7 码共识（20KCCU/GARAGE/OVERCLOCK/DESERT/SANDSTORM/40KCCU/80KCCU），无新增码，无降级 → 仅更新 lastChecked 12-24→12-25，codes.json 不触发渲染变化。beebom/games.gg/dexerto 三源双确认 7 码 active；robloxtools Dec 14 快照（80KCCU 前于快照，滞后）；newgamescout Dec 17 把 7 码全标 "may have expired"（消极证据，不翻案）；getrobloxcodes Dec 24 只列旧 3 码（滞后快照，非 expired 列表）；dexerto Dec 15 + games.gg Dec 22 + bloxcodehub Dec 22 + tryhardguides Dec 24 共同把 DESERT/SANDSTORM 写成 15min，与 beebom/robloxtools 的 10min 冲突，按历史定案维持 10min 不翻案。
- 官方 API：name = `Build an AI`（标签维持消失，稳定期）；updated = `2026-12-25T05:49:12.863Z`（前序 `2026-12-24T10:04:41.55Z`，前移 ~19.7 小时，静默重发布）；playing = 37,207（前序 43,693，-14.8%）；visits = 51,675,014（前序 49,231,800，+4.9%）；favoritedCount = 189,332（前序 184,560，+2.6%，持续创新高）。description 仍只有 5 旧章节 + 1 🏜️ NEW 沙漠地产章节，无新 NEW 章节。
- B 段 WebSearch（7d 窗口）：**重大发现 — Santa's Workshop 活动**（UPD + Santa's Workshop，12-24 21:33 UTC 开始 = 北京时间 12-25 05:33，至 1-7 结束）。shivam-das.online（12-24 更新）与官方 Roblox 活动 listing 交叉确认：北极数据中心 + 4 个礼物车间 + 驯鹿员工 + 读丢失信件 + 摇铃 4 个铃铛拿独占奖励 + 街上遇圣诞老人领编号独占部件。C 段触发建页。
- C 段触发：已建 `app/santas-workshop/page.tsx`（正文 ~1389 词全绿，6 个 FAQ，FAQPage JSON-LD，canonical /santas-workshop，title 52 字符，description 143 字符）；sitemap.ts 加路由 priority 0.9 daily；lib/site.ts currentUpdate 改为 "Santa's Workshop"，Progression 组加 /santas-workshop 导航；/updates 加 12-24 章节 + 改首条 FAQ description（138→134）。deploy-cf.mjs 首次被 /santas-workshop description 178 字符拦截，缩到 143 后重跑全绿（17 页 0 below floor，SEO 全过，CF Pages 直传成功，/ + /codes + /sitemap.xml + /robots.txt 全 200，IndexNow 17 URL HTTP 200）；git 清代理后 push 成功（028d7f6）。
- 部署：有代码改动 → 跑 deploy-cf.mjs 全绿；git push 成功（028d7f6，credential.username=qqarlen）。
- 观察：①CCU 37.2K 回落 -14.8%（Santa's Workshop 12-25 05:33 北京时间上线前夜），活动窗口 2 周（12-24 → 1-7），盯活动结束后官方 description 是否收编；②favorited 189.3K 持续创新高（+2.6%）；③Santa's Workshop 是首个跨节假日窗口的活动（2 周 vs Rocket Program 39 小时），下一波码（XMAS/SCL/HOLIDAY）概率高；④description 无新 NEW 章节，Santa's Workshop 仍在活动 listing 阶段；⑤SendMessage(main) 与 send_automation_result 可用性待确认。
- SendMessage(main) 与 send_automation_result 在本环境不可用（非 team 会话，同 12-13 起记录），简报以最终回复文本形式输出。

### 本条基线（供下次 diff）
name=`Build an AI` | updated=`2026-12-25T05:49:12.863Z` | playing=37207 | visits=51675014 | favorited=189332 | active codes=7 | Santa's Workshop live (Dec 24 21:33 UTC → Jan 7 19:00 UTC)
