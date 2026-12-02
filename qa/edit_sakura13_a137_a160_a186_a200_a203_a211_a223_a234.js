// W2 桜の13字行先頭8件（a137・a160・a186・a200・a203・a211・a223・a234）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura13_a11_a12_a25_a26_a33_a34_a41_a46.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は13字（32件）。
//   凛の最長は13字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   a137 は悠太（face/char なし）、元の後続は a138。
//   a160 はさくら（face=laugh・char=true を後半へ継承）、元の後続は a161。
//   a186 はミキ（face/char なし）、元の後続は a187。
//   a200 はさくら（face=laugh・char=true を後半へ継承）、元の後続は jump=a370。
//   a203 はさくら（face=sad・char=true を後半へ継承）、元の後続は a204。
//   a211 はさくら（face=confused・char=true を後半へ継承）、元の後続は a212。
//   a223 は藤堂（face/char なし）、元の後続は jump=a367。
//   a234 はさくら（face=smile・char=true を後半へ継承）、元の後続は a235。
// 方式は qa/edit_sakura13_a83_a87_a91_a103_a122_a126_a128_a130.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a618〜a625（桜、既存の a 番号の最大値は 617）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura13_a137_a160_a186_a200_a203_a211_a223_a234.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a137', 'a618', 7, '傘、忘れてな。', '……その缶は'],
  ['sakura', 'a160', 'a619', 7, '星、出てきた。', '……撮ろっか'],
  ['sakura', 'a186', 'a620', 8, '店主、氷の代わり', 'がそれ！？'],
  ['sakura', 'a200', 'a621', 5, '……うん。', 'うん、そうだね。'],
  ['sakura', 'a203', 'a622', 6, 'うん。わたし', 'も、楽になれる'],
  ['sakura', 'a211', 'a623', 5, 'うん。手、', '震えてる。わたし'],
  ['sakura', 'a223', 'a624', 7, '個展の件、会場', 'には私から。'],
  ['sakura', 'a234', 'a625', 8, 'おじいちゃんも、', '喜ぶと思う'],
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
console.log('OK: split a137/a160/a186/a200/a203/a211/a223/a234 -> a618..a625');
