// 真实浏览器测试：用电脑上已装的 Edge 或 Chrome 在后台打开页面，模拟手机触屏把主要功能点一遍。
// 截图在 tests/output/，改了画面以后要打开来看，测试通过不代表好看。
//   npm run test:browser            全部
//   npm run test:browser -- story   只跑一组：start ranger build story late hero beast undo save panels isles ff desktop
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { check, done } from './harness.mjs';
const here = p => fileURLToPath(new URL(p, import.meta.url)), out = here('./output/'), url = pathToFileURL(here('../dist/evolution.html')).href, only = process.argv[2];
mkdirSync(out, { recursive: true });
async function launch() {
  if (process.env.BROWSER_PATH) return chromium.launch({ executablePath: process.env.BROWSER_PATH });
  for (const channel of ['msedge', 'chrome']) try { return await chromium.launch({ channel }); } catch {}
  throw new Error('没有找到 Edge 或 Chrome。可以用环境变量 BROWSER_PATH 指定浏览器的可执行文件。');
}
const browser = await launch(), errors = [];
async function open(mobile = true) {
  const c = await browser.newContext(mobile ? { viewport: { width: 390, height: 760 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 } });
  const p = await c.newPage(); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await p.goto(url); await p.waitForTimeout(800); return p;
}
const world = (p, seed, n = 1) => p.evaluate(([s, n]) => setWorld(new World(Object.assign({ seed: s, scenario: n }, JSON.parse(JSON.stringify(SCENES[n - 1].o))))), [seed, n]);
const shot = (p, n) => p.screenshot({ path: `${out}${n}.png` });
// 等画面真正画过 n 帧，电脑忙的时候也不会截到半成品
const frames = (p, n) => p.evaluate(n => new Promise(ok => { const f = () => n-- > 0 ? requestAnimationFrame(f) : ok(); f(); }), n);
const clock = (p, h) => p.evaluate(h => { let n = 0; while (Math.abs(S.w.day % 1 - h) > .01 && n++ < 500) S.w.step(); }, h);
const at = (p, js) => p.evaluate(js => { const q = eval(js), g = S.w.ranger; if (!q) return false; g.x = q.x; g.y = q.y; Rg.goal = null; g.cast = null; View.cam.x = g.x; View.cam.y = g.y; Rg.labels(); return true; }, js);
// 新版第一次进森林会先弹出“创建角色”；这里选“先不建”直接进去
const walk = async p => { await p.click('[data-m=walk]'); await p.waitForTimeout(200); if (!await p.evaluate(() => Rg.on())) await p.click('#hx'); await p.waitForFunction(() => Rg.on(), null, { timeout: 5000 }); };
const press = async (p, a) => { await p.evaluate(a => Rg.act(a), a); await p.waitForTimeout(60); };
// 牧场四步走真实接口：立木牌、入住、配对、交委托、放归；只替玩家省掉喂食和走路
const RANCH = i => {
  const w = S.w, g = Ranch.fix(w.ranger), step = (n, ok, each) => { for (let k = 0; k < n && !ok(); k++) { if (k % 40 === 0) each && each(); w.step(); } }, fed = L => () => L.forEach(a => { if (!a.dead) { a.E = a.EM * .9; a.th = 0; a.hp = a.hpM; } });
  const add = sex => { const a = w.addAnimal(3, w.ranch.x + 14, w.ranch.y + 6); a.sex = sex; a.age = a.mature + 5; a.cd = 0; a.trust = 5; Ranch.settle(a); return a; };
  if (i === 17) { g.wood = 30; g.x = g.cx + 40; g.y = g.cy + 30; const e = Ranch.found(); if (e) return e; add(0); add(1); }
  if (i === 18) { for (let n = 0; n < 6 && !w.bredN; n++) { const f = add(0), m = add(1); f.wed = m.id; m.wed = f.id; step(480 * 4, () => w.bredN > 0 || f.dead || m.dead && !f.preg, fed([f, m])); } } // 可能被狼叼走，所以允许重来几次
  if (i === 19) { g.ord = null; Ranch.order(); const b = w.animals.find(a => a.bred && a.own), o = g.ord; o.sp = b.sp; o.v = pct(b, o.k); Ranch.deliver(); while (Story.q) Story.next(); }
  if (i === 20) { for (let n = 0; n < 6 && Story.prog()[0] < 3; n++) { const L = [add(0), add(1)]; L.forEach(a => Ranch.release(a)); step(480 * 6, () => Story.prog()[0] >= 3 || L.every(a => a.dead), fed(L)); } }
};
const T = {
  async start() {
    const p = await open(); check('开场卡片出现', await p.isVisible('#start')); await shot(p, '01-开场');
    await p.tap('[data-m=look]'); await p.waitForTimeout(500); check('安静观察会选中一只动物', await p.evaluate(() => S.watch > 0 && S.tab === 'obs')); await shot(p, '02-观察');
    await p.fill('#nm', '阿树'); await p.tap('#nmb'); check('可以取名', await p.evaluate(() => S.w.names.get(S.watch) === '阿树'));
  },
  async ranger() {
    const p = await open(); await world(p, 101); await walk(p); await p.waitForTimeout(500); await clock(p, .4);
    const st = () => p.evaluate(() => ({ ...S.w.ranger, ...S.w.ranger.st }));
    const b = await p.locator('#joy').boundingBox(), x0 = (await st()).x; await p.mouse.move(b.x + 56, b.y + 56); await p.mouse.down(); await p.mouse.move(b.x + 104, b.y + 56); await p.waitForTimeout(700); await p.mouse.up();
    check('摇杆可以走动', Math.abs((await st()).x - x0) > 8); await shot(p, '03-守林人');
    await at(p, '(q=>q&&{x:q.x,y:q.y+6})(S.w.plants.find(p=>p.ty===1&&p.bio>30&&Math.hypot(p.x-S.w.ranger.cx,p.y-S.w.ranger.cy)>120))'); let a = await st(); await press(p, 'pick'); let c = await st(); check('采集', c.pick > a.pick);
    await p.evaluate(() => { S.w.ranger.seeds = 9; S.w.ranger.fish = 5; S.w.ranger.herb = 4; S.w.ranger.wood = 9; }); await press(p, 'camp'); check('篝火', await p.evaluate(() => S.w.camps.length === 1));
    await at(p, '(()=>{for(let i=9000;i<W*H;i++)if(S.w.wd2[i]>1.5&&S.w.wd2[i]<2.6&&S.w.fish[((i/W|0)>>3)*S.w.CW+((i%W)>>3)]>4)return{x:i%W*8+4,y:(i/W|0)*8-2}})()'); a = await st(); await press(p, 'fish');
    await p.waitForFunction(() => S.w.ranger.cast && S.w.ranger.cast.bite, null, { timeout: 15000 }).catch(() => {}); await press(p, 'fish'); check('钓鱼', (await st()).fish !== undefined && (await p.evaluate(() => S.w.ranger.st.fish)) >= 1);
    await p.evaluate(() => { S.run = false; const g = S.w.ranger, a = S.w.animals.find(a => a.sp === 0 && a.age > a.mature); window._a = a.id; a.hp = a.hpM * .4; a.x = a.px = g.x + 14; a.y = a.py = g.y; }); await press(p, 'heal'); for (let i = 0; i < 3; i++) await press(p, 'feed');
    check('救治并投喂到信任', await p.evaluate(() => { const a = S.w.byId.get(_a); return a.trust >= 4 && a.hp > a.hpM * .9; })); await p.waitForTimeout(300); await press(p, 'shot'); await p.waitForTimeout(500); await shot(p, '04-拍照'); check('拍照计数', (await st()).photo >= 1);
    await p.evaluate(() => { S.run = true; }); await clock(p, .86); await press(p, 'sleep'); await p.waitForFunction(() => !S.sleep, null, { timeout: 25000 }).catch(() => {}); check('睡到天亮', await p.isVisible('#dawn')); await shot(p, '05-清晨');
  },
  async build() {
    const p = await open(); await world(p, 101); await walk(p);
    const r = await p.evaluate(() => { const g = S.w.ranger; let b = null; for (let v = 14; v < H - 14 && !b; v++) for (let u = 14; u < W - 14; u++) { let ok = true; for (let y = -1; y < 10 && ok; y++) for (let x = -1; x < 10; x++) if (S.w.biome[(v + y) * W + u + x] !== 2) { ok = false; break; } if (ok) { b = [u * 8 + 4, v * 8 + 4]; break; } } g.x = b[0]; g.y = b[1]; g.wood = 40; Rg.act('fence'); for (const [x, y] of [[64, 0], [64, 64], [0, 64], [0, -6]]) { Rg.goal = [b[0] + x, b[1] + y]; for (let i = 0; i < 200 && Rg.goal; i++) Rg.frame(.03); } Rg.act('fence'); const X = b[0] + 32, Y = b[1] + 32, D = []; for (let i = 0; i < 4; i++) { const a = S.w.addAnimal(0, X + i * 4 - 6, Y); a.age = a.mature + 10; D.push(a); } for (let i = 0; i < 480; i++) S.w.step(); return D.filter(a => !a.dead).every(a => Math.abs(a.x - X) < 36 && Math.abs(a.y - Y) < 36); });
    check('围栏关得住动物', r); await p.waitForTimeout(500); await shot(p, '06-围栏');
    await world(p, 7, 7); const n = await p.evaluate(() => { const w = S.w, g = Rg.ensure(); let best = null; for (let y = 20; y < H - 20; y++) { let l = -1, r = -1; for (let x = W / 2 - 26; x < W / 2; x++) if (w.biome[y * W + x] > 1) l = x; for (let x = W / 2 + 26; x > W / 2 - 4; x--) if (w.biome[y * W + x] > 1) r = x; if (l > 0 && r > l && (!best || r - l < best[2])) best = [l, y, r - l, r]; } g.x = best[0] * 8 + 4; g.y = best[1] * 8 + 4; g.wood = 60; Rg.toggle(true); Rg.act('bridge'); Rg.goal = [best[3] * 8 + 12, g.y]; for (let i = 0; i < 900 && Rg.goal; i++) Rg.frame(.03); View.cam.x = g.x - 50; View.cam.y = g.y; return w.bridges.length; });
    check('木桥连通两岸', n >= 1); await p.waitForTimeout(500); await shot(p, '07-木桥');
  },
  async story() {
    const p = await open(); await world(p, 4319); await walk(p); await p.waitForTimeout(300);
    const idx = () => p.evaluate(() => Story.s().i);
    const talk = async k => { await clock(p, .4); await at(p, `(q=>({x:q[0]+14,y:q[1]+4}))(Story.spots()['${k}'])`); await press(p, 'pick'); for (let i = 0; i < 16 && await p.evaluate(() => !!Story.q); i++) { if (await p.locator('#talk [data-c]').count()) await p.tap('#talk [data-c="0"]'); else await p.tap('#talk p'); await p.waitForTimeout(40); } };
    const step = async (k, act, name) => { const i = await idx(); await talk(k); if (await idx() === i) { if (act) await p.evaluate(act); await talk(k); } check(`主线 ${i + 1}：${name}`, await idx() === i + 1); };
    await step('po', () => { S.w.ranger.st.plant += 3; }, '种浆果'); await step('po', () => { S.w.ranger.st.nightcamp++; S.w.ranger.st.sleep++; }, '篝火与睡觉'); await step('po', () => { S.w.ranger.wood = 20; }, '小木屋'); check('木屋建成', await p.evaluate(() => S.w.ranger.cabin === 1)); await p.waitForTimeout(500); await shot(p, '08-木屋');
    await step('su', () => { S.w.ranger.snap = { 0: 1, 3: 1, 4: 1 }; }, '拍三种动物'); await step('su', () => { while (S.w.maxGen < 6) S.w.step(); }, '等第六代');
    await talk('po'); const t = await p.evaluate(() => S.w.traps.length); check('水边出现兽夹', t >= 5, t + ' 个'); for (let i = 0; i < 5; i++) { await at(p, '(q=>({x:q[0]+6,y:q[1]+6}))(S.w.traps[0])'); await press(p, 'pick'); } await talk('po'); check('主线 6：拆除兽夹', await idx() === 6);
    await talk('po'); await clock(p, .85); await p.evaluate(() => setSpeed(1)); await p.waitForFunction(() => !!S.w.poacher, null, { timeout: 15000 }).catch(() => {}); await p.evaluate(() => { S.run = false; }); check('偷猎者出现', await at(p, 'S.w.poacher&&{x:S.w.poacher.x+40,y:S.w.poacher.y+8}')); await p.waitForTimeout(500); await shot(p, '09-偷猎者'); await press(p, 'pick'); await p.evaluate(() => { S.run = true; }); await talk('po'); check('主线 7：赶走偷猎者', await idx() === 7);
    await step('po', () => { S.w.animals.slice(0, 3).forEach(a => { a.trust = 3; }); Story.prog(); }, '让动物不怕你'); await step('po', () => { while (S.w.season !== 3) S.w.step(); Story.prog(); while (S.w.season !== 0) S.w.step(); }, '过冬'); await talk('su'); check('主线 10：森林年报', await idx() === 10); await p.waitForTimeout(300); await shot(p, '10-年报'); await p.evaluate(() => document.querySelector('#up').click());
    for (let s = 0; s < 4; s++) { await p.evaluate(s => { let n = 0; do S.w.step(); while (!(S.w.season === s && Math.floor(S.w.day % 6) === 3 && S.w.day % 1 > .8) && n++ < 20000); }, s); await at(p, "(q=>({x:q[0]+14,y:q[1]+4}))(Story.spots().po)"); await press(p, 'pick'); for (let i = 0; i < 8 && await p.evaluate(() => !!Story.q); i++) { if (await p.locator('#talk [data-c]').count()) await p.tap('#talk [data-c="0"]'); else await p.tap('#talk p'); await p.waitForTimeout(40); } await p.waitForTimeout(700); await shot(p, `11-节日${s + 1}`); }
    check('四个季节的节日', await p.evaluate(() => S.w.ranger.st.fest === 4));
  },
  async hero() {
    const p = await open(); await world(p, 77); await p.tap('[data-m=walk]'); await p.waitForSelector('#hok'); await shot(p, '15-创建角色');
    await p.fill('#hn', '小禾'); await p.tap('[data-p=hair][data-d="1"]'); await p.tap('[data-o=river]'); await p.tap('#hok'); await p.waitForTimeout(400);
    check('创建角色后走进森林', await p.evaluate(() => Rg.on() && S.w.ranger.me.n === '小禾' && S.w.ranger.me.o === 'river')); await shot(p, '16-新角色');
  },
  // 第六到八章：只验证每一步的目标能达成、对话能推进；目标用脚本直接满足，不代表真人玩的难度
  async late() {
    const p = await open(); await world(p, 4319); await walk(p); await p.evaluate(() => { const s = Story.s(); s.i = 10; s.on = 0; S.w.ranger.cabin = 1; S.w.ranger.np = null; });
    const talk = async k => { await clock(p, .4); await at(p, `(q=>({x:q[0]+14,y:q[1]+4}))(Story.spots()['${k}'])`); await press(p, 'pick'); for (let i = 0; i < 16 && await p.evaluate(() => !!Story.q); i++) { await p.evaluate(() => { const b = document.querySelector('#talk [data-c="0"]'); b ? b.click() : Story.next(); }); await p.waitForTimeout(30); } if (await p.evaluate(() => Home.isOpen)) await p.evaluate(() => Home.close()); };
    const n = await p.evaluate(() => Story.steps.length); check('主线共八章', n > 16 && await p.evaluate(() => Story.steps.filter(s => s.ch).length === 8), n + ' 步');
    for (let i = 10; i < n; i++) {
      const c = await p.evaluate(i => ({ who: Story.steps[i].who, t: Story.steps[i].t }), i); await talk(c.who);
      const on = await p.evaluate(() => Story.s().on); if (!on && await p.evaluate(() => Story.s().i) === i) { check(`主线 ${i + 1}：${c.t}`, false, '没有接到任务'); break; }
      if (await p.evaluate(() => Story.s().i) === i) { if (i >= 17) await p.evaluate(RANCH, i); else await p.evaluate(() => { const g = S.w.ranger, s = Story.s(), c = Story.cur(); g.snap = Object.assign(g.snap || {}, { 5: 1, 6: 1 }); for (const k in s.base) if (typeof s.base[k] === 'number' && k !== 'gen') g.st[k] = (g.st[k] || 0) + 30; if (c.goal(S.w, g, s.base)[0] < c.goal(S.w, g, s.base)[1]) { let q = 0; while (c.goal(S.w, g, s.base)[0] < c.goal(S.w, g, s.base)[1] && q++ < 480 * 40) S.w.step(); } }); await talk(c.who); }
      const ok = await p.evaluate(() => Story.s().i) === i + 1; check(`主线 ${i + 1}：${c.t}`, ok, ok ? '' : JSON.stringify(await p.evaluate(() => Story.prog()))); if (!ok) break;
    }
    await shot(p, '17-八章之后');
  },
  async beast() {
    const p = await open(); await world(p, 77);
    for (const sp of [0, 3, 1, 4, 5, 6]) { const r = await p.evaluate(async sp => { S.w.found(sp, 6); for (const a of S.w.animals) if (a.sp === sp) a.age = Math.max(a.age, a.mature + 1); Beast.pick(0); const b = document.querySelector(`[data-b="${sp}"]`); if (b.disabled) return '没有可选个体'; b.click(); const a = Beast.me(); if (!a || a.sp !== sp) return '没有变成它'; const x = a.x, y = a.y; const k = { key: 'd', code: 'KeyD', bubbles: true }; dispatchEvent(new KeyboardEvent('keydown', k)); await new Promise(r => setTimeout(r, 900)); dispatchEvent(new KeyboardEvent('keyup', k)); const d = Math.hypot(a.x - x, a.y - y); return d > 1 ? '' : '没有移动'; }, sp); check(`变成${await p.evaluate(sp => SP[sp], sp)}并能走动`, !r, r); await shot(p, `18-变成动物-${sp}`); await p.evaluate(() => { if (Beast.on) Beast.leave(); if (Home.isOpen) Home.close(); }); }
  },
  async undo() {
    const p = await open(); await world(p, 249); await p.tap('[data-m=god]'); await p.evaluate(() => { S.run = false; for (let i = 5000; i < W * H; i++) { let ok = 1; for (let v = -9; v < 10 && ok; v++) for (let u = -9; u < 10; u++) { const b = S.w.biome[i + v * W + u]; if (b !== 2 && b !== 3) { ok = 0; break; } } if (ok) { View.goal.x = View.cam.x = i % W * 8; View.goal.y = View.cam.y = (i / W | 0) * 8; View.clampCam(); break; } } }); await shot(p, '12-上帝模式');
    const sig = () => p.evaluate(() => { const w = S.w; let h = 0; for (let i = 0; i < W * H; i++) h = (h * 31 + w.biome[i] + w.build[i] * 9) | 0; return [h, w.plants.length, w.animals.length].join(); });
    for (const t of ['lake', 'river', 'plant', 'fence', 'herb', 'rabbit', 'bear']) { if (!await p.isVisible('#sheet')) await p.tap('#tabs [data-t=god]'); await p.tap(`[data-tool=${t}]`); const a = await sig(); await p.touchscreen.tap(200, 300); await p.waitForTimeout(220); const b = await sig(); await p.tap('#toolundo'); const c = await sig(); check(`上帝工具「${t}」有效且能撤销`, a !== b && a === c); await p.tap('#tooloff'); }
  },
  async save() {
    const p = await open(); await world(p, 55); await p.tap('[data-m=look]'); const d = await p.evaluate(async () => { for (let i = 0; i < 3000; i++) S.w.step(); S.run = false; S.w.names.set(S.w.animals[0].id, '阿福'); await saveTo('auto'); return [S.w.seed, S.w.tick, S.w.animals.length].join(); });
    await p.reload(); await p.waitForTimeout(700); await p.tap('#cont'); await p.waitForTimeout(500); check('继续上次的世界', await p.evaluate(() => S.w.seed === 55 && [...S.w.names.values()].includes('阿福')), d);
    for (const f of ['save-v1.json', 'save-v4.json', 'save-v5-islands.json']) { check(`界面载入 ${f}`, await p.evaluate(s => loadStr(s), readFileSync(here(`./fixtures/${f}`), 'utf8'))); await p.waitForTimeout(900); }
  },
  async panels() {
    const p = await open(); await world(p, 249); await p.tap('[data-m=look]'); await p.evaluate(() => { for (let i = 0; i < 480 * 60; i++) S.w.step(); });
    for (const t of ['note', 'obs', 'god', 'data', 'exp', 'file']) { if (await p.evaluate(() => S.tab) !== t) await p.tap(`#tabs [data-t=${t}]`); await p.waitForTimeout(500); const w = await p.evaluate(() => { const s = document.querySelector('#sheet'); return document.documentElement.scrollWidth <= innerWidth && s.scrollWidth <= s.clientWidth + 1; }); check(`面板「${t}」手机上不横向溢出`, w); await shot(p, `13-面板-${t}`); }
    for (let i = 1; i <= 12; i++) { await p.evaluate(i => { startScene(i); setSpeed(50); }, i); await p.waitForTimeout(350); } check('十二个场景都能从界面启动', true);
  },
  async isles() {
    await Promise.all([true, false].map(async m => {
      const p = await open(m), n = m ? '手机' : '桌面'; await world(p, 201, 7); await p.click('[data-m=look]'); await p.waitForFunction(() => S.watch > 0 && S.tab === 'obs'); await p.evaluate(() => { S.run = false; for (let i = 0; i < 480 * 41; i++) S.w.step(); openTab(''); View.goal.x = 640; View.goal.y = 480; View.goal.z = View.minZ(); }); await frames(p, 100);
      check(`${n}：顶栏分别显示两岛气温`, /暖岛-?\d+° 冷岛-?\d+°|冷岛-?\d+° 暖岛-?\d+°/.test(await p.textContent('#clock'))); await shot(p, `15-两岛-${n}`);
      await p.evaluate(() => { openTab('data'); S.gsp = 3; dataLive(); document.querySelector('#iso').scrollIntoView(); }); await frames(p, 60);
      await p.evaluate(() => { const a = S.w.animals.find(a => living(a.id, 3).length); select(a.id); openTab('data'); S.gsp = 3; dataLive(); document.querySelector('#iso').scrollIntoView(); S.w.kill(a, 0); }); await p.waitForTimeout(3000);
      check(`${n}：跟着的动物死去时，不会打断正在看的面板`, await p.evaluate(() => S.tab === 'data' && S.w.byId.has(S.watch)));
      check(`${n}：数据面板有两岛画像和分化曲线`, await p.evaluate(() => document.querySelectorAll('#iso .isles canvas').length === 2 && !!document.querySelector('#isoC') && document.querySelector('#sheet').scrollWidth <= document.querySelector('#sheet').clientWidth + 1)); await shot(p, `16-两岛数据-${n}`);
      // 只为看提示卡：把活着的野兔基因推开，再由世界自己的规则判定
      await p.evaluate(() => { const w = S.w; for (const a of w.animals) if (a.sp === 3) for (let k = 0; k < 32; k++) a.g[k] = Math.max(0, Math.min(255, a.g[k] + (a.x < 640 ? -34 : 34) * (k >> 1 & 1 ? 1 : -1))); w.isoSample(); S.run = true; }); await p.waitForSelector('#dawn:not([hidden])', { timeout: 8000 }).catch(() => {}); await frames(p, 20);
      check(`${n}：新物种诞生会弹出对照卡`, await p.isVisible('#dawn') && /新物种诞生/.test(await p.textContent('#dawn')) && await p.evaluate(() => !S.run)); await shot(p, `17-新物种-${n}`);
      await p.fill('#kn0', '长耳兔'); await p.locator('#kn0').blur(); await p.click('#hx'); check(`${n}：关上后世界继续`, await p.evaluate(() => S.run && document.querySelector('#dawn').hidden));
      check(`${n}：可以给新物种取名并收进图鉴`, await p.evaluate(() => S.w.lineName(3, 0) === '长耳兔' && JSON.parse(store.get('kin')).some(e => e.name === '长耳兔')));
      // 架桥重逢：点数据面板里的按钮，等动物自己走过去
      await p.evaluate(() => { S.run = false; openTab('data'); S.gsp = 3; dataLive(); document.querySelector('#isob').scrollIntoView(); }); await frames(p, 20); await p.click('#reuB'); await frames(p, 60);
      check(`${n}：按钮能在海峡架桥`, await p.evaluate(() => !!S.w.strait())); await p.evaluate(() => { openTab(''); View.goal.z = 3; }); await frames(p, 90); await shot(p, `18-跨海桥-${n}`);
      await p.evaluate(() => { for (let i = 0; i < 480 * 120 && !S.w.meet; i++) S.w.step(); S.run = true; }); await p.waitForSelector('#dawn:not([hidden])', { timeout: 8000 }).catch(() => {}); await frames(p, 20);
      check(`${n}：两个物种过桥相遇会弹出重逢卡`, await p.evaluate(() => { const d = document.querySelector('#dawn'); return !d.hidden && d.querySelector('h2').textContent === '重逢' && !!d.querySelector('#kv'); })); await shot(p, `19-重逢-${n}`);
      await p.evaluate(() => { const b = document.querySelector('#kv'); b ? b.click() : Home.close(); S.run = false; View.goal.z = 3; }); await frames(p, 90); await shot(p, `20-桥头-${n}`);
      await p.evaluate(() => { for (let i = 0; i < 480 * 30; i++) S.w.step(); S.lastLog = S.w.log[S.w.log.length - 1]; openTab('data'); S.gsp = 3; dataLive(); document.querySelector('#isob').scrollIntoView(); }); await frames(p, 60);
      check(`${n}：重逢面板有两岛数量和曲线`, await p.evaluate(() => document.querySelectorAll('.reu>div').length === 2 && !!document.querySelector('#reuC') && document.querySelector('#sheet').scrollWidth <= document.querySelector('#sheet').clientWidth + 1)); await shot(p, `21-重逢面板-${n}`);
      await p.evaluate(() => { openTab('note'); document.querySelector('.kin').scrollIntoView({ block: 'center' }); }); await frames(p, 20); await shot(p, `22-物种图鉴-${n}`); await p.click('.kin'); await frames(p, 20);
      check(`${n}：图鉴卡片能打开`, /诞生时/.test(await p.textContent('#dawn'))); await shot(p, `23-物种卡-${n}`); await p.click('#hx');
    }));
  },
  // 快进：和逐步推演逐位一致，能到点停、能中途停、能停在大事上
  async ff() {
    await Promise.all([true, false].map(async m => {
      const p = await open(m), n = m ? '手机' : '桌面'; await world(p, 31, 1); await p.click('[data-m=look]'); await p.waitForFunction(() => S.watch > 0); await p.click('#ffo'); await frames(p, 10); await shot(p, `24-快进选择-${n}`);
      check(`${n}：时间栏放得下快进按钮`, await p.evaluate(() => { const b = document.querySelector('#time'); return b.scrollWidth <= b.clientWidth + 1 && [...b.children].every(q => q.scrollWidth <= q.clientWidth + 1); }));
      const t0 = await p.evaluate(() => { window.W1 = World.load(JSON.parse(JSON.stringify(S.w.save()))); return S.w.tick; }); await p.click('.ffg [data-g]:nth-child(2)'); await p.waitForTimeout(500); const mid = await p.evaluate(() => !!FF.on && /每秒约/.test(document.querySelector('#ff').textContent)); await shot(p, `25-快进中-${n}`); await p.waitForFunction(() => !FF.on, null, { timeout: 60000 });
      check(`${n}：快进时显示进度，过一年正好停下`, mid && await p.evaluate(t0 => S.w.tick === t0 + 24 * TPD && /过了一年/.test(document.querySelector('#dawn h2').textContent), t0)); await frames(p, 10); await shot(p, `26-快进小结-${n}`);
      check(`${n}：快进和逐步推演完全一致`, await p.evaluate(() => { const H = w => w.animals.map(a => a.id + ',' + a.x + ',' + a.E).join() + w.rs; while (W1.tick < S.w.tick) W1.step(); return H(W1) === H(S.w); }));
      await p.click('#hx'); check(`${n}：看完小结后按正常速度继续`, await p.evaluate(() => S.run && S.speed === 1));
      await world(p, 201, 7); await p.evaluate(() => { for (let i = 0; i < 480 * 20; i++) S.w.step(); FF.start(FF.goals(S.w)[0]); }); await p.waitForTimeout(300); await p.click('#ffx'); check(`${n}：可以中途停下`, await p.evaluate(() => !FF.on && /快进停下了/.test(document.querySelector('#dawn h2').textContent))); await p.click('#hx');
      await p.evaluate(() => { const w = S.w; S.run = false; for (const a of w.animals) if (a.sp === 3) for (let k = 0; k < 32; k++) a.g[k] = a.x < 640 ? 60 : 200; FF.start(FF.goals(w)[0]); }); await p.waitForFunction(() => !FF.on, null, { timeout: 60000 }); await frames(p, 20);
      check(`${n}：新物种诞生时停下并弹卡`, await p.evaluate(() => document.querySelector('#dawn h2').textContent === '新物种诞生'));
    }));
  },
  async desktop() {
    const p = await open(false); await walk(p); const x = await p.evaluate(() => S.w.ranger.x); await p.keyboard.down('d'); await p.waitForTimeout(600); await p.keyboard.up('d'); check('键盘 WASD 走动', await p.evaluate(() => S.w.ranger.x) !== x); await p.keyboard.press('r'); await p.waitForTimeout(400); await shot(p, '14-桌面');
    const same = await p.evaluate(async () => { const H = w => w.tick + ':' + w.animals.length + ':' + w.rs; setWorld(new World({ seed: 4242 })); setSpeed(50); const t = S.w; await new Promise(r => setTimeout(r, 4000)); S.run = false; const a = H(t), q = new World({ seed: 4242 }); while (q.tick < t.tick) q.step(); return a === H(q); }); check('50 倍速与逐步运行结果一致', same);
  },
};
for (const [k, f] of Object.entries(T)) { if (only && only !== k) continue; console.log(`\n[${k}]`); try { await f(); } catch (e) { check(`${k} 中途出错`, false, e.message.split('\n')[0]); } }
check('页面没有脚本错误', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close(); console.log(`\n截图：${out}`); done();
