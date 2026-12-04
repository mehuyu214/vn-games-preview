// W2 美咲の12字行先頭8件（b464・b469・b482・b490・b500・b511・b534・b548）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は56件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b464 は店長（face/char なし）、元の後続は jump=b204。
//   b469 は悠太（face/char なし）、元の後続は jump=b268。
//   b482 は悠太（face/char なし）、元の後続は jump=b703。
//   b490 は美咲（face=serious・char なし）、元の後続は jump=b139。
//   b500 は藤井（face/char なし）、元の後続は jump=b251。
//   b511 は美咲（face=smile・char=true）、元の後続は jump=b118。
//   b534 は美咲（face=smile・char=true）、元の後続は jump=b680。
//   b548 は悠太（face/char なし）、元の後続は jump=b347。
// 方式は qa/edit_misaki12_b373_b378_b389_b397_b413_b416_b417_b449.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b464:5「若いもんに」／b469:4「本当に、」／
// b482:6「……相沢さん」／b490:5「決まりで、」／b500:4「またね。」／
// b511:4「約束ね。」／b534:4「五年が、」／b548:6「回りそうな溝」）。
// 新規ノード b1178〜b1185（美咲、既存の b 番号の最大値は 1177）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b464_b469_b482_b490_b500_b511_b534_b548.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b464', 'b1178', 5, '若いもんに', '任せる夜もある'],
  ['misaki', 'b469', 'b1179', 4, '本当に、', '俺でいいんですか'],
  ['misaki', 'b482', 'b1180', 6, '……相沢さん', 'じゃなくて、'],
  ['misaki', 'b490', 'b1181', 5, '決まりで、', 'そうなってるの'],
  ['misaki', 'b500', 'b1182', 4, 'またね。', '雨の日に、きっと'],
  ['misaki', 'b511', 'b1183', 4, '約束ね。', '逃げちゃ駄目だよ'],
  ['misaki', 'b534', 'b1184', 4, '五年が、', '終わったんだね。'],
  ['misaki', 'b548', 'b1185', 6, '回りそうな溝', 'があります。'],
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
console.log('OK: split b464/b469/b482/b490/b500/b511/b534/b548 -> b1178..b1185');
