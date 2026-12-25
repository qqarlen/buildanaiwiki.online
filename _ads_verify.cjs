// Production ad verification: check each placement's DOM on the live site.
const { chromium } = require('E:/projects/nanobananavideo/node_modules/playwright');

const BASE = 'https://www.buildanaiwiki.online';

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Users/arlen/AppData/Local/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe',
  });

  // Desktop pass: 728x90 + native + social bar + smartlink
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const adRequests = [];
  page.on('request', (r) => {
    if (/bauval\.org|adsterra|araplhn/.test(r.url())) adRequests.push(r.url().slice(0, 90));
  });
  await page.goto(BASE + '/codes', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(6000);

  const desktop = await page.evaluate(() => ({
    atOptions: typeof window.atOptions,
    atOptionsKey: window.atOptions?.key || null,
    topBannerIframe: !!document.querySelector('.my-6 iframe, .my-6 iframe[src]'),
    topBannerHtmlLen: (document.querySelector('.my-6')?.innerHTML || '').length,
    nativeContainer: !!document.getElementById('container-6f73d876c639aba1ba3d6fa2f6c1ea4d'),
    nativeChildCount: document.getElementById('container-6f73d876c639aba1ba3d6fa2f6c1ea4d')?.childElementCount || 0,
    smartlink: (() => { const a = document.querySelector('a[href*="araplhn"]'); return a ? a.textContent.trim() : null; })(),
    socialBarScript: !!document.querySelector('script[src*="bauval.org/14"]'),
  }));
  console.log('DESKTOP:', JSON.stringify(desktop, null, 1));
  console.log('AD_REQUESTS_DESKTOP:', JSON.stringify(adRequests, null, 1));
  await page.screenshot({ path: '_ads_desktop.png', fullPage: false });

  // Mobile pass: 320x50
  const adRequestsM = [];
  const p2 = await browser.newPage({ viewport: { width: 390, height: 844 } });
  p2.on('request', (r) => {
    if (/bauval\.org|adsterra|araplhn/.test(r.url())) adRequestsM.push(r.url().slice(0, 90));
  });
  await p2.goto(BASE + '/codes', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await p2.waitForTimeout(6000);
  const mobile = await p2.evaluate(() => ({
    atOptionsKey: window.atOptions?.key || null,
    mobileBannerVisible: !!document.querySelector('.md\\:hidden iframe'),
    mobileBannerHtmlLen: (document.querySelector('.md\\:hidden .flex.justify-center')?.innerHTML || '').length,
  }));
  console.log('MOBILE:', JSON.stringify(mobile, null, 1));
  console.log('AD_REQUESTS_MOBILE:', JSON.stringify(adRequestsM, null, 1));
  await p2.screenshot({ path: '_ads_mobile.png', fullPage: false });

  await browser.close();

  const pass =
    desktop.nativeContainer && desktop.nativeChildCount > 0 &&
    desktop.smartlink && desktop.socialBarScript &&
    adRequests.length > 0;
  console.log('RESULT:', pass ? 'PASS' : 'CHECK_MANUALLY');
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
