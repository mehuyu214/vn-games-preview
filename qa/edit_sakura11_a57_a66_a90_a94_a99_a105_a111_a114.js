// W2 桜の11字行（a57・a66・a90・a94・a99・a105・a111・a114）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜11字は45件、美咲は最長11字（116件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   a57 は悠太（face/char なし）、元の後続は jump=a58。
//   a66 はミキ（face/char なし）、元の後続は jump=a453。
//   a90 は悠太（face/char なし）、元の後続は a91（jump なし）。
//   a94 は悠太（face/char なし）、元の後続は a95（jump なし）。
//   a99 は悠太（face/char なし）、元の後続は jump=a455。
//   a105 は悠太（face/char なし）、元の後続は a106（jump なし）。
//   a111 はさくら（face=serious・char=true）、元の後続は jump=a383。
//   a114 は悠太（face/char なし）、元の後続は jump=a392。
// 方式は qa/edit_sakura11_a03_a21_a28_a29_a31_a47_a53_a55.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a57:5「見てない。」／a66:3「先輩、」／a90:5「注文の多い」／a94:8「デートじゃない。」／
// a99:6「ああ。お前の」／a105:4「なんで。」／a111:4「やめて。」／a114:7「（逃げないのは」。
// 新規ノード a696〜a703（桜、既存の a 番号の最大値は 695）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura11_a57_a66_a90_a94_a99_a105_a111_a114.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a57', 'a696', 5, '見てない。', '……少し見た'],
  ['sakura', 'a66', 'a697', 3, '先輩、', 'プリント運んで。'],
  ['sakura', 'a90', 'a698', 5, '注文の多い', 'モデル業だな'],
  ['sakura', 'a94', 'a699', 8, 'デートじゃない。', '撮影だ'],
  ['sakura', 'a99', 'a700', 6, 'ああ。お前の', 'じいちゃん'],
  ['sakura', 'a105', 'a701', 4, 'なんで。', '搬入、明日だろ'],
  ['sakura', 'a111', 'a702', 4, 'やめて。', 'お願い、ミキ。'],
  ['sakura', 'a114', 'a703', 7, '（逃げないのは', '写真で、'],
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
console.log('OK: split a57/a66/a90/a94/a99/a105/a111/a114 -> a696..a703');
