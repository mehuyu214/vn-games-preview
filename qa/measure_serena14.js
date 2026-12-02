// W2 着手前再計測（セレナ14字行）：全作品の台詞の最長とセレナ14字ノードを列挙する
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
for (const g of GAMES) {
  let max = 0; const longest = [];
  for (const n of g.scenes) {
    if (!n.text || !n.name) continue;
    const len = [...n.text].length;
    if (len > max) { max = len; longest.length = 0; longest.push(n.id); }
    else if (len === max) longest.push(n.id);
  }
  console.log(`${g.id}: max=${max} count=${longest.length} nodes=${longest.join(',')}`);
}
const g = GAMES.find(x => x.id === 'serena');
const targets = [];
for (const n of g.scenes) {
  if (!n.text || !n.name) continue;
  if ([...n.text].length === 14) targets.push(n.id);
}
console.log(`serena 14-char nodes (${targets.length}): ${targets.join(',')}`);
// 既存の e 番号の最大値（新規ノードID採番用）
let maxNum = 0;
for (const n of g.scenes) {
  const m = /^e(\d+)$/.exec(n.id);
  if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
}
console.log(`serena max e-number: ${maxNum}`);
for (const id of targets.slice(0, 8)) {
  const n = g.scenes.find(x => x.id === id);
  const idx = g.scenes.findIndex(x => x.id === id);
  const next = n.jump ? g.scenes.find(x => x.id === n.jump) : g.scenes[idx + 1];
  console.log(`--- serena ${n.id} name=${n.name} face=${n.face || '-'} char=${n.char || '-'} r18=${!!n.r18} jump=${n.jump || '-'} end=${!!n.end} next=${next ? next.id : '(none)'}`);
  console.log(`text=[${n.text}] len=${[...n.text].length}`);
  console.log([...n.text].map((c, i) => `${i}:${c}`).join(' '));
}
