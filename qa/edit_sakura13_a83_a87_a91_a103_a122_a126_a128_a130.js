// W2 桜の13字行先頭8件（a83・a87・a91・a103・a122・a126・a128・a130）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura13_a11_a12_a25_a26_a33_a34_a41_a46.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は13字（40件）。
//   凛の最長は13字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   a83 はさくら（face=laugh・char=true を後半へ継承）、元の後続は jump=a362。
//   a87 はさくら（face=wink・char=true を後半へ継承）、元の後続は a88。
//   a91 はミキ（face/char なし）、元の後続は a92。
//   a103 は悠太（face/char なし）、元の後続は a104。
//   a122 はさくら（face=cry・char=true を後半へ継承）、元の後続は jump=a129。
//   a126 はさくら（face=surprise・char=true を後半へ継承）、元の後続は a127。
//   a128 はさくら（face=shy・char=true を後半へ継承）、元の後続は jump=a129。
//   a130 はさくら（face=smile・char=true を後半へ継承）、元の後続は a131。
// 方式は qa/edit_sakura13_a50_a58_a61_a63_a69_a70_a71_a79.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a610〜a617（桜、既存の a 番号の最大値は 609）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura13_a83_a87_a91_a103_a122_a126_a128_a130.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a83', 'a610', 7, '……悠太って、', '昔からそう。'],
  ['sakura', 'a87', 'a611', 7, 'ツケで。五年分', 'たまってるし'],
  ['sakura', 'a91', 'a612', 7, 'あ、いたいた。', 'お二人さーん'],
  ['sakura', 'a103', 'a613', 7, 'さくら？　その', 'ポスター……'],
  ['sakura', 'a122', 'a614', 6, '……ごめん。', 'ほんとにごめん'],
  ['sakura', 'a126', 'a615', 6, '二人とも……', 'いいの、そんな'],
  ['sakura', 'a128', 'a616', 6, 'ありがとう。', '……ありがとう'],
  ['sakura', 'a130', 'a617', 9, '……なんでもない。', '古いだけ'],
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
console.log('OK: split a83/a87/a91/a103/a122/a126/a128/a130 -> a610..a617');
