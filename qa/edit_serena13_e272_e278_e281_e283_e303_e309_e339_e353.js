// W2 セレナの13字行次の8件（e272・e278・e281・e283・e303・e309・e339・e353）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena13.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は13字（12件）。
//   桜の最長は12字、凛の最長は12字、美咲12字、優奈12字。15字超は全作品で0件。
//   e272 はグレゴリー（face/char なし）、元の後続は jump=e394。
//   e278 はセレナ（face=cry・char=true）、元の後続は jump=e459。
//   e281 はベルタ（face/char なし）、元の後続は jump=e460。
//   e283 はベルタ（face/char なし）、元の後続は jump=e348。
//   e303 はセレナ（face=serious・char=true）、元の後続は jump=e40。
//   e309 は悠太（face/char なし）、元の後続は jump=e117。
//   e339 は悠太（face/char なし）、元の後続は jump=e175。
//   e353 はベルタ（face/char なし）、元の後続は jump=e50。
// 方式は qa/edit_serena13_e180_e187_e197_e211_e220_e247_e250_e265.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（e272:4「保留は、」／e278:5「猫の手も、」／
// e281:3「判定、」／e283:5「……判定、」／e303:6「ええ、その件」／
// e309:7「やりましょう、」／e339:6「認められたい」／e353:6「お茶が冷めて」）。
// 新規ノード e613〜e620（セレナ、既存の e 番号の最大値は 612）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena13_e272_e278_e281_e283_e303_e309_e339_e353.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e272', 'e613', 4, '保留は、', '不合格と同義です。'],
  ['serena', 'e278', 'e614', 5, '猫の手も、', '借りたいくらい、'],
  ['serena', 'e281', 'e615', 3, '判定、', 'お見送りは玄関まで。'],
  ['serena', 'e283', 'e616', 5, '……判定、', '先生は悪くない。'],
  ['serena', 'e303', 'e617', 6, 'ええ、その件', 'ですけれど……'],
  ['serena', 'e309', 'e618', 7, 'やりましょう、', 'セレナさん。'],
  ['serena', 'e339', 'e619', 6, '認められたい', 'んです、俺は。'],
  ['serena', 'e353', 'e620', 6, 'お茶が冷めて', 'しまいますよ。'],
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
console.log('OK: split e272/e278/e281/e283/e303/e309/e339/e353 -> e613..e620');
