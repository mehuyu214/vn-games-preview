// W2 桜の11字行（a194・a213・a215・a233・a236・a237・a258・a273）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜11字は29件、美咲は最長11字（116件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   a194 はさくら（face=serious・char=true）、元の後続は jump=a433。
//   a213 はさくら（face=shy・char=true）、元の後続は a214（jump なし）。
//   a215 はさくら（face=cry・char=true）、元の後続は jump=a402。
//   a233 は藤堂（face/char なし）、元の後続は jump=a437。
//   a236 はさくら（face=laugh・char=true）、元の後続は jump=a241。
//   a237 は店主（face/char なし）、元の後続は a238（jump なし）。
//   a258 は悠太（face/char なし）、元の後続は a259（jump なし）。
//   a273 は悠太（face/char なし）、元の後続は jump=a407。
// 方式は qa/edit_sakura11_a136_a138_a159_a168_a171_a180_a190_a191.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a194:3「うん。」／a213:5「……ふふ、」／a215:4「これ……」／a233:5「ありがとう」／
// a236:5「うん。……」／a237:6「館の金庫が、」／a258:6「痛かったら、」／a273:5「灯里。……」。
// 新規ノード a712〜a719（桜、既存の a 番号の最大値は 711）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura11_a194_a213_a215_a233_a236_a237_a258_a273.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a194', 'a712', 3, 'うん。', 'おじいちゃんの、'],
  ['sakura', 'a213', 'a713', 5, '……ふふ、', 'ずるい言い方'],
  ['sakura', 'a215', 'a714', 4, 'これ……', 'おじいちゃん、'],
  ['sakura', 'a233', 'a715', 5, 'ありがとう', 'ございます。'],
  ['sakura', 'a236', 'a716', 5, 'うん。……', '肩が、軽いや'],
  ['sakura', 'a237', 'a717', 6, '館の金庫が、', '一番安全だ'],
  ['sakura', 'a258', 'a718', 6, '痛かったら、', 'すぐ言えよ'],
  ['sakura', 'a273', 'a719', 5, '灯里。……', 'いい名前だ。'],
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
console.log('OK: split a194/a213/a215/a233/a236/a237/a258/a273 -> a712..a719');
