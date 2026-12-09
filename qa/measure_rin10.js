// W2 着手前再計測：凛の10字ノードを列挙する
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');
const targets = [];
for (const n of g.scenes) {
  if (!n.text || !n.name) continue;
  if ([...n.text].length === 10) targets.push(n.id);
}
console.log(`rin 10-char nodes (${targets.length}): ${targets.join(',')}`);
const maxId = Math.max(...g.scenes.map(n => { const m = /^c(\d+)$/.exec(n.id); return m ? +m[1] : 0; }));
console.log(`rin max numeric id: c${maxId}`);
for (const id of targets.slice(0, 6)) {
  const n = g.scenes.find(x => x.id === id);
  const idx = g.scenes.findIndex(x => x.id === id);
  const next = n.jump ? g.scenes.find(x => x.id === n.jump) : g.scenes[idx + 1];
  console.log(`--- rin ${n.id} name=${n.name} face=${n.face || '-'} char=${n.char || '-'} r18=${!!n.r18} jump=${n.jump || '-'} end=${!!n.end} next=${next ? next.id : '(none)'}`);
  console.log(`text=[${n.text}] len=${[...n.text].length}`);
  console.log([...n.text].map((c, i) => `${i}:${c}`).join(' '));
}
