// W2 桜の13字行先頭8件（a238・a248・a249・a251・a254・a255・a266・a270）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura13_a11_a12_a25_a26_a33_a34_a41_a46.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は13字（24件）。
//   凛の最長は13字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   a238 はさくら（face=smile・char=true を後半へ継承）、元の後続は a239。
//   a248 はさくら（face=shy・char=true を後半へ継承）、元の後続は a249。
//   a249 は悠太（face/char なし）、元の後続は jump=a438。
//   a251 は悠太（face/char なし）、元の後続は a252。
//   a254 は悠太（face/char なし）、元の後続は a255。
//   a255 はさくら（face=love・char=true を後半へ継承）、元の後続は jump=a379。
//   a266 はさくら（face=shy・char=true を後半へ継承）、元の後続は a267。
//   a270 は店主（face/char なし）、元の後続は jump=a389。
// 方式は qa/edit_sakura13_a137_a160_a186_a200_a203_a211_a223_a234.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a626〜a633（桜、既存の a 番号の最大値は 625）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura13_a238_a248_a249_a251_a254_a255_a266_a270.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a238', 'a626', 7, 'じゃあ、ここに', '。鍵は二人で'],
  ['sakura', 'a248', 'a627', 7, '……ほんと？　', '嘘じゃなく？'],
  ['sakura', 'a249', 'a628', 6, 'お前の前で、', '嘘はつけない。'],
  ['sakura', 'a251', 'a629', 8, '（命令形の告白。', '反則だろ）'],
  ['sakura', 'a254', 'a630', 4, '俺もだ。', 'ゆっくりで、いいか'],
  ['sakura', 'a255', 'a631', 9, 'うん。悠太となら、', '大丈夫。'],
  ['sakura', 'a266', 'a632', 7, '悠太、あのね。', '……できたの'],
  ['sakura', 'a270', 'a633', 7, '……めでたい。', '一杯どうだ。'],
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
console.log('OK: split a238/a248/a249/a251/a254/a255/a266/a270 -> a626..a633');
