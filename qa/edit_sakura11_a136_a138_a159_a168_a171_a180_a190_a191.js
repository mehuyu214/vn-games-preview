// W2 桜の11字行（a136・a138・a159・a168・a171・a180・a190・a191）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜11字は37件、美咲は最長11字（116件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   a136 はさくら（face=surprise・char=true）、元の後続は a137（jump なし）。
//   a138 はさくら（face=confused・char=true）、元の後続は jump=a378。
//   a159 は悠太（face/char なし）、元の後続は jump=a394。
//   a168 は藤堂（face/char なし）、元の後続は jump=a381。
//   a171 はさくら（face=serious・char=true）、元の後続は jump=a462。
//   a180 は悠太（face/char なし）、元の後続は jump=a396。
//   a190 はさくら（face=serious・char=true）、元の後続は a191（jump なし）。
//   a191 は悠太（face/char なし）、元の後続は a192（jump なし）。
// 方式は qa/edit_sakura11_a57_a66_a90_a94_a99_a105_a111_a114.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a136:5「ひゃっ……」／a138:6「こ、これは、」／a159:6「（今のは平ら」／a168:5「取引です。」／
// a171:5「出さない。」／a180:6「（この人も、」／a190:5「これ、」／a191:5「……俺だ。」。
// 新規ノード a704〜a711（桜、既存の a 番号の最大値は 703）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura11_a136_a138_a159_a168_a171_a180_a190_a191.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a136', 'a704', 5, 'ひゃっ……', 'ゆ、悠太！？'],
  ['sakura', 'a138', 'a705', 6, 'こ、これは、', 'その……。'],
  ['sakura', 'a159', 'a706', 6, '（今のは平ら', 'じゃない。'],
  ['sakura', 'a168', 'a707', 5, '取引です。', '若い方には、'],
  ['sakura', 'a171', 'a708', 5, '出さない。', '約束だから、'],
  ['sakura', 'a180', 'a709', 6, '（この人も、', 'フィルムに'],
  ['sakura', 'a190', 'a710', 3, 'これ、', 'フィルムの一枚目'],
  ['sakura', 'a191', 'a711', 5, '……俺だ。', 'これ、俺だろ'],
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
console.log('OK: split a136/a138/a159/a168/a171/a180/a190/a191 -> a704..a711');
