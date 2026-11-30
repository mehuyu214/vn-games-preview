// W2 桜の17字行（a233・a249・a280・a285・a314・a345・a346）の分割（文面不変・分割のみ）
// 実測（qa/measure_17.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は17字（7件：a233・a249・a280・a285・a314・a345・a346）。
//   凛17字（37件）、セレナ17字（27件）、美咲12字、優奈12字。
//   a233 は藤堂、元の後続は a234（jump なし）。
//   a249 は悠太、元の後続は a250（jump なし）。
//   a280 はさくら（face=smile・char）、元の後続は a281（jump なし）。
//   a285 は悠太、元の後続は a286（jump なし）。
//   a314 はさくら（face=serious・char）、元の後続は jump=a153。
//   a345 は藤堂、元の後続は jump=a42。
//   a346 はさくら（face=smile・char）、元の後続は jump=a59。
// 方式は qa/edit_sakura17_a164_a172_a179_a183_a194_a198_a199_a201.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a437〜a443（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura17_a233_a249_a280_a285_a314_a345_a346.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a233', 'a437', 11, 'ありがとうございます。', '一生、大切に'],
  ['sakura', 'a249', 'a438', 13, 'お前の前で、嘘はつけない。', '伝染した'],
  ['sakura', 'a280', 'a439', 7, 'うん。約束は、', 'おじいちゃんとの約束'],
  ['sakura', 'a285', 'a440', 8, '（嬉しい、の声も', '平らなままだった）'],
  ['sakura', 'a314', 'a441', 8, '開けていいのは、', '最初のコマの人だけ'],
  ['sakura', 'a345', 'a442', 8, '名刺を置きます。', '思い出したら、ぜひ'],
  ['sakura', 'a346', 'a443', 6, '今度の日曜、', 'わたしの写真展、来て？'],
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
console.log('OK: split a233/a249/a280/a285/a314/a345/a346 -> a437..a443');
