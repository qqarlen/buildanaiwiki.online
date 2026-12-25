// Deep dive: what did the banner container actually get, and does the invoke URL serve an ad?
const { chromium } = require('E:/projects/nanobananavideo/node_modules/playwright');

const BASE = 'https://www.buildanaiwiki.online';

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  });

  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const responses = [];
  page.on('response', (r) => {
    if (/bauval\.org/.test(r.url())) responses.push(`${r.status()} ${r.url().slice(0, 80)}`);
  });

  await page.goto(BASE + '/codes', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(12000);
  await page.waitForTimeout(3000); // give ads plenty of time

  const detail = await page.evaluate(() => {
    const top = document.querySelector('.my-6');
    const native = document.getElementById('container-6f73d876c639aba1ba3d6fa2f6c1ea4d');
    return {
      topInnerHTML: top ? top.innerHTML.slice(0, 500) : 'NO_CONTAINER',
      topChildTags: top ? Array.from(top.children).map(c => c.tagName + (c.id ? '#' + c.id : '')) : [],
      iframeCount: document.querySelectorAll('.my-6 iframe').length,
      anyIframes: Array.from(document.querySelectorAll('iframe')).map(f => ({ w: f.width, h: f.height, src: (f.src || '').slice(0, 60) })),
      nativeHTML: native ? native.innerHTML.slice(0, 300) : 'NO_NATIVE',
      nativeChildren: native ? native.childElementCount : -1,
      nativeParentHTML: native ? native.parentElement.parentElement.innerHTML.slice(0, 200) : '',
      socialScriptLoaded: !!document.querySelector('script[src*="bauval.org/14"]'),
    };
  });
  console.log('DETAIL:', JSON.stringify(detail, null, 1));
  console.log('BAUVAL_RESPONSES:', JSON.stringify(responses, null, 1));

  // Also probe: does the invoke URL itself return an executable script?
  const probe = await page.evaluate(async () => {
    try {
      const r = await fetch('https://bauval.org/22/896ba5124f2a0de49b44757f49234dfd', { credentials: 'omit' });
      const text = await r.text();
      return { status: r.status, len: text.length, head: text.slice(0, 200) };
    } catch (e) { return { err: String(e).slice(0, 100) }; }
  });
  console.log('INVOKE_PROBE:', JSON.stringify(probe, null, 1));

  await page.screenshot({ path: '_ads_desktop2.png', fullPage: false });
  await browser.close();
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
