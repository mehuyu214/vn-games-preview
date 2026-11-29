// W2 桜の18字行先頭8件（a05・a101・a175・a192・a215・a231・a259・a261）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura18.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は18字（15件：a05・a101・a175・a192・a215・a231・a259・a261・a263・a273・a301・a302・a311・a322・a332）。
//   美咲12字、優奈12字、凛の最長は18字、セレナの最長は18字。
//   a05 は悠太、元の後続は jump=a311。a101 は悠太、元の後続 a102。
//   a175 は藤堂、元の後続 a176。a192 はさくら（face=smile・char）、元の後続は jump=a349。
//   a215 はさくら（face=cry・char）、元の後続は jump=a323。a231 は悠太、元の後続 a232。
//   a259 はさくら（face=ecstasy・char・r18）、元の後続は jump=a315。
//   a261 はさくら（face=ecstasy・char・r18）、元の後続は jump=a324。
// 方式は qa/edit_serena19_e281.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a398〜a405（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura18_a05_a101_a175_a192_a215_a231_a259_a261.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a05', 'a398', 9, '（花屋は反対側だ。', '袋も持ってない）。'],
  ['sakura', 'a101', 'a399', 10, '（……目がいい、か。', '今の俺はどうだ）'],
  ['sakura', 'a175', 'a400', 10, '……追ってくるとは、', '思いませんでした'],
  ['sakura', 'a192', 'a401', 7, 'うん。夏休み、', 'おじいちゃんが撮った。'],
  ['sakura', 'a215', 'a402', 11, 'これ……おじいちゃん、', '守ってたんだ。'],
  ['sakura', 'a231', 'a403', 5, '（四杯目。', '被害が国際的になってきた）'],
  ['sakura', 'a259', 'a404', 7, 'うん、あっ……', 'だいじょうぶ、だから。'],
  ['sakura', 'a261', 'a405', 9, 'わたしも、すき……', 'あぁ、とけちゃう。'],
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
console.log('OK: split a05/a101/a175/a192/a215/a231/a259/a261 -> a398..a405');
