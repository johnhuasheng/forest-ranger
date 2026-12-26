// 两岛分化长跑：同一套规则在多张地图上各跑一遍，看哪些真的走到新物种。用法：npm run isles -- 天数 地图数 "临时参数" 起始种子
//   例：npm run isles -- 480 8
//   例：npm run isles -- 640 8 "HARDY=9;ISLE=12;" 9001
// 门槛是 sim.js 里的 ISO，不要为了结果好看去改它。调参后必须换没用过的起始种子复查。
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { loadSim, newWorld } from './harness.mjs';
const A = process.argv.slice(2);
if (A[0] === '-one') {
  const M = loadSim(A[3]), w = newWorld(M, +A[2], 7), D = +A[1], side = a => a.x < M.PW / 2 ? 0 : 1, cold = w.isle.t[0] < 0 ? 0 : 1, gone = {}, line = { 0: [], 3: [] };
  const count = s => { const n = [0, 0]; for (const a of w.animals) if (a.sp === s) n[side(a) === cold ? 0 : 1]++; return n; };
  for (let d = 1; d <= D; d++) {
    for (let i = 0; i < M.TPD; i++) w.step();
    for (const s of [0, 3]) { const n = count(s); if (!gone[s] && (!n[0] || !n[1])) gone[s] = d; if (d % 80 === 0) { const v = w.isoDist(s); line[s].push(`${n.join('/')}${v == null ? '' : '·' + Math.round(v / M.ISO * 100) + '%'}`); } }
    if (gone[0] && gone[3]) break;
  }
  console.log(JSON.stringify({ seed: +A[2], split: w.split || {}, gone, line, gen: w.maxGen }));
} else {
  const [D = 480, n = 6, ov = '', s0 = 5001] = A, seeds = Array.from({ length: +n }, (_, k) => +s0 + k * 53), R = [], t0 = Date.now(), pool = Math.max(1, Math.min(8, Math.floor(availableParallelism() / 3)));
  console.log(`${n} 张地图各 ${D} 天，同时跑 ${pool} 张。列：种子 | 每 80 天 冷岛/暖岛 数量·遗传距离`);
  await Promise.all(Array.from({ length: pool }, async () => { while (seeds.length) { const s = seeds.shift(), o = await new Promise(ok => { let b = ''; const p = spawn(process.execPath, [fileURLToPath(import.meta.url), '-one', D, s, ov]); p.stdout.on('data', d => b += d); p.stderr.on('data', d => b += d); p.on('close', () => ok(b)); }); let r; try { r = JSON.parse(o); } catch { console.log(s, '出错', o.slice(0, 400)); continue; } R.push(r);
    for (const [k, t] of [[0, '草鹿'], [3, '野兔']]) console.log(`${r.seed} ${t} | ${r.line[k].join('  ')} | ${r.split[k] ? '第 ' + (r.split[k] + 1) + ' 天分化成两个物种' : r.gone[k] ? '第 ' + r.gone[k] + ' 天一座岛断后' : '还是同一个物种'}`); } }));
  const c = (f) => R.filter(f).length; console.log(`\n出现新物种的地图 ${c(r => r.split[0] || r.split[3])}/${R.length}（草鹿 ${c(r => r.split[0])}，野兔 ${c(r => r.split[3])}）。两岛都活到最后：草鹿 ${c(r => !r.gone[0])}，野兔 ${c(r => !r.gone[3])}。用时 ${((Date.now() - t0) / 1000) | 0} 秒`);
}
