// W2 桜の10字行（a101・a104・a139・a145・a149・a153・a158・a162）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（45件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで桜の10字行は37件になる。
//   a101 は悠太（face/char なし）、元の後続は jump=a399。
//   a104 はさくら（face=sad・char=true を後半へ継承）、元の後続は次ノード a105。
//   a139 は悠太（face/char なし）、元の後続は次ノード a140。
//   a145 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a509。
//   a149 は悠太（face/char なし）、元の後続は次ノード a150。
//   a153 は悠太（face/char なし）、元の後続は次ノード a154。
//   a158 はさくら（face=smile・char=true を後半へ継承）、元の後続は次ノード a159。
//   a162 は藤堂（face/char なし）、元の後続は jump=a513。
// 方式は qa/edit_sakura10_a08_a14_a42_a56_a67_a75_a82_a96.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a101:5「（……目が」／a104:5「個展、中止」／a139:6「藤堂が探して」／a145:5「公園で、星」／
// a149:5「珍しいな。」／a153:5「最初のコマ」／a158:5「……うん。」／a162:4「おはよう」。
// 新規ノード a749〜a756（桜、既存の a 番号の最大値は 748）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura10_a101_a104_a139_a145_a149_a153_a158_a162.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a101', 'a749', 5, '（……目が', 'いい、か。'],
  ['sakura', 'a104', 'a750', 5, '個展、中止', 'になったの'],
  ['sakura', 'a139', 'a751', 6, '藤堂が探して', 'たやつか'],
  ['sakura', 'a145', 'a752', 5, '公園で、星', 'を撮るの。'],
  ['sakura', 'a149', 'a753', 5, '珍しいな。', '自分からか'],
  ['sakura', 'a153', 'a754', 5, '最初のコマ', 'の人……？'],
  ['sakura', 'a158', 'a755', 5, '……うん。', '偶然、だよ'],
  ['sakura', 'a162', 'a756', 4, 'おはよう', 'ございます。'],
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
console.log('OK: split a101/a104/a139/a145/a149/a153/a158/a162 -> a749..a756');
