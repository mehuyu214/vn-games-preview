// W2 桜の18字行残り7件（a263・a273・a301・a302・a311・a322・a332）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura18.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は18字（7件：a263・a273・a301・a302・a311・a322・a332）。
//   美咲12字、優奈12字、凛の最長は18字（24件）、セレナの最長は18字（44件）。
//   a263 はさくら（face=ecstasy・char・r18）、元の後続は jump=a339。
//   a273 は悠太、元の後続は jump=a340。a301 は藤堂、元の後続は jump=a342。
//   a302 は藤堂、元の後続は jump=a178。a311 は悠太、元の後続は jump=a06。
//   a322 は悠太、元の後続は jump=a56。a332 はさくら（face=laugh・char）、元の後続は jump=a13。
// 方式は qa/edit_sakura18_a05_a101_a175_a192_a215_a231_a259_a261.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a406〜a412（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura18_a263_a273_a301_a302_a311_a322_a332.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a263', 'a406', 8, 'んあっ……きた、', '熱いのが、きた……。'],
  ['sakura', 'a273', 'a407', 11, '灯里。……いい名前だ。', 'じいちゃんも。'],
  ['sakura', 'a301', 'a408', 11, 'もし保管されていれば、', '買い取りたい。'],
  ['sakura', 'a302', 'a409', 5, '父の代の、', '取り返しのつかない写真だと'],
  ['sakura', 'a311', 'a410', 10, '（……偶然、にしては', '時計台の真下だ）'],
  ['sakura', 'a322', 'a411', 8, '（待つ。写真も、', '現像には時間がいる）'],
  ['sakura', 'a332', 'a412', 12, 'おじいちゃんの代からの、', '小さな館だよ'],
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
console.log('OK: split a263/a273/a301/a302/a311/a322/a332 -> a406..a412');
