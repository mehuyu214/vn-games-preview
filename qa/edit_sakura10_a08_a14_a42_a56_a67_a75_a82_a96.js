// W2 桜の10字行（a08・a14・a42・a56・a67・a75・a82・a96）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで桜の10字行は45件になる。
//   a08 はさくら（face=wink・char=true を後半へ継承）、元の後続は次ノード a09。
//   a14 は店主（face/char なし）、元の後続は次ノード a15。
//   a42 は店主（face/char なし）、元の後続は次ノード a43。
//   a56 はミキ（face/char なし）、元の後続は jump=a451。
//   a67 は悠太（face/char なし）、元の後続は次ノード a68。
//   a75 はさくら（face=shy・char=true を後半へ継承）、元の後続は次ノード a76。
//   a82 は悠太（face/char なし）、元の後続は次ノード a83。
//   a96 はさくら（face=shy・char=true を後半へ継承）、元の後続は次ノード a97。
// 方式は qa/edit_yuna10_d1039_d1040_d1044_d1060_d1064_d1068_d1069_d1102.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a08:5「ふふ。現像」／a14:6「おう、さくら」／a42:6「ああ、預かっ」／a56:6「先輩、じっと」／
// a67:5「落とさない」／a75:5「ミキ、から」／a82:5「両方、撮り」／a96:5「ミキには敵」。
// 新規ノード a741〜a748（桜、既存の a 番号の最大値は 740）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura10_a08_a14_a42_a56_a67_a75_a82_a96.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a08', 'a741', 5, 'ふふ。現像', 'みたいだね'],
  ['sakura', 'a14', 'a742', 6, 'おう、さくら', '。客か？'],
  ['sakura', 'a42', 'a743', 6, 'ああ、預かっ', 'ておくよ'],
  ['sakura', 'a56', 'a744', 6, '先輩、じっと', '見すぎ。'],
  ['sakura', 'a67', 'a745', 5, '落とさない', '。……重っ'],
  ['sakura', 'a75', 'a746', 5, 'ミキ、から', 'かわないの'],
  ['sakura', 'a82', 'a747', 5, '両方、撮り', '直せばいい'],
  ['sakura', 'a96', 'a748', 5, 'ミキには敵', 'わないなあ'],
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
console.log('OK: split a08/a14/a42/a56/a67/a75/a82/a96 -> a741..a748');
