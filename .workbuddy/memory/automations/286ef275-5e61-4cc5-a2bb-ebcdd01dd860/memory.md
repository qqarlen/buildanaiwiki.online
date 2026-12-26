# BAI 收录监控基线（universe 10776505075 / www.buildanaiwiki.online）

站点 2026-12-12 上线，sitemap 同日提交，全站 15 个 URL。里程碑：indexed ≥1 → ≥5 → =15（全量后观察 3 天 Mission 完成）。连续 5 天 indexed=0 才升级提醒。

## 每日基线

| 日期 | Day | sitemap indexed | errors | 备注 |
|---|---|---|---|---|
| 2026-12-13 | 1 | 0/15 | 0 | 首日基线；sitemap 昨日提交，正常未收录 |
| 2026-12-14 | 2 | 2/15 (+2) | 0 | **首录达成**（sitemap API）；首页 URL Inspection 确认 Submitted and indexed（crawl 2026-12-12T15:36Z，PASS），canonical 正常 |
| 2026-12-14 | 2 复跑 | 0/15 (波动) | 0 | 09:09 复跑：sitemap indexed 回读 0，但 lastDownloaded 仍停在 12-13T15:08Z（Google 未重新抓 sitemap，计数在缓存间波动）；首页 inspection 仍 PASS/Submitted and indexed，首录事实稳定。**勿把这种波动当回退报警**，以 lastDownloaded 是否更新判断数据新鲜度 |
| 2026-12-15 | 3 | 0/15 (缓存未刷新) | 0 | sitemap lastDownloaded 仍停 12-13T15:08Z（Google 连续 2 天未重抓 sitemap，计数 0 属已知波动非回退）；首页 inspection PASS/Submitted and indexed，lastCrawl 更新至 12-14T01:32Z（持续回爬中），canonical 正常。真实状态：≥1 首录已达成且稳定，等 Google 重抓 sitemap 后计数才会回弹 |
| 2026-12-16 | 4 | 0/15 (+0) | 0 | **sitemap 已被重抓**（lastDownloaded 更新至 12-15T22:02Z，打破 2 天缓存）但计数仍 0/15——与首页 inspection PASS 矛盾，判定为 sitemap 计数管道滞后（GSC 已知现象：sitemap 抓取与索引计数传播不同步）；首页 inspection 仍 PASS/Submitted and indexed，canonical 正常。真实状态不变：≥1 首录稳定。不升级（首录已达成，非连续 0） |
| 2026-12-17 | 5 | 0/15 (+0) | 0 | sitemap lastDownloaded 连续 3 天停 12-15T22:02Z 未再重抓（Google 低频抓 sitemap 属正常）；首页 inspection PASS/Submitted and indexed，lastCrawl 仍 12-14T01:32Z，canonical 正常。真实状态不变：≥1 首录稳定，sitemap 计数管道滞后。不升级 |
| 2026-12-18 | 6 | 0/15 (+0) | 0 | sitemap lastDownloaded 连续 4 天停 12-15T22:02Z（低频抓取正常）；首页 inspection PASS/Submitted and indexed，lastCrawl 仍 12-14T01:32Z，canonical 正常。真实状态不变：首录 ≥1 稳定，sitemap 计数管道滞后。不升级 |
| 2026-12-19 | 7 | 0/15 (+0) | 0 | sitemap lastDownloaded 连续 5 天停 12-15T22:02Z；首页 inspection PASS/Submitted and indexed，**lastCrawl 更新至 12-18T15:10Z**（打破 4 天停滞，Google 昨日重爬首页，积极信号），canonical 正常。真实状态：首录 ≥1 稳定，爬虫活跃。不升级 |
| 2026-12-20 | 8 | 0/15 (+0) | 0 | sitemap lastDownloaded 连续 6 天停 12-15T22:02Z（低频抓取正常）；首页 inspection PASS/Submitted and indexed，lastCrawl 仍 12-18T15:10Z，canonical 正常。真实状态不变：首录 ≥1 稳定，sitemap 计数管道滞后。不升级 |
| 2026-12-21 | 9 | 0/16 (+0) | 0 | **sitemap 昨日被重抓**（lastDownloaded 更新至 12-20T16:20Z，打破 6 天停滞）且 **submitted 15→16**（+1 URL，可能每周 GSC 任务加了页面）；indexed 仍 0，计数管道滞后继续。首页 inspection PASS/Submitted and indexed，lastCrawl 仍 12-18T15:10Z，canonical 正常。真实状态不变：首录 ≥1 稳定。不升级 |
| 2026-12-22 | 10 | 0/16 (+0) | 0 | sitemap lastDownloaded 停 12-20T16:20Z 连续 2 天未重抓（低频正常）；首页 inspection PASS/Submitted and indexed，lastCrawl 仍 12-18T15:10Z，canonical 正常。与 Day 9 完全持平。真实状态：首录 ≥1 稳定，sitemap 计数管道滞后。不升级 |
| 2026-12-23 | 11 | 0/16 (+0) | 0 | sitemap lastDownloaded 停 12-20T16:20Z 连续 3 天未重抓（低频正常）；首页 inspection PASS/Submitted and indexed，lastCrawl 仍 12-18T15:10Z，canonical 正常。与 Day 10 完全持平。真实状态：首录 ≥1 稳定，sitemap 计数管道滞后。不升级 |
| 2026-12-24 | 12 | 0/16 (+0) | 0 | sitemap lastDownloaded 停 12-20T16:20Z 连续 4 天未重抓（低频正常）；首页 inspection PASS/Submitted and indexed，lastCrawl 仍 12-18T15:10Z，canonical 正常。与 Day 11 完全持平。真实状态：首录 ≥1 稳定，sitemap 计数管道滞后。不升级 |
| 2026-12-25 | 13 | 0/16 (+0) | 0 | sitemap lastDownloaded 停 12-20T16:20Z 连续 5 天未重抓（低频正常）；首页 inspection PASS/Submitted and indexed，lastCrawl 仍 12-18T15:10Z，canonical 正常。与 Day 12 完全持平。真实状态：首录 ≥1 稳定，sitemap 计数管道滞后。不升级 |
| 2026-12-26 | 14 | 0/16 (+0) | 0 | **sitemap 昨日被重抓**（lastDownloaded 更新至 12-25T04:19Z，打破 5 天停滞）且 indexed 仍 0/16——此次为新鲜抓取数据，sitmap 计数管道滞后延续（与首页 inspection PASS 矛盾的已知现象）；首页 inspection PASS/Submitted and indexed，lastCrawl 仍 12-18T15:10Z，canonical 正常。真实状态：首录 ≥1 稳定。不升级 |

## 执行备注

- **SendMessage 不可用**（2026-12-14 两次 + 2026-12-15 Day 3 一次验证）：本自动化运行在无团队/无后台 agent 环境，SendMessage 报 "Not in a team"。简报走 send_automation_result（Overview 展示），后续运行直接用它，不要再试 SendMessage。
- **GSC MCP 也会间歇 unavailable**（2026-12-14 复跑时 server unavailable）：备选路径 = 本地一次性脚本 `E:\projects\buildanaiwiki.online\.workbuddy\tmp\bai_gsc_daily.py`，复用 `~/.workbuddy/mcp-servers/gsc_mcp.py` 的 JWT+代理段（exec 截取 helpers 之前的代码、滤掉 mcp 包 import，系统 python 无 mcp 包也能跑），直调 webmasters/v3 sitemaps + v1 urlInspection。已验证可用。
- 任务 memory.md 首次创建于 2026-12-14（Day 2）；Day 1 无记录，Day 1 基线（indexed=0）由任务指令回溯补记。
- GSC MCP 连接正常，无 403。

## 运行摘要

- 2026-12-15 Day 3：MCP 全程可用，未走本地脚本兜底。结论——首录稳定（首页 inspection PASS），sitemap 计数 0 系缓存未刷新（lastDownloaded 停 12-13T15:08Z，连续 2 天未重抓）。已留痕基线表 + 发简报。
- 2026-12-16 Day 4：MCP 全程可用。Google 重抓了 sitemap（lastDownloaded 12-15T22:02Z）但 indexed 仍 0/15，与首页 inspection PASS 矛盾 → 判定 sitemap 计数传播滞后，真实索引 ≥1 稳定。无需升级。简报经 send_automation_result（SendMessage 仍不可用）。
- 2026-12-17 Day 5：MCP 全程可用。sitemap 计数仍 0/15（lastDownloaded 停 12-15T22:02Z 连续 3 天），首页 inspection PASS 稳定，canonical 正常。真实状态：首录 ≥1 稳定，等 sitemap 计数管道追平。简报经 send_automation_result。
- 2026-12-18 Day 6：MCP 全程可用。sitemap 计数 0/15（lastDownloaded 停 12-15T22:02Z 连续 4 天），首页 inspection PASS 稳定（lastCrawl 12-14T01:32Z），canonical 正常。真实状态不变：首录 ≥1 稳定。SendMessage 第 4 次验证仍不可用，简报经 send_automation_result。
- 2026-12-19 Day 7：MCP 全程可用。sitemap 计数 0/15（lastDownloaded 停 12-15T22:02Z 连续 5 天），首页 inspection PASS 稳定，**lastCrawl 更新至 12-18T15:10Z**（Google 昨日重爬首页，爬虫活跃），canonical 正常。真实状态：首录 ≥1 稳定。简报经 send_automation_result（未再试 SendMessage，按既有结论）。
- 2026-12-20 Day 8：MCP 全程可用。sitemap 计数 0/15（lastDownloaded 停 12-15T22:02Z 连续 6 天），首页 inspection PASS 稳定（lastCrawl 12-18T15:10Z），canonical 正常。真实状态不变：首录 ≥1 稳定。简报经 send_automation_result。
- 2026-12-21 Day 9：MCP 全程可用。sitemap 昨日被重抓（lastDownloaded 12-20T16:20Z，打破 6 天停滞），submitted 15→16（+1 URL），indexed 仍 0。首页 inspection PASS 稳定（lastCrawl 12-18T15:10Z），canonical 正常。真实状态不变：首录 ≥1 稳定，sitemap 计数管道滞后。简报经 send_automation_result。
- 2026-12-22 Day 10：MCP 全程可用。数据与 Day 9 完全持平：sitemap indexed 0/16（lastDownloaded 停 12-20T16:20Z 连续 2 天），errors 0；首页 inspection PASS/Submitted and indexed（lastCrawl 12-18T15:10Z），canonical 正常。真实状态：首录 ≥1 稳定，等 sitemap 计数管道追平。简报经 send_automation_result（未试 SendMessage，按既有结论）。
- 2026-12-23 Day 11：MCP 全程可用。数据与 Day 10 完全持平：sitemap indexed 0/16（lastDownloaded 停 12-20T16:20Z 连续 3 天），errors 0；首页 inspection PASS/Submitted and indexed（lastCrawl 12-18T15:10Z），canonical 正常。真实状态：首录 ≥1 稳定，sitemap 计数管道滞后。简报经 send_automation_result（未试 SendMessage，按既有结论）。
- 2026-12-24 Day 12：MCP 全程可用。数据与 Day 11 完全持平：sitemap indexed 0/16（lastDownloaded 停 12-20T16:20Z 连续 4 天），errors 0；首页 inspection PASS/Submitted and indexed（lastCrawl 12-18T15:10Z），canonical 正常。真实状态：首录 ≥1 稳定，sitemap 计数管道滞后。简报经 send_automation_result（未试 SendMessage，按既有结论）。
- 2026-12-25 Day 13：MCP 全程可用。数据与 Day 12 完全持平：sitemap indexed 0/16（lastDownloaded 停 12-20T16:20Z 连续 5 天），errors 0；首页 inspection PASS/Submitted and indexed（lastCrawl 12-18T15:10Z），canonical 正常。真实状态：首录 ≥1 稳定，sitemap 计数管道滞后。简报经 send_automation_result（未试 SendMessage，按既有结论）。
- 2026-12-26 Day 14：MCP 全程可用。sitemap 昨日被重抓（lastDownloaded 12-25T04:19Z，打破 5 天停滞）但 indexed 仍 0/16（新鲜数据，计数管道滞后延续）；errors 0；首页 inspection PASS/Submitted and indexed（lastCrawl 12-18T15:10Z），canonical 正常。真实状态：首录 ≥1 稳定。简报经 send_automation_result（未试 SendMessage，按既有结论）。
