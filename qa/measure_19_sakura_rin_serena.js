// W2 着手前再計測（19字行）：各作品の台詞（name あり）の最長とその全ノードを列挙する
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
// 19字の全ノードをダンプ（桜・凛・セレナ）
for (const gid of ['sakura', 'rin', 'serena']) {
  const g = GAMES.find(x => x.id === gid);
  for (const n of g.scenes) {
    if (!n.text || !n.name) continue;
    if ([...n.text].length !== 19) continue;
    const idx = g.scenes.findIndex(x => x.id === n.id);
    const next = n.jump ? g.scenes.find(x => x.id === n.jump) : g.scenes[idx + 1];
    console.log(`--- ${gid} ${n.id} name=${n.name} face=${n.face || '-'} char=${n.char || '-'} r18=${!!n.r18} jump=${n.jump || '-'} end=${!!n.end} next=${next ? next.id : '(none)'}`);
    console.log(`text=[${n.text}] len=${[...n.text].length}`);
    console.log([...n.text].map((c, i) => `${i}:${c}`).join(' '));
  }
}
