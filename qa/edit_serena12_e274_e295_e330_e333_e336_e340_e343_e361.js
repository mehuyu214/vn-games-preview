// W2 セレナの12字行先頭8件（e274・e295・e330・e333・e336・e340・e343・e361）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。セレナ12字は12件（e274,e295,e330,e333,e336,e340,e343,e361,
//   e433,e442,e448,e536）、桜は最長11字、美咲104件、凛85件、優奈100件。
//   15字超は全作品で0件。
//   e274 はベルタ（face/char なし）、元の後続は jump=e457。
//   e295 はグレゴリー（face/char なし）、元の後続は jump=e159。
//   e330 はセレナ（face=serious・char=true）、元の後続は jump=e88。
//   e333 はセレナ（face=angry・char=true）、元の後続は jump=e104。
//   e336 はアラン（face/char なし）、元の後続は jump=e137。
//   e340 はグレゴリー（face/char なし）、元の後続は jump=e184。
//   e343 はセレナ（face=love・char=true）、元の後続は jump=e209。
//   e361 はセレナ（face=surprise・char=true）、元の後続は jump=e118。
// 方式は qa/edit_serena12_e179_e201_e231_e245_e251_e253_e255_e271.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（e274:3「判定、」／e295:3「ご理解」／
// e330:6「開かずの間、」／e333:4「アラン。」／e336:5「身分違いも」／
// e340:5「念のため、」／e343:7「好きだったの。」／e361:5「ありがとう」）。
// 新規ノード e649〜e656（セレナ、既存の e 番号の最大値は 648）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena12_e274_e295_e330_e333_e336_e340_e343_e361.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e274', 'e649', 3, '判定、', '誰のせいでもない。'],
  ['serena', 'e295', 'e650', 3, 'ご理解', 'いただけましたか。'],
  ['serena', 'e330', 'e651', 6, '開かずの間、', 'と呼ばれて。'],
  ['serena', 'e333', 'e652', 4, 'アラン。', '決めつけないで。'],
  ['serena', 'e336', 'e653', 5, '身分違いも', 'いいところだ。'],
  ['serena', 'e340', 'e654', 5, '念のため、', '申し添えます。'],
  ['serena', 'e343', 'e655', 7, '好きだったの。', '最初から。'],
  ['serena', 'e361', 'e656', 5, 'ありがとう', 'ございますわ！'],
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
console.log('OK: split e274/e295/e330/e333/e336/e340/e343/e361 -> e649..e656');
