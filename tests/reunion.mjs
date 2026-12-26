// 重逢长跑：两岛分化出新物种后立刻架桥，看两个新物种是共存、混血还是一方消失。用法：npm run reunion -- 架桥后天数 种子表 "临时参数" 快照目录 不架桥
//   例：npm run reunion -- 300 9213,9319,9425。最后写上“不架桥”就是对照组，看不相遇时一方会不会自己消失
// 结局由世界自己跑出来，不要为了某种结局去调参数。给了快照目录就把分化当天的存档留在那里，下次直接从那天开始。
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadSim, newWorld } from './harness.mjs';
const A = process.argv.slice(2), WAIT = 640;
if (A[0] === '-one') {
  const [, days, seed, ov, dir, no] = A, M = loadSim(ov), snap = dir && `${dir}/split-${seed}.json`, SPN = { 0: '草鹿', 3: '野兔' };
  let w = null; if (snap && existsSync(snap)) w = M.World.load(JSON.parse(readFileSync(snap, 'utf8')));
  else { w = newWorld(M, +seed, 7); while (!w.split && w.day < WAIT) w.step(); if (w.split && snap) writeFileSync(snap, JSON.stringify(w.save())); }
  if (!w.split) console.log(`${seed} ${WAIT} 天内没有分化`);
  else {
    const s = +Object.keys(w.split)[0], d0 = Math.floor(w.day), at = no ? null : w.straitBridge(), log = []; let cross = [0, 0]; const seen = new Set(), n0 = w.sides(s).map(L => L.length);
    for (let d = 1; d <= +days; d++) {
      for (let i = 0; i < M.TPD; i++) w.step();
      for (const a of w.animals) if (a.sp === s && !seen.has(a.id) && (a.line === 0 || a.line === 1) && (a.x < M.PW / 2 ? 0 : 1) !== a.line) { seen.add(a.id); cross[a.line]++; }
      if (d % 30 === 0) { const P = w.sides(s), v = w.isoDist(s); log.push(P.map(L => L.length).join('/') + (v == null ? '' : '·' + Math.round(v / M.ISO * 100) + '%')); }
    }
    const m = w.meet && w.meet[s], P = w.sides(s).map(L => L.length), fate = !m ? P.slice(0, 2).includes(0) ? '没相遇，一方自己消失' : '没有相遇' : m.how === 'mix' ? `第 ${m.end - d0} 天融合` : m.how === 'one' ? `第 ${m.end - d0} 天一方消失` : m.how ? '都消失了' : P[2] > P[0] + P[1] ? '还在混血' : '共存到最后';
    console.log(`${seed} ${SPN[s]} 第${d0 + 1}天分化 ${n0.slice(0, 2).join('/')} ${at ? '桥长' + Math.round((w.bridges[0] ? Math.hypot(w.bridges[0][0] - w.bridges[0][2], w.bridges[0][1] - w.bridges[0][3]) : 0) / 8) : '没架成'} | 相遇 ${m ? '第' + (m.d - d0) + '天' : '无'} 在对岸见到 ${cross.join('+')} 只 | 西/东/混血 ${log.join('  ')} | ${fate}`);
  }
} else {
  const [D = 300, list = '9213,9319,9425,9160,9001', ov = '', dir = '', no = ''] = A, seeds = String(list).split(','), pool = Math.max(1, Math.min(8, Math.floor(availableParallelism() / 3))), t0 = Date.now(), F = {};
  await Promise.all(Array.from({ length: pool }, async () => { while (seeds.length) { const s = seeds.shift(), o = await new Promise(ok => { let b = ''; const p = spawn(process.execPath, [fileURLToPath(import.meta.url), '-one', D, s, ov, dir, no]); p.stdout.on('data', d => b += d); p.stderr.on('data', d => b += d); p.on('close', () => ok(b.trim())); }); console.log(o); const k = o.includes(' | ') ? o.split(' | ').pop().replace(/第 \d+ 天/, '') : '没有分化'; F[k] = (F[k] || 0) + 1; } }));
  console.log('\n结局', JSON.stringify(F), `用时 ${((Date.now() - t0) / 1000) | 0} 秒`);
}
