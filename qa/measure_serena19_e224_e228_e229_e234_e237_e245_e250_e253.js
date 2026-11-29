// W2 着手前再計測（セレナ19字行次8件）：全作品の台詞の最長と19字ノードを列挙し、対象8件をダンプする
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const TARGETS = ['e224', 'e228', 'e229', 'e234', 'e237', 'e245', 'e250', 'e253'];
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
for (const id of TARGETS) {
  const n = g.scenes.find(x => x.id === id);
  const idx = g.scenes.findIndex(x => x.id === id);
  const next = n.jump ? g.scenes.find(x => x.id === n.jump) : g.scenes[idx + 1];
  console.log(`--- serena ${n.id} name=${n.name} face=${n.face || '-'} char=${n.char || '-'} r18=${!!n.r18} jump=${n.jump || '-'} end=${!!n.end} next=${next ? next.id : '(none)'}`);
  console.log(`text=[${n.text}] len=${[...n.text].length}`);
  console.log([...n.text].map((c, i) => `${i}:${c}`).join(' '));
}
