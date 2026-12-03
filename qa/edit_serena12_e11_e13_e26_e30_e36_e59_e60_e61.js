// W2 セレナの12字行先頭8件（e11・e13・e26・e30・e36・e59・e60・e61）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。セレナ12字は36件、桜は最長11字、美咲104件、凛85件、優奈100件。
//   15字超は全作品で0件。
//   e11 はセレナ（face=smile・char=true）、元の後続は jump=e291。
//   e13 はセレナ（face=shy・char=true）、元の後続は jump=e292。
//   e26 は悠太（face/char なし）、元の後続は jump=e319。
//   e30 はセレナ（face=laugh・char=true）、元の後続は jump=e398。
//   e36 は悠太（face/char なし）、元の後続は jump=e302。
//   e59 はセレナ（face=smile・char=true）、元の後続は jump=e327。
//   e60 は悠太（face/char なし）、元の後続は jump=e293。
//   e61 はセレナ（face=wink・char=true）、元の後続は jump=e406。
// 方式は qa/edit_sakura12_a391_a393_a425_a428_a471_a504.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（e11:5「お待ちして」／e13:6「いいえ、まだ」／
// e26:7「（訂正した瞬間」／e30:6「五十年、あの」／e36:6「今の朗読……」／
// e59:6「あら、優しい」／e60:6「嘘じゃなくて」／e61:5「嘘と配慮は」）。
// 新規ノード e625〜e632（セレナ、既存の e 番号の最大値は 624）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena12_e11_e13_e26_e30_e36_e59_e60_e61.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e11', 'e625', 5, 'お待ちして', 'おりましたわ。'],
  ['serena', 'e13', 'e626', 6, 'いいえ、まだ', 'まだですわ。'],
  ['serena', 'e26', 'e627', 7, '（訂正した瞬間', '、笑った。'],
  ['serena', 'e30', 'e628', 6, '五十年、あの', '口調ですわ。'],
  ['serena', 'e36', 'e629', 6, '今の朗読……', '正直、すごい'],
  ['serena', 'e59', 'e630', 6, 'あら、優しい', '嘘ですわね。'],
  ['serena', 'e60', 'e631', 6, '嘘じゃなくて', '、配慮です。'],
  ['serena', 'e61', 'e632', 5, '嘘と配慮は', '紙一重ですわ。'],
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
console.log('OK: split e11/e13/e26/e30/e36/e59/e60/e61 -> e625..e632');
