// W2 着手前再計測（凛16字行）：凛16字ノードを列挙・先頭8件を詳細ダンプする
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
for (const g of GAMES) {
  let max = 0; let count16 = 0;
  for (const n of g.scenes) {
    if (!n.text || !n.name) continue;
    const l = [...n.text].length;
    if (l > max) max = l;
    if (l === 16) count16++;
  }
  console.log(`${g.id}: max=${max} 16-char=${count16}`);
}
const g = GAMES.find(x => x.id === 'rin');
const targets = [];
for (const n of g.scenes) {
  if (!n.text || !n.name) continue;
  if ([...n.text].length === 16) targets.push(n.id);
}
console.log(`rin 16-char nodes (${targets.length}): ${targets.join(',')}`);
for (const id of targets.slice(0, 8)) {
  const n = g.scenes.find(x => x.id === id);
  const idx = g.scenes.findIndex(x => x.id === id);
  const next = n.jump ? g.scenes.find(x => x.id === n.jump) : g.scenes[idx + 1];
  console.log(`--- rin ${n.id} name=${n.name} face=${n.face || '-'} char=${n.char || '-'} r18=${!!n.r18} jump=${n.jump || '-'} end=${!!n.end} next=${next ? next.id : '(none)'}`);
  console.log(`text=[${n.text}] len=${[...n.text].length}`);
  console.log([...n.text].map((c, i) => `${i}:${c}`).join(' '));
}
