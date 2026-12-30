// Melete 自由复盘与静态器物共用 CSS（单一来源：melete/scripts/kp-static-css.mjs）。
// 由离线交互 HTML（review-html-renderer.mjs）与多页分享长图（share-deck-renderer.mjs）共同引入，
// 确保 free-review.mjs 输出的全部 fr-* / kp-* 类名零缺失、四边等宽细描边（无月牙边）。

export const KP_STATIC_CSS = `
.fr-card{padding:28px 30px;}
.fr-wrap{display:flex;flex-direction:column;gap:18px;}
.fr-title{margin:0;font-family:var(--serif);font-size:25px;line-height:1.35;color:var(--ink);}
.fr-sub{margin:-8px 0 4px;font-size:15px;color:var(--sub);}
.fr-callout-k,.fr-list-k,.fr-pair-k,.fr-profile-k{font-size:12.5px;font-weight:600;color:var(--ac);letter-spacing:.05em;margin-bottom:6px;}
.fr-pair-col{padding:14px 16px;border-radius:12px;border:1px solid var(--line);background:color-mix(in srgb,var(--bg,var(--paper)) 48%,transparent);}
.fr-pair-col p{margin:0;font-size:14.5px;color:var(--ink);}
.fr-tl-w{flex:0 0 auto;font-weight:600;color:var(--ac);font-variant-numeric:tabular-nums;}
.fr-profile-grid{display:flex;flex-direction:column;gap:8px;}
.fr-profile-item{font-size:14.5px;line-height:1.6;color:var(--ink);}
.fr-profile-item b{color:var(--ac);margin-right:8px;}
.fr-attr{margin:4px 0 0;font-size:12.5px;color:var(--faint);}
.hero-summary{margin-top:14px;}
.hero-summary>summary{cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--ac);list-style:none;user-select:none;}
.hero-summary>summary::-webkit-details-marker{display:none;}
.hero-summary[open]>summary{opacity:.8;}
.kp-wrap{display:flex;flex-direction:column;gap:16px;--ep-paper:color-mix(in srgb,var(--card) 94%,var(--bg,var(--paper)));--ep-ink:var(--ink);--ep-quiet:var(--sub);--ep-spot:var(--ac);--ep-line:var(--line);--ep-grid:color-mix(in srgb,var(--ink) 12%,transparent);--ep-jade:var(--gain,#3c6957);--ep-gold:var(--gold,#8a682e);}
@media (prefers-color-scheme:dark){.kp-wrap{--ep-paper:color-mix(in srgb,var(--card) 94%,#0f1419);--ep-ink:var(--ink);--ep-quiet:var(--sub);--ep-spot:var(--ac);--ep-line:var(--line);--ep-grid:rgba(242,237,220,.10);--ep-jade:var(--gain,#80b29b);--ep-gold:var(--gold,#caa463);}}
[data-theme="dark"] .kp-wrap{--ep-paper:color-mix(in srgb,var(--card) 94%,#0f1419);--ep-ink:var(--ink);--ep-quiet:var(--sub);--ep-spot:var(--ac);--ep-line:var(--line);--ep-grid:rgba(242,237,220,.10);--ep-jade:var(--gain,#80b29b);--ep-gold:var(--gold,#caa463);}
.kp-taste{padding:18px 20px;border-radius:14px;border:1px solid color-mix(in srgb,var(--ac) 30%,var(--line));background:color-mix(in srgb,var(--ac) 6%,var(--card));color:var(--ink);}
.kp-taste-h{margin:4px 0 12px;font-family:var(--serif);font-size:17px;line-height:1.35;color:var(--ink);}
.kp-taste-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;}
.kp-taste-cell{padding:11px 12px;border-radius:10px;border:1px solid var(--line);background:color-mix(in srgb,var(--bg,var(--paper)) 52%,var(--card));}
.kp-taste-cell b{display:block;font-size:10.5px;letter-spacing:.06em;color:var(--ac);margin-bottom:4px;}
.kp-taste-cell p{margin:0;font-size:13px;font-weight:600;line-height:1.5;color:var(--ink);}
.kp-taste-cell span{display:block;margin-top:4px;font-size:11.5px;line-height:1.48;color:var(--faint);}
.kp-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:14px;align-items:stretch;}
.kp-grid>.kp-card,.kp-card{--kc:var(--ac);box-sizing:border-box;min-width:0;max-width:100%;overflow-wrap:anywhere;display:flex;flex-direction:column;gap:8px;padding:16px 18px;border-radius:14px;border:1px solid color-mix(in srgb,var(--kc) 24%,var(--line));background:var(--card);color:var(--ink);}
.kp-grid>.kp-card{grid-column:span 6;}
.kp-card[data-tone="amber"]{--kc:#b88428;}.kp-card[data-tone="jade"]{--kc:#2e8b7a;}.kp-card[data-tone="sky"],.kp-card[data-tone="indigo"]{--kc:#4c749e;}.kp-card[data-tone="rose"],.kp-card[data-tone="plum"]{--kc:#b0614c;}
.kp-grid>.kp-card[data-card-type="mindmap"],.kp-grid>.kp-card[data-card-type="spectrum"],.kp-grid>.kp-card[data-card-type="flow"],.kp-grid>.kp-card[data-card-type="customDiagram"],.kp-grid>.kp-card[data-card-type="weatherMap"],.kp-grid>.kp-card[data-card-type="domino"],.kp-grid>.kp-card[data-card-type="erasurePoem"],.kp-grid>.kp-card[data-card-type="promiseLedger"],.kp-grid>.kp-card[data-card-type="decisionMatrix"],.kp-grid>.kp-card[data-card-type="evidenceIndex"],.kp-grid>.kp-card[data-card-type="circadianDial"],.kp-grid>.kp-card[data-card-type="palimpsest"],.kp-grid>.kp-card[data-card-type="marginNotes"]{grid-column:span 12;}
.kp-layout-masonry{display:block;columns:2;column-gap:14px;}
.kp-layout-masonry>.kp-card{break-inside:avoid;margin-bottom:14px;}
.kp-layout-editorial>.kp-card,.kp-layout-bento>.kp-card{min-width:0;}
.kp-rose{border-color:color-mix(in srgb,#d995aa 34%,var(--line));background:color-mix(in srgb,#d995aa 6%,var(--card));}
.kp-indigo{border-color:color-mix(in srgb,#8ea3e8 34%,var(--line));background:color-mix(in srgb,#8ea3e8 6%,var(--card));}
.kp-amber{border-color:color-mix(in srgb,#d8ab6a 34%,var(--line));background:color-mix(in srgb,#d8ab6a 6%,var(--card));}
.kp-jade{border-color:color-mix(in srgb,#78bfa8 34%,var(--line));background:color-mix(in srgb,#78bfa8 6%,var(--card));}
.kp-plum{border-color:color-mix(in srgb,#b592d4 34%,var(--line));background:color-mix(in srgb,#b592d4 6%,var(--card));}
.kp-sky{border-color:color-mix(in srgb,#7eb3d8 34%,var(--line));background:color-mix(in srgb,#7eb3d8 6%,var(--card));}
.kp-stamp{border-style:dashed;border-width:1px;text-align:center;}
.kp-kicker{font-size:10.5px;font-weight:600;letter-spacing:.06em;color:var(--ac);}
.kp-h{margin:0;font-family:var(--serif);font-size:15.5px;font-weight:650;line-height:1.38;color:var(--ink);}
.kp-p{margin:0;font-size:13px;line-height:1.68;color:var(--muted,var(--sub));}
.kp-p-sm{margin:4px 0 0;font-size:11.8px;line-height:1.54;color:var(--faint);}
.kp-quote{margin:4px 0;font-family:var(--serif,Georgia,serif);font-size:17px;line-height:1.5;color:var(--ink);}
.kp-date{align-self:flex-start;margin-top:auto;padding:2px 8px;border-radius:6px;font-size:10.5px;background:color-mix(in srgb,var(--ink) 8%,transparent);color:var(--muted,var(--sub));}
.kp-stamp .kp-date{align-self:center;}
.kp-mm-svg,.kp-custom-svg svg{display:block;width:100%;max-width:680px;height:auto;margin:4px auto;}
.kp-mm-line{fill:none;stroke:var(--ac);stroke-width:2;opacity:.75;}
.kp-mm-node rect{fill:var(--card);stroke:color-mix(in srgb,var(--ac) 48%,var(--line));stroke-width:1.3;}
.kp-mm-node text{fill:var(--ink);font-size:12px;}
.kp-mm-bg,.kp-flow-bg{fill:var(--card);stroke:none;}
.kp-mm-hub circle:last-of-type{fill:color-mix(in srgb,var(--ac) 20%,var(--card));stroke:var(--ac);stroke-width:1.6;}
.kp-mm-hub text{fill:var(--ink);font-size:13px;font-weight:600;}
.kp-mm-list,.kp-spec-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:6px;}
.kp-mm-list>:last-child:nth-child(odd),.kp-spec-grid>:last-child:nth-child(odd){grid-column:1/-1;}
.kp-mm-item,.kp-spec-item{padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:color-mix(in srgb,var(--bg,var(--paper)) 50%,var(--card));font-size:12px;line-height:1.5;color:var(--muted,var(--sub));}
.kp-mm-item b,.kp-spec-item b{display:block;color:var(--ink);margin-bottom:2px;font-size:12px;}
.kp-cols2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}
.kp-col{padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:color-mix(in srgb,var(--bg,var(--paper)) 50%,var(--card));}
.kp-col-h{font-size:12px;font-weight:650;color:var(--ink);margin-bottom:7px;}
.kp-meter-t{display:flex;justify-content:space-between;font-size:11px;color:var(--muted,var(--sub));margin-bottom:3px;}
.kp-meter-t b{color:var(--ink);font-weight:600;}
.kp-meter-bar{height:6px;border-radius:99px;background:color-mix(in srgb,var(--ink) 12%,transparent);overflow:hidden;}
.kp-meter-bar i{display:block;height:100%;border-radius:99px;background:var(--ac);}
.kp-frames{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;}
.kp-mini-cap{font-size:11px;color:var(--faint);text-align:center;margin-bottom:5px;}
.kp-mini-page{position:relative;height:86px;border-radius:10px;border:1px solid var(--line);background:color-mix(in srgb,var(--bg,var(--paper)) 72%,transparent);padding:10px;display:flex;flex-direction:column;justify-content:center;gap:5px;}
.kp-mini-page.is-after{border-color:color-mix(in srgb,var(--ac) 38%,var(--line));}
.kp-mini-box{height:12px;border-radius:4px;border:1px dashed color-mix(in srgb,var(--ac) 42%,var(--line));background:color-mix(in srgb,var(--ac) 8%,transparent);}
.kp-mini-l{height:5px;border-radius:3px;background:color-mix(in srgb,var(--ink) 18%,transparent);}
.kp-mini-l.w50{width:46%;}.kp-mini-l.w65{width:64%;}.kp-mini-l.w75{width:76%;}
.kp-mini-qr{position:absolute;top:8px;right:8px;width:18px;height:18px;border-radius:4px;border:1.5px solid var(--ac);background:repeating-conic-gradient(color-mix(in srgb,var(--ac) 75%,transparent) 0 25%,transparent 0 50%) 50%/8px 8px;}
.kp-mini-link{margin-top:auto;font-size:10px;color:var(--ac);}
.kp-arrow{color:var(--faint);font-size:15px;}
.kp-flip-pair{display:flex;flex-direction:column;gap:6px;}
.kp-flip-a,.kp-flip-b{padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:color-mix(in srgb,var(--bg,var(--paper)) 52%,var(--card));}
.kp-flip-b{border-color:color-mix(in srgb,var(--ac) 40%,var(--line));background:color-mix(in srgb,var(--ac) 8%,var(--card));}
.kp-flip-a small,.kp-flip-b small{display:block;font-size:10px;color:var(--faint);margin-bottom:3px;}
.kp-flip-a p,.kp-flip-b p{margin:0;font-size:13px;line-height:1.5;color:var(--ink);}
.kp-flip-a span,.kp-flip-b span{display:block;margin-top:4px;font-size:10.5px;color:var(--faint);}
.kp-flip-arrow{text-align:center;font-size:12px;color:var(--faint);}
.kp-spec-ends{display:flex;justify-content:space-between;font-size:11px;color:var(--faint);}
.kp-spec-bar{position:relative;height:5px;border-radius:99px;margin:12px 10px 24px;background:linear-gradient(90deg,color-mix(in srgb,var(--ac) 55%,transparent),color-mix(in srgb,#78bfa8 60%,transparent));}
.kp-spec-dot{position:absolute;top:50%;transform:translate(-50%,-50%);width:12px;height:12px;border-radius:99px;background:var(--ink);border:2px solid var(--card);}
.kp-spec-dot em{position:absolute;top:15px;left:50%;transform:translateX(-50%);white-space:nowrap;font-style:normal;font-size:10px;color:var(--muted,var(--sub));}
.kp-dm-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:5px;margin:4px 0;}
.kp-split-bar{display:flex;height:28px;border-radius:8px;overflow:hidden;border:1px solid var(--line);}
.kp-split-bar span{display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;}
.kp-split-l{background:color-mix(in srgb,var(--ac) 28%,var(--card));color:var(--ink);}
.kp-split-r{background:color-mix(in srgb,#8ea3e8 24%,var(--card));color:var(--ink);}
.kp-chips{display:flex;flex-wrap:wrap;gap:5px;}
.kp-chips span{padding:2px 8px;border-radius:99px;font-size:10.5px;border:1px solid var(--line);color:var(--muted,var(--sub));}
.kp-tl{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;}
.kp-tl li{position:relative;padding-left:14px;font-size:12.4px;line-height:1.55;color:var(--muted,var(--sub));}
.kp-tl li::before{content:"";position:absolute;left:0;top:7px;width:6px;height:6px;border-radius:50%;background:color-mix(in srgb,var(--ac) 65%,var(--line));}
.kp-tl b{color:var(--ink);margin-right:6px;}
.kp-tl strong{color:var(--ink);}
.kp-card[data-card-type="ingredients"],.kp-card[data-card-type="cutout"],.kp-card[data-card-type="applause"],.kp-card[data-card-type="credits"],.kp-card[data-card-type="domino"],.kp-card[data-card-type="volvelle"],.kp-card[data-card-type="echo"],.kp-card[data-card-type="erasurePoem"],.kp-card[data-card-type="weatherMap"],.kp-card[data-card-type="promiseLedger"],.kp-card[data-card-type="decisionMatrix"],.kp-card[data-card-type="evidenceIndex"],.kp-card[data-card-type="circadianDial"],.kp-card[data-card-type="palimpsest"],.kp-card[data-card-type="marginNotes"]{background:var(--ep-paper);color:var(--ep-ink);border:1px solid var(--ep-line);border-radius:14px;box-shadow:none;padding:18px 20px;}
.kp-ed-meta{font-size:11.5px;color:var(--ep-quiet);margin-top:-2px;}
.kp-ed-quote{margin:6px 0 0;padding:8px 12px;border:1px solid var(--ep-line);border-radius:9px;background:color-mix(in srgb,var(--ep-ink) 3%,transparent);color:var(--ep-ink);font-size:13px;line-height:1.58;}
.kp-ed-details{margin-top:8px;border-top:1px dashed var(--ep-line);padding-top:8px;font-size:12.5px;color:var(--ep-quiet);}
.kp-ed-details summary{cursor:pointer;font-weight:600;color:var(--ep-spot);}
.kp-pending{display:inline-block;padding:1px 6px;border:1px dashed var(--ep-spot);border-radius:4px;font-size:10.5px;color:var(--ep-spot);}
.kp-pending-bar{margin-top:8px;padding:6px 10px;border-top:1px dashed var(--ep-spot);font-size:11.5px;color:var(--ep-spot);letter-spacing:.04em;}
.kp-ing-list{list-style:none;margin:6px 0;padding:0;border-top:1px solid var(--ep-line);border-bottom:1px solid var(--ep-line);}
.kp-ing-row{padding:8px 0;border-bottom:1px solid var(--ep-line);}
.kp-ing-row:last-child{border-bottom:0;}
.kp-ing-main{display:flex;justify-content:space-between;align-items:baseline;gap:10px;}
.kp-ing-w{font-size:10.5px;font-weight:600;padding:1px 7px;border:1px solid var(--ep-line);border-radius:99px;color:var(--ep-quiet);}
.kp-ing-w[data-w="main"]{border-color:var(--ep-spot);color:var(--ep-spot);}
.kp-ing-note{margin-top:4px;font-size:12px;line-height:1.52;color:var(--ep-quiet);}
.kp-ing-allergen{margin-top:8px;padding:9px 12px;border-radius:9px;border:1px solid color-mix(in srgb,var(--ep-spot) 28%,var(--ep-line));background:color-mix(in srgb,var(--ep-spot) 8%,transparent);font-size:12.5px;line-height:1.52;}
.kp-cut-box{position:relative;display:flex;flex-direction:column;gap:12px;padding:14px;border:1px solid var(--ep-line);border-radius:10px;background:color-mix(in srgb,var(--ep-ink) 2%,transparent);}
.kp-cut-dropped small,.kp-cut-kept small{display:block;font-size:10.5px;color:var(--ep-quiet);margin-bottom:6px;letter-spacing:.05em;}
.kp-cut-dropped{padding-right:34px;}
.kp-cut-drop{display:inline-block;margin:0 6px 6px 0;padding:3px 9px;border-radius:6px;text-decoration:line-through;border:1px dashed var(--ep-line);color:var(--ep-quiet);font-size:12px;line-height:1.35;}
.kp-cut-kept{padding-top:10px;border-top:1px dashed var(--ep-line);}
.kp-cut-kept strong{display:block;font-size:16px;line-height:1.45;font-family:var(--serif,Georgia,serif);color:var(--ep-ink);}
.kp-cut-hole{position:absolute;top:12px;right:12px;width:22px;height:22px;border-radius:50%;border:1.5px solid var(--ep-spot);background:transparent;}
.kp-app-tracks{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.kp-app-track{padding:10px 12px;border:1px solid var(--ep-line);border-radius:9px;}
.kp-app-track.is-ai{border-color:color-mix(in srgb,var(--ep-spot) 44%,var(--ep-line));}
.kp-app-track b{display:block;font-size:10.5px;color:var(--ep-quiet);margin-bottom:4px;}
.kp-app-track p{margin:0;font-size:12.8px;line-height:1.52;}
.kp-app-split{display:flex;flex-direction:column;gap:6px;margin-top:8px;font-size:12px;}
.kp-app-echo{color:var(--ep-quiet);opacity:.78;}
.kp-app-fresh{color:var(--ep-ink);font-weight:560;}
.kp-app-echo em,.kp-app-fresh em{font-style:normal;font-size:10.5px;color:var(--ep-spot);margin-right:6px;}
.kp-cred-list{list-style:none;margin:6px 0;padding:0;display:flex;flex-direction:column;gap:8px;text-align:center;}
.kp-cred-list li{display:flex;flex-direction:column;gap:2px;}
.kp-cred-role{font-size:10.5px;letter-spacing:.08em;color:var(--ep-quiet);text-transform:uppercase;}
.kp-cred-name{font-size:15px;font-family:var(--serif,Georgia,serif);color:var(--ep-ink);}
.kp-cred-q{font-size:11.5px;color:var(--ep-quiet);}
.kp-cred-coda{margin:8px 0 0;text-align:center;font-size:12px;color:var(--ep-spot);}
.kp-dom-row{list-style:none;margin:6px 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;}
.kp-dom-tile{padding:11px 12px;border:1px solid var(--ep-line);border-radius:10px;display:flex;flex-direction:column;gap:4px;background:color-mix(in srgb,var(--ep-ink) 2%,transparent);}
.kp-dom-tile.is-tipped{border-color:color-mix(in srgb,var(--ep-spot) 45%,var(--ep-line));background:color-mix(in srgb,var(--ep-spot) 5%,var(--ep-paper));}
.kp-dom-num{font-family:ui-monospace,Menlo,monospace;font-size:10.5px;color:var(--ep-spot);font-weight:600;letter-spacing:.04em;}
.kp-dom-tile b,.kp-dom-tile strong{font-size:13px;color:var(--ep-ink);line-height:1.35;}
.kp-dom-tile small{font-size:11.8px;color:var(--ep-quiet);line-height:1.48;}
.kp-dom-tile em{font-size:11px;color:var(--ep-quiet);font-style:normal;}
.kp-vol-hub{display:inline-block;margin:4px 0 8px;padding:5px 12px;border:1px solid var(--ep-spot);border-radius:99px;font-size:16px;font-family:var(--serif,Georgia,serif);color:var(--ep-ink);}
.kp-vol-list{display:flex;flex-direction:column;gap:8px;}
.kp-vol-item{display:flex;gap:10px;padding:9px 11px;border:1px solid var(--ep-line);border-radius:9px;}
.kp-vol-idx{width:22px;height:22px;flex-shrink:0;border-radius:50%;border:1px solid var(--ep-spot);color:var(--ep-spot);display:grid;place-items:center;font-size:10.5px;font-weight:600;}
.kp-vol-item p{margin:3px 0;font-size:12.5px;line-height:1.5;}
.kp-vol-item em{display:block;font-size:11.5px;color:var(--ep-quiet);}
.kp-vol-mis{display:block;margin-top:3px;font-size:11px;color:var(--ep-spot);}
.kp-echo-pair{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:stretch;}
.kp-echo-node{padding:10px 12px;border:1px solid var(--ep-line);border-radius:9px;}
.kp-echo-node.is-pending{border-style:dashed;border-color:var(--ep-spot);}
.kp-echo-node small{display:block;font-size:10.5px;color:var(--ep-quiet);margin-bottom:4px;}
.kp-echo-node p{margin:0;font-size:12.8px;line-height:1.52;}
.kp-echo-seam{align-self:center;color:var(--ep-spot);font-weight:700;font-size:11px;letter-spacing:.08em;}
.kp-poem-sheet{padding:14px 16px;border:1px solid var(--ep-line);border-radius:10px;background:color-mix(in srgb,var(--ep-ink) 3%,transparent);}
.kp-poem-line{margin:5px 0;font-family:var(--serif,Georgia,serif);font-size:16.5px;line-height:1.68;color:var(--ep-ink);}
.kp-poem-foot{margin-top:6px;font-size:10.5px;color:var(--ep-quiet);letter-spacing:.04em;}
.kp-wx-card{display:flex;flex-direction:column;gap:8px;}
.kp-wx-forecast{margin:0 0 8px;font-size:13px;line-height:1.58;color:var(--ep-quiet);}
.kp-wx-frame{border:1px solid var(--ep-line);border-radius:9px;padding:8px;background:var(--ep-paper);}
.kp-wx-svg{display:block;width:100%;height:auto;}
.kp-wx-grid path{stroke:var(--ep-grid);stroke-width:1;fill:none;}
.kp-wx-iso path{stroke:var(--ep-grid);stroke-width:1.1;stroke-dasharray:4 6;fill:none;}
.kp-wx-path{stroke:var(--ep-ink);stroke-width:2;fill:none;}
.kp-wx-path.is-pending,.kp-wx-tail{stroke:var(--ep-spot);stroke-width:1.5;stroke-dasharray:4 6;fill:none;}
.kp-wx-pin{fill:var(--ep-paper);stroke:var(--ep-ink);stroke-width:1.5;}
.kp-wx-pin-t{fill:var(--ep-ink);font-size:12px;font-weight:700;}
.kp-wx-sym-hl{fill:var(--ep-ink);font-size:21px;font-weight:700;font-family:var(--serif,Georgia,serif);}
.kp-wx-sym-line{stroke:var(--ep-ink);stroke-width:2;fill:none;}
.kp-wx-sym-fill{fill:var(--ep-spot);}
.kp-wx-sym-rain{stroke:var(--ep-quiet);stroke-width:1.5;stroke-linecap:round;fill:none;}
.kp-wx-sym-sun{stroke:var(--ep-spot);stroke-width:1.8;fill:none;}
.kp-wx-notes{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;}
.kp-wx-note{padding-top:8px;border-top:1px solid var(--ep-line);}
.kp-wx-note-h{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:4px;}
.kp-wx-badge{width:20px;height:20px;border-radius:50%;border:1px solid var(--ep-spot);color:var(--ep-spot);display:grid;place-items:center;font-size:10.5px;font-weight:700;}
.kp-wx-note-h small{color:var(--ep-quiet);font-size:11px;}
.kp-wx-note blockquote{margin:4px 0;font-family:var(--serif,Georgia,serif);font-size:13px;color:var(--ep-ink);}
.kp-wx-note p{margin:2px 0 0;font-size:12px;line-height:1.5;color:var(--ep-quiet);}
.kp-pl-summary{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px;font-size:11.5px;color:var(--ep-quiet);}
.kp-pl-summary span{padding:2px 8px;border:1px solid var(--ep-line);border-radius:999px;background:color-mix(in srgb,var(--ep-ink) 4%,var(--ep-paper));}
.kp-pl-summary b{color:var(--ep-ink);margin-left:3px;}
.kp-pl-wrap,.kp-mx-wrap{overflow-x:auto;}
.kp-pl-table,.kp-mx-table{width:100%;border-collapse:separate;border-spacing:5px;font-size:12px;}
.kp-pl-table th,.kp-mx-table th{font-size:11px;font-weight:600;color:var(--ep-quiet);text-align:left;padding:5px 6px;}
.kp-pl-table td,.kp-mx-table td{padding:7px 8px;border:1px solid var(--ep-line);border-radius:8px;background:color-mix(in srgb,var(--ep-ink) 3%,var(--ep-paper));vertical-align:top;color:var(--ep-ink);line-height:1.45;}
.kp-pl-table td small{display:block;font-size:10.5px;color:var(--ep-quiet);}
.kp-pl-claim{font-weight:600;min-width:96px;}
.kp-pl-stamp{display:inline-block;font-size:10.5px;font-weight:700;padding:1px 6px;border-radius:4px;border:1px solid currentColor;white-space:nowrap;}
.kp-pl-stamp.is-done{color:var(--ep-jade);}
.kp-pl-stamp.is-shift{color:var(--ep-gold);}
.kp-pl-stamp.is-hold{color:var(--ep-quiet);}
.kp-pl-stamp.is-open{color:var(--ep-spot);}
.kp-mx-table th.is-picked,.kp-mx-table td.is-picked{border:1px solid var(--ep-spot);background:color-mix(in srgb,var(--ep-spot) 9%,var(--ep-paper));border-radius:8px;}
.kp-mx-rh{width:88px;color:var(--ep-quiet);}
.kp-mx-sup{color:var(--ep-spot);font-weight:700;font-size:10px;}
.kp-mx-notes{margin:8px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--ep-quiet);}
.kp-mx-notes li b{color:var(--ep-ink);}
.kp-ev-grid,.kp-mn-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start;}
.kp-ev-col{font-size:10.5px;letter-spacing:.06em;color:var(--ep-quiet);margin-bottom:6px;font-weight:600;}
.kp-ev-claim{padding:8px 10px;border:1px solid var(--ep-line);border-radius:8px;margin-bottom:7px;background:color-mix(in srgb,var(--ep-ink) 3%,var(--ep-paper));}
.kp-ev-claim p{margin:0 0 4px;font-size:12.8px;font-weight:500;color:var(--ep-ink);}
.kp-ev-meta{display:flex;flex-wrap:wrap;gap:5px;align-items:center;}
.kp-ev-cnt{font-size:10.5px;padding:1px 7px;border-radius:999px;background:color-mix(in srgb,var(--ep-ink) 7%,transparent);color:var(--ep-quiet);}
.kp-ev-ref{font-size:10.5px;font-weight:700;color:var(--ep-spot);}
.kp-ev-srcs{display:flex;flex-direction:column;gap:6px;}
.kp-ev-src{padding:8px 10px;border:1px solid var(--ep-line);border-radius:8px;font-size:12px;color:var(--ep-ink);background:var(--ep-paper);}
.kp-ev-src-h{display:flex;gap:6px;font-size:10.5px;color:var(--ep-quiet);margin-bottom:2px;}
.kp-ev-src p{margin:0;line-height:1.48;}
.kp-cd-grid{display:grid;grid-template-columns:220px 1fr;gap:14px;align-items:center;}
.kp-cd-svg{display:block;width:100%;max-width:220px;height:auto;margin:0 auto;}
.kp-cd-core{fill:color-mix(in srgb,var(--ep-ink) 5%,var(--ep-paper));stroke:var(--ep-line);stroke-width:1;}
.kp-cd-slice{fill:var(--ep-spot);}
.kp-cd-lbl{fill:var(--ep-quiet);font-size:10.5px;}
.kp-cd-mid{fill:var(--ep-ink);font-family:var(--serif,Georgia,serif);font-size:19px;font-weight:700;}
.kp-cd-sub{fill:var(--ep-quiet);font-size:11px;}
.kp-cd-spots{display:flex;flex-direction:column;gap:7px;}
.kp-cd-spot{padding:8px 10px;border:1px solid var(--ep-line);border-radius:8px;font-size:12px;background:color-mix(in srgb,var(--ep-ink) 2%,transparent);}
.kp-cd-spot blockquote{margin:3px 0;font-family:var(--serif,Georgia,serif);font-size:13px;color:var(--ep-ink);}
.kp-cd-spot p{margin:0;color:var(--ep-quiet);}
.kp-pal-all{display:flex;flex-direction:column;gap:8px;}
.kp-pal-sheet{padding:10px 12px;border:1px solid var(--ep-line);border-radius:8px;background:color-mix(in srgb,var(--ep-ink) 3%,var(--ep-paper));}
.kp-pal-meta{display:flex;justify-content:space-between;font-size:10.5px;color:var(--ep-quiet);margin-bottom:4px;}
.kp-pal-text{margin:0;font-family:var(--serif,Georgia,serif);font-size:14px;line-height:1.68;color:var(--ep-ink);}
.kp-pal-del{text-decoration:line-through;color:var(--ep-quiet);background:color-mix(in srgb,var(--ep-ink) 8%,transparent);padding:0 2px;border-radius:3px;}
.kp-pal-ins{color:var(--ep-spot);background:color-mix(in srgb,var(--ep-spot) 12%,transparent);border-bottom:1.5px solid var(--ep-spot);padding:0 2px;border-radius:3px;}
.kp-mn-text{margin:0;padding:11px 13px;border:1px solid var(--ep-line);border-radius:9px;font-family:var(--serif,Georgia,serif);font-size:13.8px;line-height:1.78;color:var(--ep-ink);background:color-mix(in srgb,var(--ep-ink) 3%,var(--ep-paper));}
.kp-mn-notes{display:flex;flex-direction:column;gap:7px;}
.kp-mn-note{padding:8px 10px;border:1px solid var(--ep-line);border-radius:8px;font-size:12px;color:var(--ep-ink);background:var(--ep-paper);}
.kp-mn-note b{display:block;font-size:10.5px;color:var(--ep-spot);margin-bottom:2px;}
.kp-mn-note p{margin:0;line-height:1.48;}
.kp-mn-note small{color:var(--ep-quiet);}
.kp-mn-alt{margin-top:5px;padding-top:5px;border-top:1px dashed var(--ep-line);color:var(--ep-quiet);font-size:11.5px;}
.kp-portrait{box-sizing:border-box;min-width:0;max-width:100%;position:relative;margin:8px 0;padding:20px 22px;border-radius:14px;background:#fcf9f2;color:#2a241e;border:1px solid rgba(112,57,25,.20);}
.kp-portrait-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:12px;}
.kp-portrait-kicker{font-size:11px;font-weight:700;letter-spacing:.08em;color:#a1412a;display:flex;align-items:center;flex-wrap:wrap;gap:6px;}
.kp-portrait-tag{padding:2px 8px;border-radius:999px;border:1px solid rgba(161,65,42,.36);background:rgba(161,65,42,.08);font-weight:600;letter-spacing:.03em;font-size:10px;}
.kp-portrait-inspired{font-size:10.5px;color:#786450;}
.kp-portrait-body{display:grid;grid-template-columns:1fr;gap:14px;align-items:start;}
.kp-portrait-body.has-svg{grid-template-columns:minmax(120px,168px) minmax(0,1fr);}
.kp-portrait-prose{min-width:0;}
.kp-portrait-svg{margin:0;padding:10px;border-radius:10px;border:1px dashed rgba(112,57,25,.26);background:rgba(255,252,243,.85);color:#2a241e;display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;}
.kp-portrait-svg svg{display:block;width:100%;height:auto;max-height:152px;}
.kp-portrait-h{margin:0 0 8px;font-family:var(--serif,Georgia,serif);font-size:18px;line-height:1.35;color:#2a241e;}
.kp-portrait-text{font-family:var(--serif,Georgia,serif);font-size:14px;line-height:1.82;color:#2a241e;}
.kp-portrait-text p{margin:0 0 8px;}.kp-portrait-text p:last-child{margin-bottom:0;}
.kp-portrait-ev{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}
.kp-portrait-ev span{font-size:11.5px;color:#6c5c4c;background:rgba(161,65,42,.06);border:1px solid rgba(161,65,42,.20);padding:2px 8px;border-radius:6px;}
.kp-portrait-sign{margin-top:10px;text-align:right;font-family:var(--serif,Georgia,serif);font-size:13px;font-weight:600;color:#a1412a;}
.kp-portrait-msg{margin-top:14px;padding:12px 14px;border-radius:10px;border:1px dashed rgba(161,65,42,.36);background:rgba(246,240,229,.78);}
.kp-portrait-msg-k{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px;margin-bottom:5px;font-size:10.5px;color:#786450;}
.kp-portrait-msg-k b{color:#a1412a;letter-spacing:.04em;}
.kp-portrait-msg p{margin:0;font-family:var(--serif,Georgia,serif);font-size:13.5px;line-height:1.7;color:#2a241e;white-space:pre-line;}
.kp-colophon{text-align:left;margin-top:14px;padding-top:12px;border-top:1px dashed rgba(112,57,25,.24);font-size:11px;color:#6c5c4c;}
.kp-colo-head{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;font-weight:650;letter-spacing:.05em;color:#4a3d31;}
.kp-colo-head small{font-weight:400;letter-spacing:0;color:#786450;}
.kp-colo-grid{margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:5px 12px;}
.kp-colo-grid div{display:flex;flex-direction:column;gap:1px;min-width:0;}
.kp-colo-grid dt{font-size:10px;color:#827262;letter-spacing:.03em;}
.kp-colo-grid dd{margin:0;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:11px;color:#2a241e;overflow-wrap:anywhere;}
.kp-colo-part{margin-top:8px;padding-top:7px;border-top:1px solid rgba(112,57,25,.12);display:flex;flex-wrap:wrap;align-items:center;gap:5px;}
.kp-colo-part>span{font-size:10.5px;color:#786450;}
.kp-colo-tags{display:flex;flex-wrap:wrap;gap:4px;}
.kp-colo-tags em{font-style:normal;font-size:10.5px;padding:1px 7px;border-radius:999px;border:1px solid rgba(112,57,25,.2);background:rgba(255,252,243,.9);color:#3a2f26;}
.kp-memo{box-sizing:border-box;min-width:0;max-width:720px;width:100%;position:relative;margin:10px auto 4px;padding:18px 20px;border-radius:14px;background:#fdf6e7;color:#33261d;border:1px solid rgba(146,101,44,.28);}
.kp-memo-clip{position:absolute;top:-10px;right:18px;width:16px;height:30px;color:#8c6a4a;opacity:.7;pointer-events:none;}
.kp-memo-kicker{font-size:10.5px;font-weight:700;letter-spacing:.08em;color:#a1412a;margin-bottom:5px;}
.kp-memo-h{margin:0 0 6px;font-family:var(--serif,Georgia,serif);font-size:16px;color:#2a2018;}
.kp-memo-text{font-family:var(--serif,Georgia,serif);font-size:14px;line-height:1.78;color:#33261d;}
.kp-memo-text p{margin:0 0 7px;}.kp-memo-text p:last-child{margin-bottom:0;}
.kp-memo-moment{margin-top:10px;padding:9px 11px;border-radius:8px;background:rgba(161,65,42,.06);border:1px solid rgba(146,101,44,.20);}
.kp-memo-mk{display:block;font-size:10.5px;color:#a1412a;font-weight:600;margin-bottom:3px;}
.kp-memo-moment blockquote{margin:0;font-family:var(--serif,Georgia,serif);font-size:13px;line-height:1.58;color:#2a2018;}
.kp-memo-moment small{display:block;margin-top:3px;font-size:10.5px;color:#786450;}
.kp-memo-sign{margin-top:10px;text-align:right;font-family:var(--serif,Georgia,serif);font-size:13px;color:#786450;}
@media (prefers-color-scheme:dark){
  .kp-portrait{background:color-mix(in srgb,var(--card) 94%,#1c1915);color:var(--ink);border-color:var(--line);}
  .kp-portrait-h,.kp-portrait-text,.kp-portrait-msg p,.kp-colo-grid dd{color:var(--ink);}
  .kp-portrait-kicker,.kp-portrait-sign,.kp-portrait-msg-k b,.kp-memo-kicker,.kp-memo-mk{color:var(--ac);}
  .kp-portrait-tag{border-color:color-mix(in srgb,var(--ac) 38%,transparent);background:color-mix(in srgb,var(--ac) 12%,transparent);}
  .kp-portrait-inspired,.kp-portrait-ev span,.kp-portrait-msg-k,.kp-colophon,.kp-colo-head small,.kp-colo-grid dt,.kp-colo-part>span,.kp-memo-sign,.kp-memo-moment small{color:var(--sub);}
  .kp-colo-head,.kp-colo-tags em{color:var(--ink);}
  .kp-portrait-svg{background:color-mix(in srgb,var(--paper,var(--bg)) 60%,transparent);border-color:var(--line);color:var(--ink);}
  .kp-portrait-ev span{background:color-mix(in srgb,var(--ac) 10%,transparent);border-color:color-mix(in srgb,var(--ac) 26%,transparent);}
  .kp-portrait-msg{background:color-mix(in srgb,var(--paper,var(--bg)) 50%,transparent);border-color:color-mix(in srgb,var(--ac) 30%,transparent);}
  .kp-colophon{border-top-color:var(--line);}
  .kp-colo-part{border-top-color:var(--line);}
  .kp-colo-tags em{background:color-mix(in srgb,var(--paper,var(--bg)) 50%,transparent);border-color:var(--line);}
  .kp-memo{background:color-mix(in srgb,var(--card) 92%,#1f1a12);color:var(--ink);border-color:color-mix(in srgb,var(--gold,#caa463) 28%,var(--line));}
  .kp-memo-h,.kp-memo-text,.kp-memo-moment blockquote{color:var(--ink);}
  .kp-memo-moment{background:color-mix(in srgb,var(--ac) 10%,transparent);border-color:color-mix(in srgb,var(--gold,#caa463) 24%,var(--line));}
}
[data-theme="dark"] .kp-portrait{background:color-mix(in srgb,var(--card) 94%,#1c1915);color:var(--ink);border-color:var(--line);}
[data-theme="dark"] .kp-portrait-h,[data-theme="dark"] .kp-portrait-text,[data-theme="dark"] .kp-portrait-msg p,[data-theme="dark"] .kp-colo-grid dd,[data-theme="dark"] .kp-colo-head,[data-theme="dark"] .kp-colo-tags em{color:var(--ink);}
[data-theme="dark"] .kp-portrait-kicker,[data-theme="dark"] .kp-portrait-sign,[data-theme="dark"] .kp-portrait-msg-k b,[data-theme="dark"] .kp-memo-kicker,[data-theme="dark"] .kp-memo-mk{color:var(--ac);}
[data-theme="dark"] .kp-portrait-tag{border-color:color-mix(in srgb,var(--ac) 38%,transparent);background:color-mix(in srgb,var(--ac) 12%,transparent);}
[data-theme="dark"] .kp-portrait-inspired,[data-theme="dark"] .kp-portrait-ev span,[data-theme="dark"] .kp-portrait-msg-k,[data-theme="dark"] .kp-colophon,[data-theme="dark"] .kp-colo-head small,[data-theme="dark"] .kp-colo-grid dt,[data-theme="dark"] .kp-colo-part>span,[data-theme="dark"] .kp-memo-sign,[data-theme="dark"] .kp-memo-moment small{color:var(--sub);}
[data-theme="dark"] .kp-portrait-svg{background:color-mix(in srgb,var(--paper,var(--bg)) 60%,transparent);border-color:var(--line);color:var(--ink);}
[data-theme="dark"] .kp-portrait-ev span{background:color-mix(in srgb,var(--ac) 10%,transparent);border-color:color-mix(in srgb,var(--ac) 26%,transparent);}
[data-theme="dark"] .kp-portrait-msg{background:color-mix(in srgb,var(--paper,var(--bg)) 50%,transparent);border-color:color-mix(in srgb,var(--ac) 30%,transparent);}
[data-theme="dark"] .kp-colophon,[data-theme="dark"] .kp-colo-part{border-top-color:var(--line);}
[data-theme="dark"] .kp-colo-tags em{background:color-mix(in srgb,var(--paper,var(--bg)) 50%,transparent);border-color:var(--line);}
[data-theme="dark"] .kp-memo{background:color-mix(in srgb,var(--card) 92%,#1f1a12);color:var(--ink);border-color:color-mix(in srgb,var(--gold,#caa463) 28%,var(--line));}
[data-theme="dark"] .kp-memo-h,[data-theme="dark"] .kp-memo-text,[data-theme="dark"] .kp-memo-moment blockquote{color:var(--ink);}
[data-theme="dark"] .kp-memo-moment{background:color-mix(in srgb,var(--ac) 10%,transparent);border-color:color-mix(in srgb,var(--gold,#caa463) 24%,var(--line));}
[data-theme="light"] .kp-wrap{--ep-paper:color-mix(in srgb,var(--card) 94%,var(--bg,var(--paper)));--ep-ink:var(--ink);--ep-quiet:var(--sub);--ep-spot:var(--ac);--ep-line:var(--line);--ep-grid:color-mix(in srgb,var(--ink) 12%,transparent);--ep-jade:var(--gain,#3c6957);--ep-gold:var(--gold,#8a682e);}
[data-theme="light"] .kp-portrait{background:#fcf9f2;color:#2a241e;border-color:rgba(112,57,25,.20);}
[data-theme="light"] .kp-portrait-h,[data-theme="light"] .kp-portrait-text,[data-theme="light"] .kp-portrait-msg p,[data-theme="light"] .kp-colo-grid dd,[data-theme="light"] .kp-colo-head,[data-theme="light"] .kp-colo-tags em{color:#2a241e;}
[data-theme="light"] .kp-portrait-kicker,[data-theme="light"] .kp-portrait-sign,[data-theme="light"] .kp-portrait-msg-k b,[data-theme="light"] .kp-memo-kicker,[data-theme="light"] .kp-memo-mk{color:#a1412a;}
[data-theme="light"] .kp-portrait-tag{border-color:rgba(161,65,42,.36);background:rgba(161,65,42,.08);}
[data-theme="light"] .kp-portrait-inspired,[data-theme="light"] .kp-portrait-ev span,[data-theme="light"] .kp-portrait-msg-k,[data-theme="light"] .kp-colophon,[data-theme="light"] .kp-colo-head small,[data-theme="light"] .kp-colo-grid dt,[data-theme="light"] .kp-colo-part>span,[data-theme="light"] .kp-memo-sign,[data-theme="light"] .kp-memo-moment small{color:#786450;}
[data-theme="light"] .kp-portrait-svg{background:rgba(255,252,243,.85);border-color:rgba(112,57,25,.26);color:#2a241e;}
[data-theme="light"] .kp-portrait-ev span{background:rgba(161,65,42,.06);border-color:rgba(161,65,42,.20);}
[data-theme="light"] .kp-portrait-msg{background:rgba(246,240,229,.78);border-color:rgba(161,65,42,.36);}
[data-theme="light"] .kp-colophon,[data-theme="light"] .kp-colo-part{border-top-color:rgba(112,57,25,.20);}
[data-theme="light"] .kp-colo-tags em{background:rgba(255,252,243,.9);border-color:rgba(112,57,25,.2);}
[data-theme="light"] .kp-memo{background:#fdf6e7;color:#33261d;border-color:rgba(146,101,44,.28);}
[data-theme="light"] .kp-memo-h,[data-theme="light"] .kp-memo-text,[data-theme="light"] .kp-memo-moment blockquote{color:#2a2018;}
[data-theme="light"] .kp-memo-moment{background:rgba(161,65,42,.06);border-color:rgba(146,101,44,.20);}
.mel-page .kp-taste-grid,.mel-page .kp-ev-grid,.mel-page .kp-mn-grid,.mel-page .kp-wx-notes,.mel-page .kp-app-tracks,.mel-page .kp-cd-grid{grid-template-columns:1fr;}
.mel-page .kp-portrait-body.has-svg{grid-template-columns:1fr;}
.mel-page .kp-portrait-svg{width:112px;margin:0 auto;}
.mel-page .kp-echo-pair{grid-template-columns:1fr;}
.mel-page .kp-echo-seam{text-align:center;}
.mel-page .kp-memo-clip{display:none;}
.mel-page .kp-portrait{margin:0;padding:15px 16px;}
.mel-page .kp-memo{margin:0;padding:14px 16px;}
.mel-page .kp-taste{padding:14px 15px;}
.mel-page .kp-card{padding:14px 15px;}
.mel-page .kp-cols2{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}
.mel-page .kp-grid>.kp-card{grid-column:span 12;}
.mel-page .kp-layout-masonry{columns:1;}
@media (max-width:520px){
  .kp-taste-grid,.kp-ev-grid,.kp-mn-grid,.kp-wx-notes,.kp-app-tracks,.kp-cd-grid,.kp-portrait-body.has-svg,.kp-echo-pair{grid-template-columns:1fr;}
  .kp-grid>.kp-card{grid-column:span 12;}
  .kp-layout-masonry{columns:1;}
}
`;
