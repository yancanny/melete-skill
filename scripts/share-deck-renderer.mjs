// Melete 多页分享长图渲染器（单一来源：melete/scripts/share-deck-renderer.mjs）。
// 与插件端 `430px` 竖屏设计同源：四边等宽 1px 细描边（零月牙边）、共用 KP_STATIC_CSS、
// 渐进同构（具备 memory / aiLetter / portraitTraits 时输出完整 9 张，缺失时紧凑跳过，不硬凑空页）。
// 自我观察默认不进长图（includeSelf = false，与插件端一致）；--theme 默认 auto 跟随系统。

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shareCardText } from './review-contract.mjs';
import { isSelfObservation } from './review-html-renderer.mjs';
import { KP_STATIC_CSS } from './kp-static-css.mjs';
import {
  aiAttributionText,
  buildCoverMeta,
  freeReviewLabels,
  paginateFreeReview,
  promoFooterHtml,
  renderPrismaCardStaticHtml,
  sanitizeCustomSvg,
} from './free-review.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const SHARE_LOCALES = JSON.parse(readFileSync(join(here, '..', 'references', 'share-locales.json'), 'utf8'));

export const shareLocale = lang => SHARE_LOCALES[String(lang || 'zh').slice(0, 2).toLowerCase()] || SHARE_LOCALES.en;

export const DECK_LABELS = {
  zh: { mark: 'Melete · 我的 AI 复盘', mirrors: '你的用法与观察', ai: 'AI 的表现', question: '收束问题', experiment: '试试这么做', signature: 'Melete · 我的 AI 复盘' },
  en: { mark: 'Melete · My AI Debrief', mirrors: 'How you use AI', ai: 'How AI performed', question: 'One question', experiment: 'Try this', signature: 'Melete · My AI Debrief' },
  ja: { mark: 'Melete · わたしの AI 感想戦', mirrors: 'あなたの使い方', ai: 'AI の振る舞い', question: 'ひとつの問い', experiment: '試してみること', signature: 'Melete · わたしの AI 感想戦' },
};

export const CIV_STYLES = {
  greek: { name: '古希腊', mark: 'Μ', nums: ['Αʹ', 'Βʹ', 'Γʹ', 'Δʹ', 'Εʹ', 'Ϛʹ', 'Ζʹ', 'Ηʹ', 'Θʹ'], light: { paper: '#f6f1e6', card: '#fffdfa', ac: '#2f5f8f', ac2: '#b0683e' }, dark: { paper: '#10141d', card: '#181e2b', ac: '#9dc0e6', ac2: '#e0a27c' } },
  chinese: { name: '中国古代', mark: '复盘', nums: ['卷壹', '卷贰', '卷叁', '卷肆', '卷伍', '卷陆', '卷柒', '卷捌', '卷玖'], light: { paper: '#f5ecdb', card: '#fffdf7', ac: '#b4392a', ac2: '#2d6f7e' }, dark: { paper: '#14110e', card: '#1e1915', ac: '#e8a294', ac2: '#93c7cf' } },
  babylonian: { name: '古巴比伦', mark: '✶', nums: ['▾', '▾▾', '▾▾▾', '▾▾▾▾', '▾▾▾▾▾', '✶', '✶▾', '✶▾▾', '✶▾▾▾'], light: { paper: '#f4ecda', card: '#fdf9f0', ac: '#2b4a94', ac2: '#b8862b' }, dark: { paper: '#0c0f1d', card: '#14192d', ac: '#a8bff0', ac2: '#e6c27a' } },
  indian: { name: '古印度', mark: '❁', nums: ['१', '२', '३', '४', '५', '६', '७', '८', '९'], light: { paper: '#f6ece1', card: '#fffaf4', ac: '#b0501a', ac2: '#2c7a63' }, dark: { paper: '#140d14', card: '#1f1520', ac: '#f3ad7e', ac2: '#86d1ba' } },
  egyptian: { name: '古埃及', mark: '☥', nums: ['❘', '❘❘', '❘❘❘', '❘❘❘❘', '❘❘❘❘❘', '☥', '☥❘', '☥❘❘', '☥❘❘❘'], light: { paper: '#f6eedb', card: '#fffbf1', ac: '#8a5d0e', ac2: '#1f7f79' }, dark: { paper: '#100d08', card: '#1b160e', ac: '#ecc56f', ac2: '#7bd3ca' } },
  roman: { name: '古罗马', mark: 'M', nums: ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ', 'Ⅸ'], light: { paper: '#f6efe9', card: '#fffbf7', ac: '#8b2135', ac2: '#8a6a2a' }, dark: { paper: '#130c0e', card: '#1e1417', ac: '#ee98a6', ac2: '#dcc084' } },
  maya: { name: '玛雅', mark: '◈', nums: ['•', '••', '•••', '••••', '—', '—•', '—••', '—•••', '—••••'], light: { paper: '#f5f0e6', card: '#fdfbf6', ac: '#1b7a5a', ac2: '#c68a2c' }, dark: { paper: '#0b1410', card: '#12201a', ac: '#62cba3', ac2: '#e5b35c' } },
  inca: { name: '印加', mark: '☀', nums: ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ', 'Ⅸ'], light: { paper: '#f7efe6', card: '#fffaf4', ac: '#9c2e28', ac2: '#c89628' }, dark: { paper: '#140c0b', card: '#201412', ac: '#f2857e', ac2: '#ecc468' } },
};

const MELETE_LOGO_SVG = '<svg width="18" height="18" viewBox="104 158 1000 1000" fill="none" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M 535 225 C 595 225 653 267 674 325 C 731 337 777 381 765 433 C 815 455 851 495 851 535 C 851 551 847 564 839 577 C 840 608 832 633 817 657 C 807 674 807 703 810 728 C 812 742 805 749 795 749 L 786 749 C 782 749 781 755 781 761 C 781 772 773 777 766 777 C 765 785 762 790 753 793 C 744 796 740 807 736 816 C 727 834 711 834 692 827 C 679 822 668 814 658 809 C 651 805 645 811 641 821 C 626 850 622 885 631 912 C 637 934 651 944 676 958 C 727 986 780 1010 817 1052 C 673 1114 496 1106 358 1007 C 373 972 401 936 438 901 C 475 864 497 809 508 743 C 459 725 431 680 432 622 C 433 582 452 542 482 509 C 457 487 450 459 461 421 C 423 399 407 368 407 334 C 407 275 467 225 535 225 Z M 470 408 C 489 357 541 320 616 325 C 554 335 509 361 470 408 Z M 756 640 C 772 650 785 656 801 663 C 784 665 768 655 756 640 Z"/></svg>';

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const emph = s => esc(s).replace(/\*\*([^*\n]+)\*\*/g, '<mark>$1</mark>');

const MAX_DOMAIN_CARDS = 3;
const MAX_DECK_PAGES = 9;

export function pickCivilizationStyle(lang = 'zh', explicit = '') {
  const ids = Object.keys(CIV_STYLES);
  if (Object.hasOwn(CIV_STYLES, explicit)) return explicit;
  const code = String(lang || 'zh').slice(0, 2).toLowerCase();
  const localeStyle = ['zh', 'ja', 'ko'].includes(code) ? 'chinese'
    : ['es', 'fr', 'pt', 'it'].includes(code) ? 'roman'
      : ['hi', 'bn', 'ta', 'te', 'mr', 'ur'].includes(code) ? 'indian'
        : ['ar'].includes(code) ? 'egyptian' : ['fa', 'ku'].includes(code) ? 'babylonian' : 'greek';
  if (Math.random() < 0.25) return localeStyle;
  return ids[Math.floor(Math.random() * ids.length)];
}

export function formatSkillDim(raw, locale) {
  const value = String(raw || '').trim();
  const code = (value.toUpperCase().match(/^[HASIT]\d+(?:\.\d+)?/) || [''])[0];
  return locale.dimensions[code] || locale.dimensions[code.split('.')[0]] || value;
}

export function matchSkillMethods(matchedDims = [], lang = 'zh', limit = 3) {
  const methodsPath = join(here, '..', 'references', 'methods.json');
  if (!existsSync(methodsPath)) return [];
  const catalog = JSON.parse(readFileSync(methodsPath, 'utf8'));
  const dims = (Array.isArray(matchedDims) ? matchedDims : [])
    .map(d => String(d || '').trim().match(/^[A-Z]\d+(?:\.\d+)?/)?.[0] || '')
    .filter(Boolean);
  const dirOf = c => String(c).split('.')[0];
  const scored = [];
  catalog.forEach((m, index) => {
    let best = 0;
    let hits = 0;
    for (const code of dims) {
      let s = 0;
      for (const d of (m.dims || [])) {
        if (d === code) s = Math.max(s, 2);
        else if (dirOf(d) === dirOf(code)) s = Math.max(s, 1);
      }
      if (s > 0) hits += 1;
      if (s > best) best = s;
    }
    if (best > 0) scored.push({ m, index, score: best, hits });
  });
  const picks = [];
  const left = scored.slice();
  while (picks.length < limit && left.length) {
    const top = Math.max(...left.map(x => x.score));
    const pool = left.filter(x => x.score === top);
    const kinds = new Set(picks.map(p => p.m.kind));
    pool.sort((a, b) => (kinds.has(b.m.kind) ? 0 : 1) - (kinds.has(a.m.kind) ? 0 : 1) || b.hits - a.hits || a.index - b.index);
    picks.push(pool[0]);
    left.splice(left.indexOf(pool[0]), 1);
  }
  const chosen = picks.length ? picks.map(p => p.m) : ['workflow', 'skill', 'technique'].map(k => catalog.find(m => m.kind === k)).filter(Boolean);
  const code = String(lang || 'zh').slice(0, 2);
  return chosen.slice(0, limit).map(m => {
    const txt = Object.assign({}, m.text?.en || {}, m.text?.[code] || {});
    return { kind: m.kind, title: txt.title || '', near: txt.near || txt.what || '', try: txt.try || '', check: txt.check || '', example: txt.example || '', source: m.source?.name || '' };
  });
}

function renderShareCardText(card) {
  const text = shareCardText(card);
  if (!card.eventTitle) return emph(text);
  return esc(card.eventTitle) + emph(text.slice(card.eventTitle.length));
}

function stripOuterMomentQuotes(text) {
  let s = String(text || '').trim().replace(/^(?:用户回复|你回复|用户说|你说|当时用户|User replied|You said|User said)\s*[：: ]*(?=[「『“"])/i, '');
  while ((s.startsWith('「') && s.endsWith('」')) || (s.startsWith('『') && s.endsWith('』')) || (s.startsWith('“') && s.endsWith('”')) || (s.startsWith('"') && s.endsWith('"'))) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

function clipSkillMoment(raw, isZh, limit) {
  const s = String(raw || '').trim();
  if (!s) return '';
  const maxLen = limit || (isZh ? 42 : 112);
  const chars = [...s];
  if (chars.length <= maxLen) return s;
  if (isZh) return chars.slice(0, maxLen - 1).join('').trim() + '…';
  const cut = s.slice(0, maxLen);
  const sp = cut.lastIndexOf(' ');
  return (sp > maxLen * 0.55 ? cut.slice(0, sp) : cut).replace(/[,;:—–-]+$/, '').trim() + '…';
}

function formatAnchorLabel(raw) {
  if (!raw) return '';
  if (typeof raw === 'string') return raw.trim();
  if (typeof raw === 'object' && typeof raw.time === 'string') return raw.time.trim();
  return '';
}

function buildSkillDefPatSvg(famRaw, density, seed, styleId) {
  const fam = ['threshold', 'orbit', 'contour', 'lattice', 'ripple', 'mosaic', 'seal', 'bridge'].includes(famRaw) ? famRaw : 'contour';
  const dScale = density === 'airy' ? 0.72 : density === 'rich' ? 1.32 : 1;
  let s = (Number(seed) > 0 ? Math.floor(Number(seed)) : 4217) + fam.length * 997 + String(styleId || 'greek').charCodeAt(0) * 131;
  const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const W = 440, H = 260;
  let els = '';
  if (fam === 'threshold') {
    const n = Math.max(3, Math.round(5 * dScale));
    for (let i = 0; i < n; i++) { const x = 225 + rnd() * 35 + i * (165 / n), gY = 42 + rnd() * 140, gH = 34 + rnd() * 38; els += `<path d="M${x.toFixed(1)} 0 L${x.toFixed(1)} ${gY.toFixed(1)} L${(x + 17).toFixed(1)} ${gY.toFixed(1)} M${x.toFixed(1)} ${(gY + gH).toFixed(1)} L${(x + 17).toFixed(1)} ${(gY + gH).toFixed(1)} L${(x + 17).toFixed(1)} ${H}" fill="none" stroke="currentColor" stroke-width="1.05" opacity="${(0.36 + rnd() * 0.52).toFixed(2)}"/>`; }
  } else if (fam === 'ripple') {
    const cx1 = 365 + (rnd() - 0.5) * 42, cy1 = 62 + (rnd() - 0.5) * 36, n = Math.max(5, Math.round(8 * dScale));
    for (let i = 1; i <= n; i++) els += `<circle cx="${cx1.toFixed(1)}" cy="${cy1.toFixed(1)}" r="${(i * 22).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.05" opacity="${(0.66 - i * 0.045).toFixed(2)}"/>`;
  } else if (fam === 'orbit') {
    const cx = 372 + (rnd() - 0.5) * 34, cy = 88 + (rnd() - 0.5) * 44, n = Math.max(4, Math.round(6 * dScale));
    for (let i = 1; i <= n; i++) els += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(28 + i * 24).toFixed(1)}" ry="${(16 + i * 15).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1" opacity="${(0.32 + (1 - i / (n + 2)) * 0.55).toFixed(2)}"/>`;
  } else if (fam === 'lattice') {
    for (let x = 216; x <= W; x += 28) els += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="currentColor" stroke-width=".9" opacity="${(0.22 + rnd() * 0.34).toFixed(2)}"/>`;
    for (let y = 16; y <= H; y += 28) els += `<line x1="216" y1="${y}" x2="${W}" y2="${y}" stroke="currentColor" stroke-width=".9" opacity="${(0.20 + rnd() * 0.32).toFixed(2)}"/>`;
  } else if (fam === 'mosaic') {
    const n = Math.max(10, Math.round(18 * dScale));
    for (let i = 0; i < n; i++) { const px = 215 + rnd() * 215, py = 14 + rnd() * 228, sz = 8 + rnd() * 22; els += `<rect x="${px.toFixed(1)}" y="${py.toFixed(1)}" width="${sz.toFixed(1)}" height="${sz.toFixed(1)}" rx="2" fill="${i % 4 === 0 ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width=".95" opacity="${(0.22 + rnd() * 0.34).toFixed(2)}"/>`; }
  } else if (fam === 'seal') {
    els += `<rect x="292" y="48" width="112" height="112" rx="6" fill="none" stroke="currentColor" stroke-width="1.35" opacity=".52"/><rect x="304" y="60" width="88" height="88" rx="3" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity=".46"/>`;
  } else if (fam === 'bridge') {
    for (let i = 0; i < 6; i++) { const yB = 175 + i * 16, x1 = W - (140 + i * 38) + 25; els += `<path d="M${x1.toFixed(1)} ${yB} Q${((x1 + W + 20) / 2 - 18).toFixed(1)} ${(38 + i * 18).toFixed(1)} ${W + 20} ${yB}" fill="none" stroke="currentColor" stroke-width="1.05" opacity="${(0.32 + (1 - i / 8) * 0.52).toFixed(2)}"/>`; }
  } else {
    for (let i = 0; i < 8; i++) { const b = 24 + i * 28; els += `<path d="M160 ${b} C255 ${b - 18} 345 ${b + 18} ${W + 24} ${b}" fill="none" stroke="currentColor" stroke-width="1" opacity="${(0.28 + (1 - Math.abs(i - 4) / 8) * 0.5).toFixed(2)}"/>`; }
  }
  return `<svg class="def-pat" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${els}</svg>`;
}

function renderSkillDefCard(profile, domId, styleId, isZh) {
  if (!profile || !profile.archetype) return '';
  const AXIS_POS = { left: '10%', 'mid-left': '30%', center: '50%', 'mid-right': '70%', right: '90%' };
  const defFam = domId === 'H' ? 'threshold' : domId === 'A' ? 'ripple' : 'bridge';
  const isLong = [...String(profile.archetype)].length > 8;
  const pat = buildSkillDefPatSvg(profile.pattern?.family || defFam, profile.pattern?.density || 'balanced', profile.pattern?.seed || 4217, styleId);
  const traits = Array.isArray(profile.traits) ? profile.traits.filter(Boolean).slice(0, 3) : [];
  const axes = Array.isArray(profile.axes) ? profile.axes.filter(a => a && a.left && a.right && AXIS_POS[a.place]).slice(0, 3) : [];
  const kicker = domId === 'H' ? (isZh ? 'H · 本期定调' : 'H · Profile') : domId === 'A' ? (isZh ? 'A · 本期画像' : 'A · Profile') : (isZh ? 'S · 本期定调' : 'S · Profile');
  return `<div class="def-card" data-domain="${esc(domId)}">${pat}<div class="def-inner"><div class="def-kicker"><span class="def-dot"></span><span>${esc(kicker)}</span></div><div class="def-head"><h3 class="def-title${isLong ? ' is-long' : ''}">${esc(profile.archetype)}</h3>${profile.code ? `<span class="def-code">${esc(profile.code)}</span>` : ''}</div>${profile.tagline ? `<p class="def-tagline">${esc(profile.tagline)}</p>` : ''}${traits.length ? `<div class="def-traits">${traits.map(tr => `<span class="def-trait">${esc(tr)}</span>`).join('')}</div>` : ''}${axes.length ? `<div class="def-axes">${axes.map(ax => `<div class="def-axis"><div class="def-track"><i style="left:${AXIS_POS[ax.place]}"></i></div><div class="def-lbl"><span>${esc(ax.left)}</span><span>${esc(ax.right)}</span></div></div>`).join('')}</div>` : ''}</div></div>`;
}

function renderMonthlyRidge(monthlyPulse, anchorLabel, locale, isZh) {
  if (!Array.isArray(monthlyPulse) || monthlyPulse.length !== 12 || !monthlyPulse.some(v => v > 0)) return '';
  const vals = monthlyPulse.map(v => Math.max(0, Number(v) || 0));
  const mx = Math.max(1, ...vals);
  const W = 280, x0 = 12, span = 256;
  const pts = vals.map((v, i) => [x0 + (i * span) / 11, 60 - (v / mx) * 44]);
  let peakIdx = 0;
  for (let i = 1; i < vals.length; i++) if (vals[i] > vals[peakIdx]) peakIdx = i;
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const pk = pts[peakIdx];
  const ticks = isZh
    ? [[0, '1月'], [3, '4月'], [6, '7月'], [9, '10月'], [11, '12月']]
    : [[0, 'Jan'], [3, 'Apr'], [6, 'Jul'], [9, 'Oct'], [11, 'Dec']];
  const axisHtml = ticks.map(([idx, lbl]) => {
    const pct = (((x0 + (idx * span) / 11) / W) * 100).toFixed(2);
    const tx = idx === 0 ? '0%' : idx === 11 ? '-100%' : '-50%';
    return `<span style="left:${pct}%;transform:translateX(${tx})">${lbl}</span>`;
  }).join('');
  return `<div class="panel"><div class="panel-head"><span>${esc(locale.pulseTitle)}</span>${anchorLabel ? `<b>${esc(anchorLabel)}</b>` : ''}</div><svg viewBox="0 0 ${W} 72" class="ridge"><path d="${line} L${(x0 + span).toFixed(1)},66 L${x0.toFixed(1)},66 Z" fill="var(--ac-soft)"/><path d="${line}" fill="none" stroke="var(--ac)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${pk[0].toFixed(1)}" cy="${pk[1].toFixed(1)}" r="3.8" fill="var(--ac)"/></svg><div class="axis-abs">${axisHtml}</div></div>`;
}

function renderMemoryPageBody(rawMem, includeSelf, isZh) {
  const safeList = (arr, pred = () => true) => (Array.isArray(arr) ? arr : []).filter(it => it && typeof it === 'object' && pred(it));
  const threads = safeList(rawMem.threads).slice(0, 4);
  const drawers = safeList(rawMem.drawers).slice(0, 4);
  const scraps = safeList(rawMem.scraps, sc => includeSelf || (sc.kind !== 'mood' && sc.isSelf !== true && !/^local-sc-/.test(String(sc.id || '')))).slice(0, 4);
  const openEnds = safeList(rawMem.openEnds).slice(0, 3);
  const head = (rawMem.headline || rawMem.lead)
    ? `<div class="panel">${rawMem.headline ? `<h3 class="mem-head">${esc(rawMem.headline)}</h3>` : ''}${rawMem.lead ? `<p class="mem-lead">${esc(rawMem.lead)}</p>` : ''}</div>`
    : '';
  const thHtml = threads.length ? `<div class="cards">${threads.map(th => `<article class="card"><div class="kicker"><span>● ${isZh ? '主线' : 'Thread'}</span>${th.span ? `<span class="cdate">${esc(th.span)}</span>` : ''}</div><h2>${esc(th.title || '')}</h2>${th.summary ? `<p>${esc(th.summary)}</p>` : ''}${Array.isArray(th.stages) && th.stages.length ? `<div class="def-traits">${th.stages.slice(0, 5).map(st => `<span class="def-trait">${esc(st)}</span>`).join('')}</div>` : ''}</article>`).join('')}</div>` : '';
  const drHtml = drawers.length ? `<div class="box"><div class="box-k">${isZh ? '支线档案' : 'Side drawers'}</div><div class="mem-mini-list">${drawers.map(dr => `<div><b>${esc(dr.title || '')}</b>${dr.summary ? `<span>${esc(dr.summary)}</span>` : ''}</div>`).join('')}</div></div>` : '';
  const scHtml = scraps.length ? `<div class="box"><div class="box-k">${isZh ? '零星切片' : 'Scraps'}</div><div class="mem-mini-list">${scraps.map(sc => `<div><b>${esc(sc.title || '')}</b>${sc.note ? `<span>${esc(sc.note)}</span>` : ''}</div>`).join('')}</div></div>` : '';
  const oeHtml = openEnds.length ? `<div class="box"><div class="box-k">${isZh ? '未完线头' : 'Open ends'}</div><div class="mem-mini-list">${openEnds.map(oe => `<div><b>${esc(oe.title || '')}</b>${oe.note ? `<span>${esc(oe.note)}</span>` : ''}</div>`).join('')}</div></div>` : '';
  return `<div class="content">${head}${thHtml}${drHtml}${scHtml}${oeHtml}</div>`;
}

function renderLetterPageBody(rawLetter, isZh) {
  const blocks = (Array.isArray(rawLetter.blocks) ? rawLetter.blocks : []).slice(0, 10);
  const bodyHtml = blocks.map(b => {
    if (!b || typeof b !== 'object') return '';
    if (b.kind === 'quote' || b.kind === 'q') return `<blockquote class="lt-quote">${esc(b.text || '')}</blockquote>`;
    if (b.kind === 'ps') return `<p class="lt-ps"><strong>P.S.</strong> ${esc(b.text || '')}</p>`;
    return `<p class="lt-p">${esc(b.text || '')}</p>`;
  }).join('');
  const gifts = (Array.isArray(rawLetter.gifts) ? rawLetter.gifts : []).slice(0, 4).map(g => {
    if (!g || typeof g !== 'object') return '';
    const svg = typeof g.svg === 'string' ? sanitizeCustomSvg(g.svg) : '';
    return `<div class="lt-gift-tile">${svg ? `<div class="lt-gift-ico">${svg}</div>` : ''}<b>${esc(g.name || '')}</b>${g.why ? `<span>${esc(g.why)}</span>` : ''}</div>`;
  }).filter(Boolean).join('');
  const scopeTag = rawLetter.scope === 'public'
    ? `<span class="def-code">${isZh ? '仅公开协作层' : 'Public layer only'}</span>`
    : '';
  return `<div class="content"><article class="panel lt-sheet"><div class="lt-head">${rawLetter.title ? `<h2>${esc(rawLetter.title)}</h2>` : ''}${scopeTag}</div>${bodyHtml}${rawLetter.signoff ? `<div class="lt-sign">— ${esc(rawLetter.signoff)}</div>` : ''}</article>${gifts ? `<div class="lt-gifts">${gifts}</div>` : ''}</div>`;
}

const SLOT_LABELS = {
  zh: { aura: '整体印象', taste: '偏好的质感', tell: '一眼认出的习惯', taboo: '容易烦的点', power: '拿手的地方', element: '工作节奏', compass: '拿主意的方式', omen: '下阶段提醒' },
  en: { aura: 'Overall vibe', taste: 'Taste', tell: 'Signature habit', taboo: 'Pet peeve', power: 'Strength', element: 'Rhythm', compass: 'How you decide', omen: 'Next signal' },
};

function renderPortraitPageBody(placards, isZh) {
  const sMap = isZh ? SLOT_LABELS.zh : SLOT_LABELS.en;
  const hasHealth = placards.some(p => p.hasHealthCue);
  const grid = placards.slice(0, 8).map(p => {
    const rawSlot = String(p.slot || '').split('·')[0].trim();
    const label = sMap[rawSlot] || rawSlot || (isZh ? '切片' : 'Trait');
    const ev = Array.isArray(p.evidence) && p.evidence[0]?.quote ? stripOuterMomentQuotes(p.evidence[0].quote) : '';
    return `<article class="plq-tile"><span>${esc(label)}</span><h3>${esc(p.title || '')}</h3>${p.blurb ? `<p>${esc(p.blurb)}</p>` : ''}${ev ? `<small>“${esc(clipSkillMoment(ev, isZh, isZh ? 28 : 72))}”</small>` : ''}</article>`;
  }).join('');
  const note = hasHealth
    ? `<div class="health-note">${isZh ? '提示：涉及身心或作息线索仅属观察猜测，AI 的判断并不准确，请以医生诊断为准。' : 'Note: Any mood or health cues are guesses only, not medical advice.'}</div>`
    : '';
  return `<div class="content"><div class="plq-grid">${grid}</div>${note}</div>`;
}

function sanitizeCardText(raw) {
  return String(raw || '').trim();
}

export function renderDeckHtml(data, { includeSelf = false, includeFree = true, includeCover = true, showVerifiedSources = undefined, style = '', theme = 'auto' } = {}) {
  const lang = data.lang || data.meta?.lang || 'zh';
  const isZh = lang.startsWith('zh');
  const locale = shareLocale(lang);
  const styleId = pickCivilizationStyle(lang, style || data.style);
  const civ = CIV_STYLES[styleId] || CIV_STYLES.chinese;
  const labels = { ...(DECK_LABELS[lang] || DECK_LABELS.en), ...(data.labels || {}) };
  const freeLabels = freeReviewLabels(lang);
  const cover = buildCoverMeta(data, lang);
  const kindMap = locale.kindLabels;
  const aiSource = typeof data.aiSource === 'string' ? data.aiSource.trim() : '';
  const showSources = showVerifiedSources !== undefined ? Boolean(showVerifiedSources) : true;
  const normTheme = theme === 'light' || theme === 'dark' ? theme : 'auto';
  const sourceNote = isZh
    ? '由你选用的 AI 生成的个人复盘，基于分享者选定的会话。' + (aiSource ? ' 名称仅标明对应记录的来源，所提及的厂商未审核或背书。' : '')
    : `${aiAttributionText(lang)}. Personal review of selected sessions.` + (aiSource ? ' Names identify the cited sources. No provider review or endorsement.' : '');
  const rawAiCards = Array.isArray(data.aiCards) && data.aiCards.length ? data.aiCards : (Array.isArray(data.ai_side?.mirrors) ? data.ai_side.mirrors : []);
  const methods = Array.isArray(data.methods) && data.methods.length
    ? data.methods.slice(0, 3)
    : matchSkillMethods(data.matchedDims || [...(data.usage || []), ...rawAiCards, ...(data.society || []), ...(data.mirrors || [])].map(c => c.dimension), lang, 3);
  const publicCards = list => (Array.isArray(list) ? list : []).filter(card => card && !isSelfObservation(card));
  const usageCards = publicCards(Array.isArray(data.usage) && data.usage.length ? data.usage : data.mirrors);
  const aiCards = publicCards(rawAiCards.length ? rawAiCards : (data.ai ? [{ title: labels.ai, line: data.ai }] : []));
  const societyCards = publicCards(data.society);
  const selfCards = includeSelf ? (Array.isArray(data.self) ? data.self : Array.isArray(data.inner) ? data.inner : []) : [];
  const legacyPrivateOverview = !includeSelf && data.meta?.generation?.stages !== 2 && data.format !== 2 &&
    Boolean(data.self?.length || data.inner?.length || data.self_letter ||
      [data.usage, data.mirrors, rawAiCards, data.society].some(list => Array.isArray(list) && list.some(isSelfObservation)));
  const usageAdvice = data.usageAdvice || data.advice?.H?.[0]?.body || '';
  const aiAdvice = data.aiAdvice || data.advice?.A?.[0]?.body || '';
  const societyAdvice = data.societyAdvice || data.advice?.S?.[0]?.body || '';
  const selfAdvice = includeSelf ? (data.selfAdvice || data.advice?.I?.[0]?.body || '') : '';
  const noteToAi = data.noteToAi || data.ai_side?.note_to_ai || '';
  const usageQuestion = data.usageQuestion || data.chapterQuestions?.H || '';
  const aiQuestion = data.aiQuestion || data.chapterQuestions?.A || '';
  const societyQuestion = data.societyQuestion || data.chapterQuestions?.S || '';
  const selfQuestion = includeSelf ? (data.selfQuestion || data.chapterQuestions?.I || '') : '';
  const monthlyPulse = Array.isArray(data.monthlyPulse) ? data.monthlyPulse : data.meta?.rhythmDetail?.monthly_intensity;
  const anchorLabel = formatAnchorLabel(data.anchorTime || data.meta?.rhythmDetail?.anchor_moment);
  const rangeText = cover.subtitleDate || (typeof data.range === 'string' && data.range ? data.range : (data.meta?.rangeLabel || (typeof data.meta?.range === 'string' ? data.meta.range : '')));

  const rawMem = data.memory && typeof data.memory === 'object' ? data.memory : null;
  const hasMemory = Boolean(rawMem && ((Array.isArray(rawMem.threads) && rawMem.threads.length) || (Array.isArray(rawMem.drawers) && rawMem.drawers.length) || (Array.isArray(rawMem.scraps) && rawMem.scraps.some(sc => includeSelf || (sc?.kind !== 'mood' && sc?.isSelf !== true && !/^local-sc-/.test(String(sc?.id || '')))))));
  const rawLetter = data.aiLetter && typeof data.aiLetter === 'object' ? data.aiLetter : null;
  const showLetter = Boolean(rawLetter && (includeSelf || rawLetter.scope === 'public') && Array.isArray(rawLetter.blocks) && rawLetter.blocks.length);
  const portraitPlacards = includeSelf && Array.isArray(data.portraitTraits) ? data.portraitTraits.filter(p => p && p.title) : [];

  const recent = data.recentUpdate;
  const recentCount = recent?.stats?.withUserInput;
  const recentLine = Number.isInteger(recent?.year) && recent.year >= 2000 && recent.year <= 2100
    && Number.isSafeInteger(recentCount) && recentCount >= 0
    ? (isZh ? `${recent.year} 年以来近况 · ${recentCount} 段对话（独立统计）`
      : `${recent.year} year to date · ${recentCount} conversations (counted separately)`)
    : '';
  const coverNote = legacyPrivateOverview ? '' : (data.shareCoverNote || data.prelude || data.summary || '');
  const coverExtraTitle = !legacyPrivateOverview && data.title && data.title !== cover.title ? data.title : '';
  const showSubDate = Boolean(cover.subtitleDate && cover.subtitleDate !== rangeText);
  const pages = [];

  if (includeCover) {
    pages.push({
      id: 'overview',
      title: locale.pages.overview.title,
      sub: locale.pages.overview.sub,
      body: () => `
        <div class="hero">
          <div class="top"><span class="mark">${isZh ? '复盘' : 'Μ'}</span><span class="word">Melete</span>${rangeText ? `<span class="range">${esc(rangeText)}</span>` : ''}</div>
          <h1 class="headline">${esc(cover.title)}</h1>
          ${showSubDate ? `<p class="cover-date">${esc(cover.subtitleDate)}</p>` : ''}
          ${coverExtraTitle ? `<p class="cover-epigraph">${esc(coverExtraTitle)}</p>` : ''}
          ${coverNote ? `<p class="summary">${emph(coverNote)}</p>` : ''}
        </div>
        <div class="content">
          ${(data.numbers || []).length ? `<div class="nums">${(data.numbers || []).slice(0, 4).map(n => `<div class="num"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join('')}</div>` : ''}
          ${renderMonthlyRidge(monthlyPulse, anchorLabel, locale, isZh)}
          ${recentLine ? `<div class="panel">${esc(recentLine)}</div>` : ''}
          ${!legacyPrivateOverview && data.question ? `<div class="q">${esc(data.question)}</div>` : ''}
        </div>`,
    });
  }

  // 1A 渐进同构：有 memory 时插入「记忆空间」于封面后
  if (hasMemory) {
    pages.push({
      id: 'memory',
      title: isZh ? '记忆空间' : 'Memory Space',
      sub: isZh ? '这段时间走过的主线与切片' : 'Key threads and fragments from this period',
      body: () => renderMemoryPageBody(rawMem, includeSelf, isZh),
    });
  }

  const renderCards = (list, showSrc = false, maxCards = MAX_DOMAIN_CARDS) => {
    const shown = list.slice(0, maxCards);
    const hidden = list.length - shown.length;
    const html = `<div class="cards">${shown.map((c, idx) => {
      const isLead = idx === 0;
      const dimLabel = formatSkillDim(c.dimension, locale);
      const dt = sanitizeCardText(c.shareDate ?? c.date ?? '');
      const mm = clipSkillMoment(stripOuterMomentQuotes(c.shareMoment ?? c.moment ?? ''), isZh, isZh ? 42 : 112);
      let text = renderShareCardText(c);
      if (mm && c.eventTitle) {
        const evEsc = esc(String(c.eventTitle).trim());
        if (text.startsWith(evEsc + '<br><br>')) text = text.slice((evEsc + '<br><br>').length);
        else if (text.startsWith(evEsc + '\n\n')) text = text.slice((evEsc + '\n\n').length);
      }
      const gcHtml = (c.gain || c.cost) ? `<div class="gc-row">${c.gain ? `<span class="gc-item ok"><i>＋</i><span>${esc(c.gain)}</span></span>` : ''}${c.cost ? `<span class="gc-item no"><i>－</i><span>${esc(c.cost)}</span></span>` : ''}</div>` : '';
      const footHtml = (gcHtml || mm) ? `<div class="story-foot">${gcHtml}${mm ? `<div class="moment-line"><span>${esc(mm)}</span></div>` : ''}</div>` : '';
      return `<article class="card${isLead ? ' lead' : ''}">${(dimLabel || dt) ? `<div class="kicker"><span>${dimLabel ? '● ' + esc(dimLabel) : ''}</span>${dt ? `<span class="cdate">${esc(dt)}</span>` : ''}</div>` : ''}<h2>${emph(c.title || '')}</h2>${text ? `<p${c.eventTitle && !mm ? ' class="dual-title-body"' : ''}>${text}</p>` : ''}${footHtml}${showSrc && c.source ? `<div class="pill">${esc(c.source)}</div>` : ''}</article>`;
    }).join('')}</div>`;
    const moreNote = hidden > 0
      ? `<p class="more-note">${isZh ? `本页精选 ${shown.length} 条；其余 ${hidden} 条与完整出处见离线 HTML。` : `Showing top ${shown.length}; ${hidden} more and full citations in the offline HTML.`}</p>`
      : '';
    return html + moreNote;
  };

  const renderGlossary = (list) => {
    const seen = new Set();
    const items = [];
    for (const c of list) {
      for (const g of (c.glossary || [])) {
        if (!g?.term || !g?.definition || seen.has(g.term)) continue;
        seen.add(g.term);
        items.push(g);
      }
    }
    if (!items.length) return '';
    return `<div class="glossary"><div class="box-k">${esc(locale.glossaryTitle)}</div>${items.slice(0, 6).map(g => `<div class="gl-item"><b>${esc(g.term)}</b>${esc(g.definition)}</div>`).join('')}</div>`;
  };

  const domainProfiles = data.domainProfiles && typeof data.domainProfiles === 'object' ? data.domainProfiles : {};
  if (usageCards.length || usageAdvice || usageQuestion) {
    pages.push({
      id: 'usage',
      title: locale.pages.usage.title,
      sub: locale.pages.usage.sub,
      body: () => `<div class="content">${renderSkillDefCard(domainProfiles.H, 'H', styleId, isZh)}${usageCards.length ? renderCards(usageCards, false, MAX_DOMAIN_CARDS) : ''}${usageAdvice ? `<div class="box"><div class="box-k">${esc(locale.adviceH)}</div><p>${emph(usageAdvice)}</p></div>` : ''}${renderGlossary(usageCards)}${usageQuestion ? `<div class="q">${esc(usageQuestion)}</div>` : ''}</div>`,
    });
  }

  if (aiCards.length || noteToAi || aiAdvice || aiQuestion) {
    pages.push({
      id: 'ai',
      title: locale.pages.ai.title,
      sub: locale.pages.ai.sub,
      body: () => `<div class="content">${renderSkillDefCard(domainProfiles.A, 'A', styleId, isZh)}${aiCards.length ? renderCards(aiCards, Boolean(aiSource), MAX_DOMAIN_CARDS) : ''}${aiSource ? `<div class="pill">${esc(aiSource)}</div>` : ''}${noteToAi ? `<div class="box ai-box"><div class="box-k">${esc(locale.noteToAiTitle)}</div><p>${esc(noteToAi)}</p></div>` : ''}${aiAdvice ? `<div class="box"><div class="box-k">${esc(locale.adviceA)}</div><p>${emph(aiAdvice)}</p></div>` : ''}${renderGlossary(aiCards)}${aiQuestion ? `<div class="q">${esc(aiQuestion)}</div>` : ''}</div>`,
    });
  }

  if (societyCards.length || societyAdvice || societyQuestion) {
    pages.push({
      id: 'society',
      title: locale.pages.society.title,
      sub: locale.pages.society.sub,
      body: () => `<div class="content">${renderSkillDefCard(domainProfiles.S, 'S', styleId, isZh)}${societyCards.length ? renderCards(societyCards, false, MAX_DOMAIN_CARDS) : ''}${societyAdvice ? `<div class="box"><div class="box-k">${esc(locale.adviceS)}</div><p>${emph(societyAdvice)}</p></div>` : ''}${renderGlossary(societyCards)}${societyQuestion ? `<div class="q">${esc(societyQuestion)}</div>` : ''}</div>`,
    });
  }

  if (showLetter) {
    pages.push({
      id: 'letter',
      title: isZh ? 'AI 的信' : 'Letter from AI',
      sub: isZh ? '一次坦诚的自由发言' : 'A candid note from this review',
      body: () => renderLetterPageBody(rawLetter, isZh),
    });
  }

  if (portraitPlacards.length) {
    pages.push({
      id: 'portrait',
      title: isZh ? '自画像' : 'Self Portrait',
      sub: isZh ? '基于本人亲述的展签切片' : 'Plaques drawn from your own words',
      body: () => renderPortraitPageBody(portraitPlacards, isZh),
    });
  }

  if (includeSelf && (selfCards.length || selfAdvice || selfQuestion)) {
    pages.push({
      id: 'self',
      title: locale.pages.self.title,
      sub: locale.pages.self.sub,
      body: () => `<div class="content">${selfCards.length ? renderCards(selfCards, false, MAX_DOMAIN_CARDS) : ''}${selfAdvice ? `<div class="box"><div class="box-k">${esc(locale.adviceI)}</div><p>${emph(selfAdvice)}</p></div>` : ''}${renderGlossary(selfCards)}${selfQuestion ? `<div class="q">${esc(selfQuestion)}</div>` : ''}<div class="health-note">${isZh ? '提示：如需公开分享请留意个人隐私内容。AI 的判断并不准确，涉及健康与心理请以专业医生诊断为准。' : 'Note: Mind personal privacy before sharing publicly. AI observations are not medical advice.'}</div></div>`,
    });
  }

  // 自由复盘置于公共三域/信件/自画像之后、「你的新世界」之前（与插件端 08 位置一致）
  const freePages = includeFree ? paginateFreeReview(data.freeReview, { maxPages: hasMemory || showLetter || portraitPlacards.length ? 2 : 3 }) : [];
  for (const fp of freePages) {
    pages.push({
      id: `free-${fp.index + 1}`,
      title: fp.index === 0 ? (fp.title || freeLabels.tab) : `${freeLabels.tab} · ${fp.index + 1}/${fp.total}`,
      sub: fp.index === 0 ? (fp.subtitle || freeLabels.sub) : aiAttributionText(lang),
      body: () => fp.mode === 'kaleidoscope' && fp.cards?.length
        ? `<div class="content fr-share-content kp-share-content kp-wrap">${fp.cards.map(c => renderPrismaCardStaticHtml(c, lang, { showVerifiedSources: showSources })).join('')}</div>`
        : '',
    });
  }

  if (methods.length) {
    pages.push({
      id: 'newworld',
      title: locale.pages.newworld.title,
      sub: locale.pages.newworld.sub,
      body: () => `<div class="content"><div class="cards">${methods.map(m => `<article class="card"><div class="kicker">${esc(kindMap[m.kind] || m.kind || 'Method')}${m.source ? ' · ' + esc(m.source) : ''}</div><h2>${esc(m.title)}</h2>${m.near ? `<p class="near">${esc(m.near)}</p>` : ''}${m.try ? `<div class="m-howto"><b>${esc(locale.tryLabel)}</b><p>${esc(m.try)}</p></div>` : ''}${m.check ? `<div class="m-check"><b>${isZh ? '如何判断结果' : 'How to judge the result'}</b><p>${esc(m.check)}</p>${m.example ? `<p class="m-example">${esc(m.example)}</p>` : ''}</div>` : ''}</article>`).join('')}</div></div>`,
    });
  }

  // 严守朋友圈九宫格 9 张上限：优先保留封面、记忆/公开三域/信件/自画像/尾页，按空间收敛自由复盘页数
  if (pages.length > MAX_DECK_PAGES) {
    const isFree = p => String(p.id || '').startsWith('free-');
    const keepHead = pages.filter(p => !isFree(p) && p.id !== 'newworld');
    const keepTail = pages.filter(p => p.id === 'newworld');
    const freeRoom = Math.max(0, MAX_DECK_PAGES - keepHead.length - keepTail.length);
    const freeKept = pages.filter(isFree).slice(0, freeRoom);
    const ordered = [];
    for (const p of pages) {
      if (isFree(p)) {
        if (freeKept.includes(p)) ordered.push(p);
      } else {
        ordered.push(p);
      }
    }
    pages.length = 0;
    pages.push(...ordered.slice(0, MAX_DECK_PAGES));
  }

  const pageDomain = { usage: ['H', usageCards], ai: ['A', aiCards], society: ['S', societyCards], self: ['I', selfCards] };
  const renderDirBar = (pid) => {
    const entry = pageDomain[pid];
    if (!entry) return '';
    const [dCode, cards] = entry;
    const count = dCode === 'I' ? 6 : 5;
    const hits = new Set((cards || []).map(c => (String(c.dimension || '').toUpperCase().match(/^[HASI]\d/) || [''])[0]).filter(Boolean));
    return `<div class="dir-bar">${Array.from({ length: count }, (_, i) => {
      const code = dCode + (i + 1);
      const hit = hits.has(code);
      return `<span class="dir-dot${hit ? ' hit' : ''}">${hit ? '●' : '○'} ${esc(locale.dimensions[code] || code)}</span>`;
    }).join('')}</div>`;
  };

  const total = pages.length;
  const promoHtml = promoFooterHtml(lang, cover.footerYear);
  const sigText = /^Melete\b/.test(labels.signature) ? labels.signature : `Melete · ${labels.signature}`;
  const sections = pages.map((p, i) => {
    const num = `${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    const vol = styleId === 'chinese' && isZh ? (civ.nums[i] || String(i + 1)) : String(i + 1).padStart(2, '0');
    const head = p.id === 'overview' ? '' : `<header class="inner-head"><div class="top"><span class="mark">${esc(civ.mark)}</span><span class="word">Melete</span>${rangeText ? `<span class="range">${esc(rangeText)}</span>` : ''}<span class="pno">${num}</span></div><div class="kicker">${esc(vol)}</div><h1>${esc(p.title)}</h1><p class="sub">${esc(p.sub)}</p>${renderDirBar(p.id)}</header>`;
    const isLast = i === total - 1;
    const promoStrip = isLast ? `<p class="promo-foot">${promoHtml}</p>` : '';
    const foot = data.signature === false
      ? (promoStrip ? `<footer class="foot">${promoStrip}</footer>` : '')
      : `<footer class="foot"><p class="sn">${esc(sourceNote)}</p><div class="foot-row"><span class="brand">${MELETE_LOGO_SVG}<span>${esc(sigText)}</span></span><span class="pno">${num}</span></div>${promoStrip}</footer>`;
    return `<section class="mel-page" data-page="${esc(p.id)}" data-style="${esc(styleId)}">${head}${p.body()}${foot}</section>`;
  }).join('\n');

  const darkRules = normTheme === 'light' ? '' : (normTheme === 'dark'
    ? `:root{--paper:${civ.dark.paper};--bg:${civ.dark.paper};--card:${civ.dark.card};--ink:#f3ede2;--sub:#c9c1b4;--muted:#c9c1b4;--faint:#999082;--line:rgba(255,255,255,.14);--ac:${civ.dark.ac};--ac2:${civ.dark.ac2};--gold:#e0bf7c;--gain:#8ec5b3;--cost:#dca489;--plq-bg:#252a33;--plq-tag:#bed2e8;--pat-op:.26;}`
    : `@media (prefers-color-scheme: dark){:root{--paper:${civ.dark.paper};--bg:${civ.dark.paper};--card:${civ.dark.card};--ink:#f3ede2;--sub:#c9c1b4;--muted:#c9c1b4;--faint:#999082;--line:rgba(255,255,255,.14);--ac:${civ.dark.ac};--ac2:${civ.dark.ac2};--gold:#e0bf7c;--gain:#8ec5b3;--cost:#dca489;--plq-bg:#252a33;--plq-tag:#bed2e8;--pat-op:.26;}}`);

  return `<!doctype html>
<html lang="${esc(lang)}" data-theme="${esc(normTheme)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(data.title || 'Melete')}</title>
<style>
:root{--paper:${civ.light.paper};--card:${civ.light.card};--bg:${civ.light.paper};--ink:#1f1d1a;--sub:#5e584f;--muted:#5e584f;--faint:#8e8679;--line:rgba(70,50,20,.16);--ac:${civ.light.ac};--ac2:${civ.light.ac2};--gold:#b8913f;--gain:#336e5d;--cost:#a05b3e;--plq-bg:#f6f0e3;--plq-tag:#8d6822;--pat-op:.16;--serif:'Songti SC','Noto Serif CJK SC','Georgia',serif;--sans:-apple-system,BlinkMacSystemFont,'PingFang SC','Segoe UI',system-ui,sans-serif;}
${darkRules}
*{box-sizing:border-box;}
body{margin:0;background:#111;display:flex;flex-direction:column;align-items:center;gap:26px;padding:24px 0;font-family:var(--sans);color:var(--ink);}
.mel-page{position:relative;width:430px;max-width:100%;min-height:760px;background:var(--paper);border:1px solid var(--line);border-radius:22px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 20px 50px rgba(0,0,0,.22);--ac-soft:color-mix(in srgb,var(--ac) 12%,transparent);}
.hero,.inner-head{padding:28px 26px 18px;border-bottom:1px solid var(--line);}
.top{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:10.5px;color:var(--sub);}
.mark{width:24px;height:24px;border-radius:6px;background:var(--ac);color:var(--paper);display:inline-flex;align-items:center;justify-content:center;font-family:var(--serif);font-size:10px;}
.word{font-family:var(--serif);font-size:13px;font-weight:600;color:var(--ink);}
.range{margin-left:auto;font-variant-numeric:tabular-nums;color:var(--faint);}
.pno{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--faint);font-variant-numeric:tabular-nums;font-size:10.5px;}
.headline{margin:20px 0 0;font-family:var(--serif);font-size:30px;line-height:1.25;overflow-wrap:anywhere;}
.cover-date{margin:8px 0 0;font-size:11px;color:var(--ac);letter-spacing:.04em;font-variant-numeric:tabular-nums;}
.cover-epigraph{margin:10px 0 0;font-family:var(--serif);font-size:14px;line-height:1.56;color:var(--ink);overflow-wrap:anywhere;}
.summary{margin:10px 0 0;font-size:13px;line-height:1.74;color:var(--sub);overflow-wrap:anywhere;}
.inner-head .kicker{margin:14px 0 0;}
.inner-head h1{margin:4px 0 0;font-family:var(--serif);font-size:21px;line-height:1.3;overflow-wrap:anywhere;}
.inner-head .sub{margin:5px 0 0;font-size:12px;color:var(--sub);line-height:1.55;}
.dir-bar{margin-top:10px;display:flex;flex-wrap:wrap;gap:6px 10px;font-size:10px;}
.dir-dot{color:var(--faint);opacity:.6;}
.dir-dot.hit{color:var(--ac);opacity:1;font-weight:600;}
.content{flex:1 0 auto;padding:18px 26px 14px;display:flex;flex-direction:column;gap:13px;}
.nums{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;}
.num{padding:12px 10px;border-radius:12px;background:var(--card);border:1px solid var(--line);text-align:center;}
.num b{display:block;font-family:var(--serif);font-size:22px;line-height:1.15;color:var(--ac);font-variant-numeric:tabular-nums;}
.num span{display:block;margin-top:3px;font-size:10px;color:var(--sub);}
.panel,.box,.card{padding:14px 15px;border-radius:14px;background:var(--card);border:1px solid var(--line);}
.panel-head{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:8px;font-size:10.5px;color:var(--sub);}
.ridge{width:100%;height:auto;aspect-ratio:280/72;display:block;}
.axis-abs{position:relative;height:14px;margin-top:2px;font-size:9.5px;color:var(--faint);font-family:ui-monospace,Menlo,monospace;}
.axis-abs span{position:absolute;top:0;white-space:nowrap;}
.cards{display:grid;grid-template-columns:1fr;gap:13px;}
.card{position:relative;overflow:hidden;border-radius:14px;padding:15px 16px 14px;}
.card.lead{background:color-mix(in srgb,var(--ac) 4%,var(--card));border-color:color-mix(in srgb,var(--ac) 26%,var(--line));}
.kicker{position:relative;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;font-size:10px;color:var(--ac);margin-bottom:7px;letter-spacing:.04em;font-weight:600;}
.cdate{font-family:ui-monospace,Menlo,monospace;font-size:9.5px;color:var(--faint);font-weight:400;}
.card h2{position:relative;margin:0 0 7px;font-family:var(--serif);font-size:15px;line-height:1.46;overflow-wrap:anywhere;}
.card p,.box p{position:relative;margin:0;font-size:12.4px;line-height:1.72;color:var(--sub);overflow-wrap:anywhere;}
.dual-title-body{white-space:pre-line;}
.more-note{margin:0;font-size:10.5px;color:var(--faint);text-align:center;}
.story-foot{margin-top:10px;padding-top:10px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:7px;}
.gc-row{display:flex;flex-wrap:wrap;gap:5px 14px;align-items:baseline;font-size:11.2px;line-height:1.54;}
.gc-item{display:inline-flex;align-items:baseline;gap:5px;color:var(--sub);}
.gc-item i{font-style:normal;font-size:11px;font-weight:700;line-height:1;}
.gc-item.ok i{color:var(--gain);}
.gc-item.no i{color:var(--cost);}
.moment-line{display:flex;align-items:baseline;gap:7px;font-size:11.6px;line-height:1.62;color:var(--faint);}
.moment-line::before{content:"“";font-family:var(--serif);font-size:20px;line-height:.65;color:color-mix(in srgb,var(--ac) 66%,var(--faint));transform:translateY(3px);flex:none;}
.moment-line span{font-family:var(--serif);color:var(--ink);opacity:.88;overflow-wrap:anywhere;}
.def-card{position:relative;overflow:hidden;border-radius:16px;border:1px solid color-mix(in srgb,var(--def-c,var(--ac)) 26%,var(--line));background:color-mix(in srgb,var(--card) 93%,var(--def-c,var(--ac)));padding:16px 17px 15px;isolation:isolate;}
.def-card[data-domain="A"]{--def-c:var(--ac2);}
.def-card[data-domain="S"]{--def-c:var(--gain);}
.def-pat{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;color:var(--def-c,var(--ac));opacity:var(--pat-op);-webkit-mask-image:radial-gradient(ellipse 84% 100% at 88% 26%,#000 0%,rgba(0,0,0,.68) 44%,rgba(0,0,0,.10) 100%);mask-image:radial-gradient(ellipse 84% 100% at 88% 26%,#000 0%,rgba(0,0,0,.68) 44%,rgba(0,0,0,.10) 100%);}
.def-inner{position:relative;z-index:1;display:flex;flex-direction:column;gap:8px;}
.def-kicker{display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:600;letter-spacing:.07em;color:var(--def-c,var(--ac));}
.def-dot{width:6px;height:6px;border-radius:50%;background:currentColor;}
.def-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;}
.def-title{margin:0;font-family:var(--serif);font-size:23px;font-weight:700;line-height:1.26;color:var(--ink);overflow-wrap:anywhere;}
.def-title.is-long{font-size:19px;line-height:1.34;}
.def-code{font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:600;padding:2px 7px;border-radius:6px;background:color-mix(in srgb,var(--def-c,var(--ac)) 14%,transparent);color:var(--def-c,var(--ac));white-space:nowrap;}
.def-tagline{margin:0;font-size:12px;line-height:1.6;color:var(--sub);}
.def-traits{display:flex;flex-wrap:wrap;gap:5px;margin-top:4px;}
.def-trait{font-size:10px;font-weight:500;padding:2px 8px;border-radius:999px;background:color-mix(in srgb,var(--paper) 74%,transparent);border:1px solid color-mix(in srgb,var(--def-c,var(--ac)) 22%,var(--line));color:var(--sub);}
.def-axes{display:flex;flex-direction:column;gap:7px;padding-top:9px;border-top:1px dashed color-mix(in srgb,var(--def-c,var(--ac)) 22%,var(--line));}
.def-axis{display:flex;flex-direction:column;gap:3px;}
.def-track{position:relative;height:4px;border-radius:99px;background:color-mix(in srgb,var(--ink) 12%,transparent);}
.def-track i{position:absolute;top:50%;width:10px;height:10px;border-radius:50%;background:var(--def-c,var(--ac));border:2px solid var(--card);transform:translate(-50%,-50%);}
.def-lbl{display:flex;justify-content:space-between;font-size:9.6px;color:var(--faint);}
.mem-head{margin:0 0 6px;font-family:var(--serif);font-size:16px;color:var(--ink);}
.mem-lead{margin:0;font-size:12.4px;line-height:1.68;color:var(--sub);}
.mem-mini-list{display:flex;flex-direction:column;gap:8px;}
.mem-mini-list div{display:flex;flex-direction:column;gap:2px;font-size:11.8px;line-height:1.5;}
.mem-mini-list b{color:var(--ink);}
.mem-mini-list span{color:var(--sub);}
.lt-sheet{display:flex;flex-direction:column;gap:10px;}
.lt-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}
.lt-head h2{margin:0;font-family:var(--serif);font-size:17px;color:var(--ink);}
.lt-p{margin:0;font-family:var(--serif);font-size:12.8px;line-height:1.82;color:var(--ink);}
.lt-quote{margin:0;padding:9px 12px;border-radius:9px;border:1px solid var(--line);background:var(--ac-soft);font-family:var(--serif);font-size:12.4px;line-height:1.64;color:var(--ink);}
.lt-ps{margin:4px 0 0;padding-top:9px;border-top:1px dashed var(--line);font-size:12px;line-height:1.65;color:var(--sub);}
.lt-sign{text-align:right;font-family:var(--serif);font-size:12px;color:var(--ac);}
.lt-gifts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;}
.lt-gift-tile{padding:11px;border-radius:12px;border:1px solid var(--line);background:var(--card);display:flex;flex-direction:column;gap:4px;font-size:11px;color:var(--sub);}
.lt-gift-ico svg{width:34px;height:34px;fill:none;stroke:var(--ac);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.lt-gift-tile b{color:var(--ink);font-size:12px;}
.plq-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;}
.plq-tile{padding:12px;border-radius:12px;border:1px solid transparent;background:var(--plq-bg);display:flex;flex-direction:column;gap:4px;}
.plq-tile span{font-size:9.8px;font-weight:600;letter-spacing:.06em;color:var(--plq-tag);}
.plq-tile h3{margin:0;font-family:var(--serif);font-size:14.5px;line-height:1.35;color:var(--ink);}
.plq-tile p{margin:0;font-size:11.6px;line-height:1.56;color:var(--sub);}
.plq-tile small{margin-top:2px;font-family:var(--serif);font-size:10.8px;color:var(--faint);}
.glossary{padding:13px 14px;border-radius:12px;background:var(--card);border:1px dashed var(--line);display:flex;flex-direction:column;gap:6px;}
.gl-item{font-size:11.4px;line-height:1.52;color:var(--sub);overflow-wrap:anywhere;}
.gl-item b{color:var(--ac);margin-right:6px;}
.card .near{color:var(--ac2);margin-bottom:6px;font-size:12px;}
.m-howto{margin-top:9px;padding:10px 12px;border-radius:10px;background:var(--ac-soft);}
.m-howto b,.m-check b{display:block;font-size:9.6px;color:var(--ac);letter-spacing:.04em;margin-bottom:3px;}
.m-howto p{margin:0;font-size:11.6px;line-height:1.6;color:var(--ink);}
.m-check{margin-top:9px;padding-top:8px;border-top:1px dashed var(--line);}
.m-check p{margin:3px 0 0;font-size:11.2px;line-height:1.52;color:var(--sub);}
.m-check .m-example{margin-top:5px;padding:6px 8px;border-radius:8px;background:var(--ac-soft);color:var(--ink);}
mark{background:rgba(184,145,63,.22);color:var(--ink);padding:1px 3px;border-radius:4px;}
.pill{display:inline-block;margin-top:7px;padding:2px 8px;border-radius:999px;font-size:9.8px;color:var(--ac2);background:color-mix(in srgb,var(--ac2) 12%,transparent);}
.box-k{font-size:10px;font-weight:600;color:var(--ac);margin-bottom:5px;letter-spacing:.06em;}
.ai-box{border-color:color-mix(in srgb,var(--ac2) 38%,var(--line));}
.ai-box .box-k{color:var(--ac2);}
.q{padding:14px 12px;text-align:center;font-family:var(--serif);font-size:14.5px;line-height:1.52;border-top:1px dashed var(--line);border-bottom:1px dashed var(--line);overflow-wrap:anywhere;}
.health-note{padding:10px 12px;border-radius:10px;border:1px dashed var(--line);font-size:10.2px;line-height:1.52;color:var(--sub);}
.foot{margin-top:auto;padding:14px 26px;border-top:1px solid var(--line);color:var(--faint);}
.sn{margin:0 0 8px;font-size:9.5px;line-height:1.45;}
.foot-row{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11px;}
.brand{display:inline-flex;align-items:center;gap:6px;color:var(--ink);font-weight:600;}
.brand svg{color:var(--ac);flex:none;}
.promo-foot{margin:10px -26px -14px;padding:10px 14px 13px;border-top:1px dashed var(--line);background:color-mix(in srgb,var(--paper) 65%,var(--card));font-size:9.6px;line-height:1.5;color:var(--sub);text-align:center;text-wrap:balance;}
.promo-foot a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--ac);text-underline-offset:2px;}
.fr-share-content,.kp-share-content{display:flex;flex-direction:column;gap:12px;}
.fr-quote{margin:0;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);}
.fr-quote p{margin:0;font-family:var(--serif);font-size:12.4px;line-height:1.58;color:var(--ink);}
.fr-quote cite{display:block;margin-top:4px;font-style:normal;font-size:10px;color:var(--sub);}
${KP_STATIC_CSS}
@media (max-width:460px){body{padding:12px 0;}.mel-page{border-radius:0;}}
</style>
</head>
<body>
${sections}
</body>
</html>`;
}
