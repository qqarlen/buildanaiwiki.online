#!/usr/bin/env python3
"""Batch-upgrade Adsterra placements to Scheme A across game sites.
For each site: swap banner components to inline-snippet form (BAI fix),
add NativeInArticle + Smartlink components, wire config exports,
remove the old header NativeBanner mount, mount NativeInArticle on every
page that already mounts BannerContent. Keeps each site's own keys.
"""
import re, glob, os, sys

SITES = [
    "snipeforanimals.net",
    "throwfoodforanimalswiki.com",
    "abizarrerunwiki.com",
    "surviveyourideas.net",
    "animezerowiki.net",
    "KaijuAlpha",
    "hussvalley.codes",
    "slayers-2",
]
TPL = r"C:/Users/arlen/.workbuddy/skills/game-hotword-site/adsterra-template/components"
ROOT = "E:/projects"

def read(p):
    return open(p, encoding="utf-8").read()

def write(p, s):
    open(p, "w", encoding="utf-8", newline="\n").write(s)

def native_key(site):
    m = re.search(r'ADSTERRA_NATIVE_BANNER = \{(.*?)\}', read(f"E:/projects/{site}/lib/adsterra.ts"), re.S)
    k = re.search(r'key: "([^"]+)"', m.group(1))
    u = re.search(r'scriptUrl: "([^"]+)"', m.group(1))
    return k.group(1), u.group(1)

for site in SITES:
    root = f"E:/projects/{site}"
    comp = f"{root}/components"
    lower = any(os.path.exists(f"{comp}/adsterra-banner-content.tsx") for _ in [0])
    suffix = "adsterra-banner-content.tsx" if os.path.exists(f"{comp}/adsterra-banner-content.tsx") else None
    camel = os.path.exists(f"{comp}/AdsterraBannerContent.tsx")
    naming = "lower" if (suffix and not camel) else "camel"
    bc_name = "adsterra-banner-content" if naming == "lower" else "AdsterraBannerContent"
    bm_name = "adsterra-banner-mobile" if naming == "lower" else "AdsterraBannerMobile"
    na_name = "adsterra-native-in-article" if naming == "lower" else "AdsterraNativeInArticle"
    sl_name = "adsterra-smartlink" if naming == "lower" else "AdsterraSmartlink"
    na_comp = "AdsterraNativeInArticle"
    sl_comp = "AdsterraSmartlink"

    # 1. copy fixed banner components (overwrite) + new components
    import shutil
    shutil.copy(f"{TPL}/AdsterraBannerContent.tsx", f"{comp}/{bc_name}.tsx")
    shutil.copy(f"{TPL}/AdsterraBannerMobile.tsx", f"{comp}/{bm_name}.tsx")
    shutil.copy(f"{TPL}/AdsterraNativeInArticle.tsx", f"{comp}/{na_name}.tsx")
    shutil.copy(f"{TPL}/AdsterraSmartlink.tsx", f"{comp}/{sl_name}.tsx")

    # 2. config: append NATIVE_INARTICLE (reusing the NATIVE_BANNER key) + SMARTLINK
    cfg_path = f"{root}/lib/adsterra.ts"
    cfg = read(cfg_path)
    nk, nu = native_key(site)
    if "ADSTERRA_NATIVE_INARTICLE" not in cfg:
        cfg += f'''
// Scheme A additions (2026-12-12, BAI-verified layout):
// In-article native — the old header NativeBanner unit moved in-article (better position, same key).
export const ADSTERRA_NATIVE_INARTICLE = {{
  key: "{nk}",
  scriptUrl: "{nu}",
}};

// Smartlink — URL accents on related-text links. Empty = renders as plain span.
export const ADSTERRA_SMARTLINK = {{
  url: "",
}};
'''
        write(cfg_path, cfg)

    # 3. layout: remove old NativeBanner import + mount
    lay_path = f"{root}/app/layout.tsx"
    lay = read(lay_path)
    lay = re.sub(r'import \{ AdsterraNativeBanner \} from "@/components/(AdsterraNativeBanner|adsterra-native-banner)";\n', "", lay)
    lay = re.sub(r'\s*\{ADSTERRA_ENABLED && <AdsterraNativeBanner />\}', "", lay)
    write(lay_path, lay)

    # 4. pages: mount NativeInArticle after every BannerContent mount
    n_pages = 0
    for f in glob.glob(f"{root}/app/**/page.tsx", recursive=True):
        src = read(f)
        if bc_name not in src or na_comp in src:
            continue
        src = src.replace(
            f'import {{ AdsterraBannerContent }} from "@/components/{bc_name}";',
            f'import {{ AdsterraBannerContent }} from "@/components/{bc_name}";\nimport {{ {na_comp} }} from "@/components/{na_name}";',
            1,
        )
        src = re.sub(r'(<AdsterraBannerContent />)\n', rf'\1\n      <{na_comp} />\n', src)
        write(f, src)
        n_pages += 1

    print(f"{site}: naming={naming} native_key={nk[:8]}.. pages_mounted={n_pages}")

print("DONE")
