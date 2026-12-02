// W2 桜の13字行先頭8件（a50・a58・a61・a63・a69・a70・a71・a79）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura13_a11_a12_a25_a26_a33_a34_a41_a46.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は13字（48件）。
//   凛の最長は13字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   a50 はさくら（face=surprise・char=true を後半へ継承）、元の後続は a51。
//   a58 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a346。
//   a61 はミキ（face/char なし）、元の後続は a62。
//   a63 はミキ（face/char なし）、元の後続は a64。
//   a69 は悠太（face/char なし）、元の後続は a70。
//   a70 は店主（face/char なし）、元の後続は a71。
//   a71 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a365。
//   a79 は店主（face/char なし）、元の後続は jump=a377。
// 方式は qa/edit_sakura13_a11_a12_a25_a26_a33_a34_a41_a46.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a602〜a609（桜、既存の a 番号の最大値は 601）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura13_a50_a58_a61_a63_a69_a70_a71_a79.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a50', 'a602', 7, '……え。今の、', '嘘に見えた？'],
  ['sakura', 'a58', 'a603', 5, 'ねえ悠太、', 'お願いがあるの。'],
  ['sakura', 'a61', 'a604', 7, 'あたしも搬入、', '手伝うっしょ'],
  ['sakura', 'a63', 'a605', 7, '店主、それ祝杯', 'のつもり！？'],
  ['sakura', 'a69', 'a606', 7, '（重さの正体は', '責任だった）'],
  ['sakura', 'a70', 'a607', 5, '暗室の戸、', '半開きにするなよ'],
  ['sakura', 'a71', 'a608', 7, 'はーい。悠太、', 'こっち来て。'],
  ['sakura', 'a79', 'a609', 7, '……昔話はこの', 'へんにして。'],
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
console.log('OK: split a50/a58/a61/a63/a69/a70/a71/a79 -> a602..a609');
