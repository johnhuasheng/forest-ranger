// 快速核心测试（约 10 秒）：确定性、存档、旧存档兼容、十二个场景都能跑
import { readFileSync } from 'node:fs';
import { loadSim, newWorld, hash, check, done } from './harness.mjs';
const M = loadSim(), run = (w, n) => { for (let i = 0; i < n; i++) w.step(); return w; };
const a = run(newWorld(M, 7), 8000), b = run(newWorld(M, 7), 8000);
check('同一种子得到同一结果', hash(a) === hash(b), hash(a));
const json = JSON.stringify(a.save()), c = M.World.load(JSON.parse(json));
check('读档后与原世界一致', hash(a) === hash(c), `存档 ${json.length >> 10} KB`);
run(a, 6000); run(c, 6000);
check('读档后继续 6000 步仍一致', hash(a) === hash(c));
check('存档里没有混入渲染用的临时字段', !/"_(?!lk")[a-z]+":/i.test(json));
for (const f of ['save-v1.json', 'save-v4.json', 'save-v5-islands.json']) {
  const o = JSON.parse(readFileSync(new URL(`./fixtures/${f}`, import.meta.url), 'utf8')), w = M.World.load(o), n = w.animals.length;
  run(w, 2400);
  check(`旧存档 ${f} 能读取并继续运行`, n > 0 && w.animals.every(q => q.g.length === M.NG * 2 && Number.isFinite(q.E) && Number.isFinite(q.x)), `${n} → ${w.animals.length} 只`);
}
M.SCENES.forEach((s, i) => { const w = run(newWorld(M, 31, i + 1), 480 * 4); check(`场景 ${i + 1} ${s.n}`, w.animals.every(q => Number.isFinite(q.x) && Number.isFinite(q.hp)), `${w.animals.length} 只动物`); });
// 两岛场景：气候不同、隔海不求偶、存档完整
{
  const w = run(newWorld(M, 12, 7), 480 * 12), i = w.isle.t[0] > 0 ? 1 : 0, L = w.env.isl;
  check('两岛一冷一暖', L[i].dt < 0 && L[1 - i].dt > 0, L.map(q => q.dt.toFixed(0) + '°').join(' '));
  const side = a => a.x < 640 ? 0 : 1; let bad = 0;
  for (let n = 0; n < 480 * 3; n++) { w.step(); for (const a of w.animals) if (a.sp < 5 && a.act === 6 && a.tid > 0) { const b = w.byId.get(a.tid); if (b && side(a) !== side(b)) bad++; } }
  check('不会隔着海峡求偶', bad === 0, bad);
  const c = M.World.load(JSON.parse(JSON.stringify(w.save()))); check('两岛读档后一致', hash(c) === hash(w)); run(w, 2400); run(c, 2400);
  check('两岛读档后继续运行仍一致', hash(c) === hash(w) && JSON.stringify(c.isoLog) === JSON.stringify(w.isoLog));
  run(w, 480 * 40); const N = [0, 3].flatMap(s => [0, 1].map(k => w.animals.filter(a => a.sp === s && side(a) === k).length)); check('两岛的鹿和兔都站得住脚，也不会泛滥', N.every(n => n > 5 && n < 200), N.join('/'));
  // 新物种的判定只能来自真实基因：把两岛野兔的基因整体推开，超过门槛才会记录
  const R = w.animals.filter(a => a.sp === 3), put = d => { for (const a of R) for (let k = 0; k < 32; k++) a.g[k] = side(a) ? 128 + d : 128 - d; w.split = undefined; w.isoSample(); return !!(w.split && w.split[3]); };
  check('差距不到门槛不算新物种', !put(27)); check('达到门槛才算新物种', put(31));
  // 架桥重逢：血统只在分化时记下，过桥不变，杂交取平均；桥能架能拆，不碰别处的桥
  check('分化时记下两个物种', w.nsp.filter(q => q.s === 3).length >= 2 && w.sides(3)[0].every(a => side(a) === 0) && w.sides(3)[1].every(a => side(a) === 1));
  let pond = -1; for (let i = 0; i < 160 * 120 && pond < 0; i++) if (w.biome[i] < 2 && i % 160 < 60) pond = i; w.setBuild(pond, 2);
  check('能在海峡架桥', !!w.straitBridge() && !!w.strait()); w.straitBridge(); check('能拆桥且不动别处的桥', !w.strait() && w.build[pond] === 2); w.straitBridge();
  const sp = new Map(w.sides(3).flatMap((L, k) => L.map(a => [a.id, k]))), over = new Set(); let odd = 0, mix = 0;
  for (let n = 0; n < 480 * 60; n++) { w.step(); if (n % 60 === 0) for (const a of w.animals) if (a.sp === 3) { if (sp.has(a.id)) { if (a.line !== sp.get(a.id)) odd++; } else { const f = w.records.get(a.pa), m = w.records.get(a.ma), x = sp.get(f && f.id), y = sp.get(m && m.id); if (x !== undefined && y !== undefined) { sp.set(a.id, (x + y) / 2); if (a.line !== (x + y) / 2) odd++; if (x !== y) mix++; } } if ((a.line === 0 || a.line === 1) && side(a) !== a.line) over.add(a.id); } }
  check('有野兔自己走过桥', over.size > 0, over.size + ' 只'); check('血统随父母走，过桥不变', odd === 0, '混血 ' + mix);
  const r = M.World.load(JSON.parse(JSON.stringify(w.save()))); check('重逢记录随存档保留', JSON.stringify([r.nsp, r.meet]) === JSON.stringify([w.nsp, w.meet]) && hash(r) === hash(w)); run(w, 1200); run(r, 1200); check('架桥后读档继续运行仍一致', hash(r) === hash(w));
  const old = JSON.parse(JSON.stringify(w.save())); delete old.nsp; delete old.meet; for (const a of old.animals) { delete a.line; delete a.pline; delete a.go; } const u = M.World.load(old); check('没有血统记录的旧存档能读并补上', u.nsp.length >= 2 && u.animals.filter(a => a.sp === 3).every(a => a.line >= 0));
}
done();
