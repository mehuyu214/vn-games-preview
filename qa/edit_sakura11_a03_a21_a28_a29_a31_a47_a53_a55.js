// W2 桜の11字行（a03・a21・a28・a29・a31・a47・a53・a55）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜11字は53件、美咲は最長11字（116件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   a03 は悠太（face/char なし）、元の後続は a04（jump なし）。
//   a21 は悠太（face/char なし）、元の後続は jump=a493。
//   a28 は悠太（face/char なし）、元の後続は a29（jump なし）。
//   a29 はさくら（face=smile・char=true）、元の後続は jump=a494。
//   a31 はさくら（face=wink・char=true）、元の後続は a32（jump なし）。
//   a47 はさくら（face=smile・char=true）、元の後続は a48（jump なし）。
//   a53 は悠太（face/char なし）、元の後続は a54（jump なし）。
//   a55 は悠太（face/char なし）、元の後続は jump=a496。
// 方式は qa/edit_serena11_e463_e503_e539_e544.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a03:5「さくら？　」／a21:5「（コーヒー」／a28:6「ああ。就職で」／a29:6「じゃあ、また」／
// a31:6「ふふ、冗談。」／a47:4「大丈夫。」／a53:5「言えない、」／a55:6「（今聞いても」。
// 新規ノード a688〜a695（桜、既存の a 番号の最大値は 687）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura11_a03_a21_a28_a29_a31_a47_a53_a55.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a03', 'a688', 5, 'さくら？　', 'なんでここに'],
  ['sakura', 'a21', 'a689', 5, '（コーヒー', '……だよな、'],
  ['sakura', 'a28', 'a690', 6, 'ああ。就職で', '、こっちに'],
  ['sakura', 'a29', 'a691', 6, 'じゃあ、また', '会えるね。'],
  ['sakura', 'a31', 'a692', 6, 'ふふ、冗談。', '……半分ね'],
  ['sakura', 'a47', 'a693', 4, '大丈夫。', 'なんでもないよ'],
  ['sakura', 'a53', 'a694', 5, '言えない、', 'があるんだな'],
  ['sakura', 'a55', 'a695', 6, '（今聞いても', '、答えない'],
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
console.log('OK: split a03/a21/a28/a29/a31/a47/a53/a55 -> a688..a695');
