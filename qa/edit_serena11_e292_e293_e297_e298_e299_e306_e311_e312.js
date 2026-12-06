// W2 セレナの11字行（e292・e293・e297・e298・e299・e306・e311・e312）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。セレナ11字は28件、桜は最長11字（53件）、
//   美咲は最長11字（116件）、凛は最長11字（93件）、優奈は最長10字（112件）。
//   12字超は全作品で0件。
//   e292 はセレナ（face=shy・char=true）、元の後続は jump=e14。
//   e293 は悠太（face/char なし）、元の後続は jump=e61。
//   e297 は悠太（face/char なし）、元の後続は jump=e252。
//   e298 はベルタ（face/char なし）、元の後続は jump=e07。
//   e299 は悠太（face/char なし）、元の後続は jump=e17。
//   e306 は悠太（face/char なし）、元の後続は jump=e74。
//   e311 は悠太（face/char なし）、元の後続は jump=e242。
//   e312 はセレナ（face=smile・char=true）、元の後続は jump=e10。
// 方式は qa/edit_serena11_e200_e206_e207_e210_e219_e241_e289_e291.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e292:7「勉強はこれから」／e293:6「事情があるん」／e297:5「好きです、」／e298:7「荷物をお預かり」／
// e299:5「先に気づく」／e306:7「秘密でもあるん」／e311:7「セレナさんと、」／e312:6「しゃいました」。
// 新規ノード e693〜e700（セレナ、既存の e 番号の最大値は 692）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena11_e292_e293_e297_e298_e299_e306_e311_e312.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e292', 'e693', 7, '勉強はこれから', 'ですの。'],
  ['serena', 'e293', 'e694', 6, '事情があるん', 'でしょう。'],
  ['serena', 'e297', 'e695', 5, '好きです、', '愛してます。'],
  ['serena', 'e298', 'e696', 7, '荷物をお預かり', 'します。'],
  ['serena', 'e299', 'e697', 5, '先に気づく', 'のか……？）'],
  ['serena', 'e306', 'e698', 7, '秘密でもあるん', 'ですか。'],
  ['serena', 'e311', 'e699', 7, 'セレナさんと、', '二人で。'],
  ['serena', 'e312', 'e700', 6, 'しゃいました', 'わ、先生。'],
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
console.log('OK: split e292/e293/e297/e298/e299/e306/e311/e312 -> e693..e700');
