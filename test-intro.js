const puppeteer = require('puppeteer-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    headless: 'new',
    args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844 });
  const logs = [];
  page.on('console', m => logs.push(m.type() + ': ' + m.text()));
  page.on('pageerror', e => logs.push('PAGEERROR: ' + e.message));
  await page.goto('file:///C:/Users/DELL/Desktop/laiba-abdullah-doors/index.html');
  await sleep(800);
  const before = await page.evaluate(() => ({
    slides: document.querySelectorAll('.slide').length,
    slide1: document.querySelectorAll('.slide')[1].className,
    videoReady: document.getElementById('intro').readyState,
    videoDur: document.getElementById('intro').duration,
    nextHidden: document.getElementById('next').hidden
  }));
  console.log('BEFORE', JSON.stringify(before));
  await page.click('#open');
  await sleep(6000);
  const mid = await page.evaluate(() => {
    const s = document.querySelectorAll('.slide');
    return {
      t: document.getElementById('intro').currentTime,
      ended: document.getElementById('intro').ended,
      s0: s[0].className, s1: s[1].className,
      nextHidden: document.getElementById('next').hidden,
      musicHidden: document.getElementById('music').hidden,
      innerOpacity: getComputedStyle(s[1].querySelector('.inner > *')).opacity
    };
  });
  console.log('AT+6s', JSON.stringify(mid));
  await sleep(9000);
  const end = await page.evaluate(() => {
    const s = document.querySelectorAll('.slide');
    return { s0: s[0].className, s1: s[1].className, nextHidden: document.getElementById('next').hidden };
  });
  console.log('AT+15s', JSON.stringify(end));
  await page.screenshot({ path: 'shot.png' });
  console.log('LOGS', logs.join(' | '));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
