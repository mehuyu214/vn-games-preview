// W2 着手前再計測（セレナ20字行 e249・e255・e257・e261・e263・e272・e282）：各作品の台詞（name あり）の最長とその全ノードを列挙する
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
for (const g of GAMES) {
  let max = 0; const longest = [];
  for (const n of g.scenes) {
    if (!n.text || !n.name) continue; // 台詞のみ
    const len = [...n.text].length;
    if (len > max) { max = len; longest.length = 0; longest.push(n.id); }
    else if (len === max) longest.push(n.id);
  }
  console.log(`${g.id}: max=${max} count=${longest.length} nodes=${longest.join(',')}`);
}
// 対象ノードの原文・前後関係・文字インデックスをダンプ
const g = GAMES.find(x => x.id === 'serena');
for (const id of ['e249', 'e255', 'e257', 'e261', 'e263', 'e272', 'e282']) {
  const idx = g.scenes.findIndex(n => n.id === id);
  const n = g.scenes[idx];
  const next = n.jump ? g.scenes.find(x => x.id === n.jump) : g.scenes[idx + 1];
  console.log(`--- ${id} name=${n.name} face=${n.face || '-'} char=${n.char || '-'} jump=${n.jump || '-'} end=${!!n.end} next=${next ? next.id : '(none)'}`);
  console.log(`text=[${n.text}] len=${[...n.text].length}`);
  console.log([...n.text].map((c, i) => `${i}:${c}`).join(' '));
}
