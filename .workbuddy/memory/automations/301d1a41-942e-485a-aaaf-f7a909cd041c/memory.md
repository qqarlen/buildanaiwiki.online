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
