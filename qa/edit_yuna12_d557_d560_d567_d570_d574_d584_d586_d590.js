// W2 優奈の12字行（d557・d560・d567・d570・d574・d584・d586・d590）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は60件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d557 は白鳥（face/char なし）、元の後続は jump=d802。
//   d560 は優奈（face=smile・char=true）、元の後続は jump=d389。
//   d567 は榊（face/char なし）、元の後続は jump=d369。
//   d570 は優奈（face=sad・char=true）、元の後続は jump=d150。
//   d574 は優奈（face=smile・char=true）、元の後続は jump=d411。
//   d584 は白鳥（face/char なし）、元の後続は jump=d470。
//   d586 は悠太（face/char なし）、元の後続は jump=d176。
//   d590 は優奈（face=serious・char=true）、元の後続は jump=d41。
// 方式は qa/edit_yuna12_d494_d495_d498_d503_d513_d524_d541_d545.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d557:4「ずっと、」／d560:6「窓際の席の、」／d567:4「名前は、」／d570:5「誤魔化して」／
// d574:6「……特別に、」／d584:6「……大きくな」／d586:7「下手ですけど、」／d590:8「……閉館ですよ、」。
// 新規ノード d1203〜d1210（優奈、既存の d 番号の最大値は 1202）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d557_d560_d567_d570_d574_d584_d586_d590.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd557', 'd1203', 4, 'ずっと、', '見ていましたよ、'],
  ['yuna', 'd560', 'd1204', 6, '窓際の席の、', 'あの方です。'],
  ['yuna', 'd567', 'd1205', 4, '名前は、', '榊梓と言います。'],
  ['yuna', 'd570', 'd1206', 5, '誤魔化して', 'しまうところが'],
  ['yuna', 'd574', 'd1207', 6, '……特別に、', '許可します。'],
  ['yuna', 'd584', 'd1208', 6, '……大きくな', 'りましたね。'],
  ['yuna', 'd586', 'd1209', 7, '下手ですけど、', '気持ちです'],
  ['yuna', 'd590', 'd1210', 8, '……閉館ですよ、', '悠太さん'],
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
console.log('OK: split d557/d560/d567/d570/d574/d584/d586/d590 -> d1203..d1210');
