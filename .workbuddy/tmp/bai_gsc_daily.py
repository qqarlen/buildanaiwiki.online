"""BAI 每日收录监控一次性脚本：sitemaps + 首页 URL Inspection（复用 gsc_mcp 的 JWT/代理封装）"""
import json
import sys
import urllib.parse

sys.path.insert(0, r"C:\Users\arlen\.workbuddy\mcp-servers")

# 延迟导入技巧：gsc_mcp 顶层 import mcp（本机 python 没有），这里只复用其 JWT/transport 函数，
# 用空 module 顶住 mcp 相关导入失败
import types  # noqa: E402
for _mod in ("mcp", "mcp.server", "mcp.server.stdio", "mcp.types"):
    sys.modules.setdefault(_mod, types.ModuleType(_mod))
gsc_mcp = types.ModuleType("gsc_mcp")
_src = open(r"C:\Users\arlen\.workbuddy\mcp-servers\gsc_mcp.py", encoding="utf-8").read()
_src = _src.split("# ---------- helpers ----------")[0]  # 只取 auth & transport 段
# 去掉 mcp 包相关 import（本机 python 无 mcp，只复用 JWT/transport 函数）
_src = "\n".join(l for l in _src.splitlines() if not l.strip().startswith("from mcp"))
exec(compile(_src, "gsc_mcp_partial", "exec"), gsc_mcp.__dict__)

SITE = "sc-domain:buildanaiwiki.online"
HOME = "https://www.buildanaiwiki.online/"

# 1) sitemap 状态
sitemaps = gsc_mcp.gsc_api(
    f"sites/{urllib.parse.quote(SITE, safe='')}/sitemaps", method="GET"
)
out = {"sitemaps": sitemaps}

# 2) 首页 URL Inspection（独立 API root）
try:
    inspection = gsc_mcp.gsc_api(
        "urlInspection/index:inspect",
        body={"inspectionUrl": HOME, "siteUrl": SITE, "languageCode": "en"},
        api_root="https://searchconsole.googleapis.com/v1/",
    )
    out["inspection"] = inspection
except Exception as e:
    out["inspection_error"] = repr(e)

print(json.dumps(out, ensure_ascii=False, indent=1))
