// W2 セレナの18字行（e203・e209・e213・e215・e223・e225・e230・e239）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena18.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は18字（12件：e203・e209・e213・e215・e223・e225・e230・e239・e252・e265・e268・e279）。
//   桜17字、美咲12字、優奈12字、凛の最長は17字。
//   e203 は悠太、元の後続は e204。e209 はベルタ、元の後続は e210。
//   e213 はベルタ、元の後続は e214。e215 はセレナ（face=sad・char）、元の jump=e216。
//   e223 はセレナ（face=laugh・char）、元の後続は e224。
//   e225 は悠太、元の後続は e226。e230 は悠太、元の jump=e235。
//   e239 はベルタ、元の後続は e240。
// 方式は qa/edit_serena18_e165_e166_e182_e191_e193_e195_e196_e200.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e493〜e500（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena18_e203_e209_e213_e215_e223_e225_e230_e239.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e203', 'e493', 9, '（判定より先に、気', '配を消してた人だ）'],
  ['serena', 'e209', 'e494', 9, '判定、両想い。確定', 'です。おめでとう。'],
  ['serena', 'e213', 'e495', 9, '判定、決定的に逃げ', 'ました。残念です。'],
  ['serena', 'e215', 'e496', 10, '部屋に、戻りますわ。', 'おやすみなさい。'],
  ['serena', 'e223', 'e497', 9, 'ふふ、覚えましたわ', '。冗談、ですわよ。'],
  ['serena', 'e225', 'e498', 8, 'はい。受けます。', '全部、受け止めます。'],
  ['serena', 'e230', 'e499', 9, '（鍵、か。比喩じゃ', 'ない気がしてきた）'],
  ['serena', 'e239', 'e500', 9, '判定、私と同意見。', '珍しいこともある。'],
];

for (const [gid, id, newId, cut, first, second] of SPLITS) {
  const g = GAMES.find(x => x.id === gid);
  const idx = g.scenes.findIndex(n => n.id === id);
  if (idx < 0) throw new Error(`not found: ${id}`);
  const node = g.scenes[idx];
  if (node.text.slice(0, cut) !== first || node.text.slice(cut) !== second) throw new Error(`text mismatch: ${id}`);
  if (node.choices || node.branch) throw new Error(`not a plain node: ${id}`);
  if (g.scenes.some(n => n.id === newId)) throw new Error(`id collision: ${newId}`);
  const origJump = node.jump || null;
  const origEnd = !!node.end;
  const succ = origJump ? g.scenes.find(n => n.id === origJump) : g.scenes[idx + 1];
  if (!origEnd && !succ) throw new Error(`no successor: ${id}`);
  node.text = first;
  node.jump = newId;
  if (origEnd) delete node.end;
  const secondNode = { id: newId, name: node.name, text: second };
  if (node.face) secondNode.face = node.face;
  if (node.char) secondNode.char = node.char;
  if (node.r18) secondNode.r18 = node.r18;
  if (origEnd) secondNode.end = true;
  else secondNode.jump = succ.id;
  g.scenes.push(secondNode);
  console.log(`${id} -> ${newId} -> ${origEnd ? '(end)' : succ.id} (${[...first].length}+${[...second].length} chars)`);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: split e203/e209/e213/e215/e223/e225/e230/e239 -> e493..e500');
