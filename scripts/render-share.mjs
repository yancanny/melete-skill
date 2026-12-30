#!/usr/bin/env node
// Melete 分享 CLI（薄外壳）：校验、脱敏，调用 share-deck-renderer.mjs 或单张模板，
// 由本机已安装的 Chrome / Edge / Chromium 在无界面模式下导出 PNG / HTML，零联网。
//
// 默认：自我观察不进分享长图（与插件端一致，需显式传 --include-self）；--theme 默认 auto 跟随系统。

import { readFileSync, writeFileSync, mkdirSync, existsSync, mkdtempSync, renameSync, rmSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir, platform } from 'node:os';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkShare, readShareFile, shareText } from './check-share.mjs';
import { assertValidReview, shareCardText } from './review-contract.mjs';
import { aiAttributionText, buildCoverMeta, promoFooterHtml } from './free-review.mjs';
import {
  CIV_STYLES,
  DECK_LABELS,
  formatSkillDim,
  matchSkillMethods,
  pickCivilizationStyle,
  renderDeckHtml,
  shareLocale,
} from './share-deck-renderer.mjs';

export { CIV_STYLES, formatSkillDim, matchSkillMethods, pickCivilizationStyle, renderDeckHtml, shareLocale };

const here = dirname(fileURLToPath(import.meta.url));
const ROMAN = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ'];
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const emph = s => esc(s).replace(/\*\*([^*\n]+)\*\*/g, '<mark>$1</mark>');
const present = v => Array.isArray(v) ? v.length > 0 : typeof v === 'boolean' ? v : v !== undefined && v !== null && String(v).trim() !== '';

function renderShareCardText(card) {
  const text = shareCardText(card);
  if (!card.eventTitle) return emph(text);
  return esc(card.eventTitle) + emph(text.slice(card.eventTitle.length));
}

export function fill(tpl, data) {
  const labels = { ...(DECK_LABELS[data.lang] || DECK_LABELS.en), ...(data.labels || {}) };
  const cover = buildCoverMeta(data, data.lang || 'zh');
  const aiSource = data.ai && typeof data.aiSource === 'string' ? data.aiSource.trim() : '';
  const sourceNote = (data.lang || 'zh').startsWith('zh')
    ? '由你选用的 AI 生成的个人复盘，基于分享者选定的会话。' + (aiSource ? ' 名称仅标明对应记录的来源，所提及的厂商未审核或背书。' : '')
    : `${aiAttributionText(data.lang || 'en')}. Personal review of selected sessions.` + (aiSource ? ' Names identify the cited sources. No provider review or endorsement.' : '');
  const promoHtml = promoFooterHtml(data.lang || 'zh', cover.footerYear);
  data = { ...data, aiSource, sourceNote };
  let html = tpl.replace(/^<!doctype html>\s*<!--[\s\S]*?-->\s*/i, '<!doctype html>\n');
  html = html.replace(/<!--each:(\w+)-->([\s\S]*?)<!--\/each:\1-->/g, (_, key, body) =>
    (data[key] || []).map((item, i) =>
      body.replace(/\{\{\.n\}\}/g, ROMAN[i] || String(i + 1))
        .replace(/\{\{\.(\w+)\}\}/g, (_m, field) => {
          if (key !== 'mirrors') return esc(item[field]);
          if (field === 'lineClass') return item.eventTitle ? ' dual-title-body' : '';
          if (field === 'line') return item.eventTitle ? renderShareCardText(item) : emph(item.line);
          return field === 'title' ? emph(item.title) : esc(item[field]);
        })).join(''));
  html = html.replace(/<!--if:(\w+)-->([\s\S]*?)<!--\/if:\1-->/g, (_, key, body) => (present(data[key]) ? body : ''));
  html = html.replace(/\{\{label\.(\w+)\}\}/g, (_, k) => esc(labels[k] || ''));
  html = html.replace(/\{\{promoFooterHtml\}\}/g, () => promoHtml);
  html = html.replace(/\{\{(\w+)\}\}/g, (_, k) => esc(data[k]));
  return html;
}

function isDeckData(data) {
  return Boolean(data && (data.deck || data.memory || data.aiLetter || data.portraitTraits || data.freeReview || Array.isArray(data.usage) || Array.isArray(data.aiCards) || Array.isArray(data.ai_side?.mirrors) || Array.isArray(data.society) || Array.isArray(data.self) || Array.isArray(data.inner) || Array.isArray(data.matchedDims) || Array.isArray(data.methods) || data.advice || data.chapterQuestions));
}

function findBrowser(explicit) {
  if (explicit) return existsSync(explicit) ? explicit : null;
  const os = platform();
  const cands = os === 'darwin' ? [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  ] : os === 'win32' ? [
    `${process.env['PROGRAMFILES']}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env['PROGRAMFILES(X86)']}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env['LOCALAPPDATA']}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env['PROGRAMFILES(X86)']}\\Microsoft\\Edge\\Application\\msedge.exe`,
    `${process.env['PROGRAMFILES']}\\Microsoft\\Edge\\Application\\msedge.exe`,
  ] : [];
  for (const c of cands) if (c && existsSync(c)) return c;
  if (os !== 'win32') {
    for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']) {
      try { return execFileSync('which', [name], { encoding: 'utf8' }).trim() || null; } catch {}
    }
  }
  return null;
}

async function withCdp(browser, fn) {
  if (typeof WebSocket === 'undefined') throw new Error('需要 Node 22 以上（内置 WebSocket）');
  const profile = mkdtempSync(join(tmpdir(), 'melete-share-'));
  const proc = spawn(browser, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--disable-extensions', '--disable-background-networking', '--disable-sync',
    '--hide-scrollbars', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  try {
    const wsUrl = await new Promise((ok, fail) => {
      let buf = '';
      const t = setTimeout(() => fail(new Error('浏览器没有启动')), 15000);
      proc.stderr.on('data', d => {
        buf += d;
        const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
        if (m) { clearTimeout(t); ok(m[1]); }
      });
      const stop = () => { clearTimeout(t); fail(new Error('浏览器提前退出')); };
      proc.once('exit', stop);
      proc.once('error', stop);
    });
    const ws = new WebSocket(wsUrl);
    await new Promise((ok, fail) => {
      const timer = setTimeout(() => fail(new Error('连不上浏览器')), 5000);
      ws.onopen = () => { clearTimeout(timer); ok(); };
      ws.onerror = () => { clearTimeout(timer); fail(new Error('连不上浏览器')); };
    });
    let id = 0;
    const pending = new Map();
    const waiters = [];
    ws.onmessage = ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { ok, fail } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? fail(new Error(msg.error.message)) : ok(msg.result);
      } else if (msg.method) {
        for (const w of waiters) if (w.method === msg.method) w.ok(msg.params);
      }
    };
    const send = (method, params = {}, sessionId) => new Promise((ok, fail) => {
      const mid = ++id;
      const timer = setTimeout(() => { pending.delete(mid); fail(new Error('浏览器渲染超时')); }, 15000);
      pending.set(mid, { ok: v => { clearTimeout(timer); ok(v); }, fail: e => { clearTimeout(timer); fail(e); } });
      ws.send(JSON.stringify({ id: mid, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
    const once = method => new Promise(ok => {
      const timer = setTimeout(() => ok(false), 10000);
      waiters.push({ method, ok: () => { clearTimeout(timer); ok(true); } });
    });
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Page.enable', {}, sessionId);
    const out = await fn({ send, once, sessionId });
    try { await send('Browser.close'); } catch {}
    ws.close();
    return out;
  } finally {
    try { proc.kill(); } catch {}
    try { rmSync(profile, { recursive: true, force: true }); } catch {}
  }
}

async function screenshotSingle(browser, htmlFile, pngFile, width = 1080) {
  return withCdp(browser, async ({ send, once, sessionId }) => {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 1200, deviceScaleFactor: 2, mobile: false }, sessionId);
    const loaded = once('Page.loadEventFired');
    await send('Page.navigate', { url: pathToFileURL(htmlFile).href }, sessionId);
    if (!await loaded) throw new Error('分享页面载入超时');
    const { result } = await send('Runtime.evaluate', {
      expression: 'document.fonts.ready.then(() => Math.ceil(document.documentElement.scrollHeight))',
      awaitPromise: true, returnByValue: true,
    }, sessionId);
    const height = Math.max(600, Number(result.value) || 1600);
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: false }, sessionId);
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height, scale: 1 } }, sessionId);
    writeFileSync(pngFile, Buffer.from(shot.data, 'base64'));
  });
}

async function screenshotPages(browser, htmlFile, outDir, makePngName, width = 430) {
  return withCdp(browser, async ({ send, once, sessionId }) => {
    await send('Emulation.setDeviceMetricsOverride', { width: width + 40, height: 1200, deviceScaleFactor: 2.5, mobile: false }, sessionId);
    const loaded = once('Page.loadEventFired');
    await send('Page.navigate', { url: pathToFileURL(htmlFile).href }, sessionId);
    if (!await loaded) throw new Error('分享页面载入超时');
    const { result } = await send('Runtime.evaluate', {
      expression: 'document.fonts.ready.then(() => [...document.querySelectorAll(".mel-page")].map(el => { const r = el.getBoundingClientRect(); return { x: Math.round(r.left + window.scrollX), y: Math.round(r.top + window.scrollY), width: Math.round(r.width), height: Math.round(r.height) }; }))',
      awaitPromise: true, returnByValue: true,
    }, sessionId);
    const boxes = Array.isArray(result.value) ? result.value : [];
    const totalH = boxes.length ? Math.max(1200, Math.ceil(boxes[boxes.length - 1].y + boxes[boxes.length - 1].height + 40)) : 1200;
    await send('Emulation.setDeviceMetricsOverride', { width: width + 40, height: totalH, deviceScaleFactor: 2.5, mobile: false }, sessionId);
    const files = [];
    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: b.x, y: b.y, width: b.width, height: b.height, scale: 1 } }, sessionId);
      const outPath = join(outDir, makePngName(i + 1));
      writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
      files.push(outPath);
    }
    return files;
  });
}

async function main() {
  const args = process.argv.slice(2);
  const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
  const taken = new Set(['--out', '--name', '--browser', '--tool', '--period', '--style', '--theme', '--redactions'].map(opt).filter(Boolean));
  const input = args.find(a => !a.startsWith('--') && !taken.has(a));
  if (!input) {
    console.error('用法：node render-share.mjs review.json --out <目录> [--png] [--html] [--style greek|chinese|...] [--theme auto|light|dark] [--tool <名>] [--period <周期>] [--hide-projects] [--redactions <json>] [--include-self] [--no-free] [--hide-sources]');
    process.exit(2);
  }
  const wantPng = args.includes('--png');
  const wantHtml = args.includes('--html') || !wantPng;
  const chosenTheme = opt('--theme') || 'auto';
  const outDir = resolve(opt('--out') || '.');
  const explicitName = opt('--name');
  const data = JSON.parse(readShareFile(input));
  assertValidReview(data);
  const deck = isDeckData(data);
  // 与插件端一致：分享长图默认不包含域四「自我观察」，需显式传 --include-self。
  const includeSelf = args.includes('--include-self') && !args.includes('--no-self') && !args.includes('--public-only');
  const includeFree = !args.includes('--no-free');
  const includeCover = !args.includes('--no-cover');
  const showVerifiedSources = !args.includes('--hide-sources');

  const redactionPath = opt('--redactions');
  if (redactionPath) {
    const redactions = JSON.parse(readShareFile(redactionPath));
    if (!redactions || typeof redactions !== 'object' || Array.isArray(redactions) || Object.values(redactions).some(v => typeof v !== 'string')) {
      throw new Error('匿名化清单需要使用名称到替换文本的 JSON 对象');
    }
    const keys = Object.keys(redactions).filter(k => k.trim()).sort((a, b) => b.length - a.length);
    if (keys.length) {
      const re = new RegExp(keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gu');
      const applyRedactions = v => Array.isArray(v) ? v.map(applyRedactions)
        : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, val]) => [k, applyRedactions(val)]))
          : typeof v === 'string' ? v.replace(re, m => redactions[m]) : v;
      for (const key of Object.keys(data)) {
        if (!['lang', 'kind', 'style', 'matchedDims'].includes(key)) data[key] = applyRedactions(data[key]);
      }
    }
  }
  if (args.includes('--hide-projects')) {
    const names = [data.meta?.project, ...(data.meta?.projects || []), ...(data.meta?.stats?.shareStats?.projects || []), ...(data.meta?.shareStats?.projects || []), ...(data.projectNames || [])];
    const alternatives = [...new Set(names.filter(n => typeof n === 'string' && n.trim().length >= 2))]
      .sort((a, b) => b.length - a.length)
      .map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (alternatives.length) {
      const projects = new RegExp(alternatives.join('|'), 'gu');
      const mask = /^(zh|ja)/i.test(data.lang || data.meta?.lang || 'zh') ? '某项目' : 'a project';
      const hide = v => Array.isArray(v) ? v.map(hide)
        : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, val]) => [k, hide(val)]))
          : typeof v === 'string' ? v.replace(projects, mask) : v;
      for (const key of Object.keys(data)) {
        if (!['lang', 'kind', 'style', 'meta', 'projectNames', 'matchedDims'].includes(key)) data[key] = hide(data[key]);
      }
    }
  }

  data.lang ||= data.meta?.lang || 'zh';
  data.kind ||= 'year';
  if (data.signature === undefined) data.signature = true;

  const cleanTok = s => String(s || '').replace(/[^\p{L}\p{N}_.-]+/gu, '').replace(/\.+/g, '.').replace(/^[._-]+|[._-]+$/g, '').slice(0, 32);
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
  const locale = shareLocale(data.lang);
  const rangeStr = typeof data.range === 'string' && data.range ? data.range : (data.meta?.rangeLabel || '');
  const period = cleanTok(opt('--period') || (data.kind === 'year' ? ((rangeStr.match(/\d{4}/) || [String(now.getFullYear())])[0] + locale.yearSuffix) : (data.periodLabel || locale.allPeriod)));
  const tool = cleanTok(opt('--tool') || 'Skill');
  const base = explicitName || (deck ? [locale.filePrefix, period, tool, stamp].filter(Boolean).join('-') : 'melete-share');
  if (!/^[\p{L}\p{N}_-][\p{L}\p{N}_. -]{0,120}$/u.test(base)) throw new Error('无效导出文件名前缀');

  const finalStyle = pickCivilizationStyle(data.lang, opt('--style') || data.style);
  if (deck) console.log(`✓ 文明风格：${CIV_STYLES[finalStyle]?.name || finalStyle} (${finalStyle})`);
  const html = deck
    ? renderDeckHtml(data, { includeSelf, includeFree, includeCover, showVerifiedSources, style: finalStyle, theme: chosenTheme })
    : fill(readFileSync(join(here, '..', 'assets', 'share.html'), 'utf8'), data);

  const a = checkShare(deck ? '' : shareText(data, { includeSelf }), { data, includeSelf });
  const b = checkShare(html, { isHtml: true, includeSelf });
  const errors = [...new Set([...a.errors, ...b.errors])];
  const warns = [...new Set([...a.warns, ...b.warns])];
  for (const w of warns) console.log('WARN   ' + w);
  if (errors.length) {
    for (const e of errors) console.log('ERROR  ' + e);
    console.log('✗ 没有导出：请先改好 share.json 再运行。');
    process.exit(1);
  }

  mkdirSync(outDir, { recursive: true });
  const htmlOut = join(outDir, base + '.html');
  const tmpDir = mkdtempSync(join(outDir, '.melete-share-'));
  const tmpHtml = join(tmpDir, 'share.html');
  try {
    writeFileSync(tmpHtml, html, { mode: 0o600 });
    if (wantPng) {
      const browser = findBrowser(opt('--browser'));
      try {
        if (!browser) throw new Error('本机没找到 Chrome / Edge / Chromium');
        if (deck) {
          const files = await screenshotPages(browser, tmpHtml, outDir, i => `${base}-${String(i).padStart(2, '0')}.png`);
          for (const f of files) console.log(`✓ 长图：${f}`);
        } else {
          const pngOut = join(outDir, base + '.png');
          const tmpPng = join(tmpDir, 'share.png');
          await screenshotSingle(browser, tmpHtml, tmpPng);
          renameSync(tmpPng, pngOut);
          console.log(`✓ 长图：${pngOut}`);
        }
      } catch (e) {
        renameSync(tmpHtml, htmlOut);
        console.log(`NOBROWSER ${e.message}。已写出 HTML：${htmlOut}`);
        process.exitCode = 3;
        return;
      }
    }
    if (wantHtml) {
      renameSync(tmpHtml, htmlOut);
      console.log(`✓ HTML：${htmlOut}`);
    }
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

const isMain = () => {
  try {
    return !!process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
};
if (isMain()) main().catch(error => {
  console.error('ERROR  ' + (error instanceof SyntaxError ? '无法解析分享数据' : error.message));
  process.exitCode = 1;
});
