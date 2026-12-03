// W2 セレナの12字行残り4件（e433・e442・e448・e536）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。セレナ12字は残り4件（e433,e442,e448,e536）、
//   桜は最長11字、美咲104件、凛85件、優奈100件。15字超は全作品で0件。
//   e433 はグレゴリー（face/char なし）、元の後続は jump=e171。
//   e442 は悠太（face/char なし）、元の後続は jump=e215。
//   e448 はセレナ（face=love・char=true）、元の後続は jump=e238。
//   e536 はセレナ（face=laugh・char=true）、元の後続は jump=e365。
// 方式は qa/edit_serena12_e274_e295_e330_e333_e336_e340_e343_e361.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（e433:6「お願いしたい」／e442:6「自分でもよく」／
// e448:5「先生は――」／e536:5「ありがとう」）。
// 新規ノード e657〜e660（セレナ、既存の e 番号の最大値は 656）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena12_e433_e442_e448_e536.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e433', 'e657', 6, 'お願いしたい', 'ところです。'],
  ['serena', 'e442', 'e658', 6, '自分でもよく', '分かる……）'],
  ['serena', 'e448', 'e659', 5, '先生は――', '合格、ですわ。'],
  ['serena', 'e536', 'e660', 5, 'ありがとう', 'ございますわ、'],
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
console.log('OK: split e433/e442/e448/e536 -> e657..e660');
