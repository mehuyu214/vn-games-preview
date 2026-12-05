// W2 優奈の12字行（d615・d616・d621・d624・d633・d634・d651・d673）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は52件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d615 は白鳥（face/char なし）、元の後続は jump=d439。
//   d616 は優奈（face=sad・char=true）、元の後続は jump=d392。
//   d621 は優奈（face=serious・char=true）、元の後続は jump=d365。
//   d624 は優奈（face=smile・char=true）、元の後続は jump=d355。
//   d633 は優奈（face=sad・char=true）、元の後続は jump=d331。
//   d634 は優奈（face=serious・char=true）、元の後続は jump=d435。
//   d651 は優奈（face=sad・char=true）、元の後続は jump=d466。
//   d673 は園田（face/char なし）、元の後続は jump=d425。
// 方式は qa/edit_yuna12_d557_d560_d567_d570_d574_d584_d586_d590.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d615:7「今日は特別な日」／d616:6「わたしの言葉」／d621:4「今すぐ、」／d624:6「ありがとう、」／
// d633:6「直そうとした」／d634:7「半世紀の本に、」／d651:4「それは、」／d673:6「返しそびれて」。
// 新規ノード d1211〜d1218（優奈、既存の d 番号の最大値は 1210）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d615_d616_d621_d624_d633_d634_d651_d673.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd615', 'd1211', 7, '今日は特別な日', 'ですから。'],
  ['yuna', 'd616', 'd1212', 6, 'わたしの言葉', 'じゃ、ない。'],
  ['yuna', 'd621', 'd1213', 4, '今すぐ、', 'その本を返して。'],
  ['yuna', 'd624', 'd1214', 6, 'ありがとう、', 'ございます。'],
  ['yuna', 'd633', 'd1215', 6, '直そうとした', 'と思います。'],
  ['yuna', 'd634', 'd1216', 7, '半世紀の本に、', '今日の栞。'],
  ['yuna', 'd651', 'd1217', 4, 'それは、', '少しずるいです。'],
  ['yuna', 'd673', 'd1218', 6, '返しそびれて', 'しまってね。'],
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
console.log('OK: split d615/d616/d621/d624/d633/d634/d651/d673 -> d1211..d1218');
