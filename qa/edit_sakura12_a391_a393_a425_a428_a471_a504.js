// W2 桜の12字行残り6件（a391・a393・a425・a428・a471・a504）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。桜12字は6件、美咲104件、凛85件、優奈100件、セレナ36件。
//   15字超は全作品で0件。
//   a391 は悠太（face/char なし）、元の後続は jump=a294。
//   a393 は悠太（face/char なし）、元の後続は jump=a312。
//   a425 は悠太（face/char なし）、元の後続は jump=a147。
//   a428 はさくら（face=smile・char=true）、元の後続は jump=a157。
//   a471 は藤堂（face/char なし）、元の後続は jump=a341。
//   a504 はミキ（face/char なし）、元の後続は jump=a108。
// 方式は qa/edit_sakura12_a332_a349_a353_a354_a368_a369_a371_a388.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（a391:6「でも届かない」／a393:4「知らない」／
// a425:5「何かを話す」／a428:7「駅で会った日、」／a471:5「ありがとう」／
// a504:6「昨日まで平気」）。
// 新規ノード a682〜a687（桜、既存の a 番号の最大値は 681）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura12_a391_a393_a425_a428_a471_a504.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a391', 'a682', 6, 'でも届かない', '距離がある）'],
  ['sakura', 'a393', 'a683', 4, '知らない', 'ふりをしよう）。'],
  ['sakura', 'a425', 'a684', 5, '何かを話す', '気なのかもな）'],
  ['sakura', 'a428', 'a685', 7, '駅で会った日、', '覚えてる？'],
  ['sakura', 'a471', 'a686', 5, 'ありがとう', 'ございました。'],
  ['sakura', 'a504', 'a687', 6, '昨日まで平気', 'だったじゃん'],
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
console.log('OK: split a391/a393/a425/a428/a471/a504 -> a682..a687');
