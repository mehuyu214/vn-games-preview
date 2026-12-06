// W2 桜の11字行（a278・a291・a301・a307・a309・a361・a373・a374）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜11字は21件、美咲は最長11字（116件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   a278 はさくら（face=sad・char=true）、元の後続は a279（jump なし）。
//   a291 は悠太（face/char なし）、元の後続は a292（jump なし）。
//   a301 は藤堂（face/char なし）、元の後続は jump=a408。
//   a307 はさくら（face=smile・char=true）、元の後続は jump=a386。
//   a309 は悠太（face/char なし）、元の後続は jump=a387。
//   a361 は藤堂（face/char なし）、元の後続は jump=a546。
//   a373 はミキ（face/char なし）、元の後続は jump=a94。
//   a374 はさくら（face=love・char=true）、元の後続は jump=a251。
// 方式は qa/edit_sakura11_a194_a213_a215_a233_a236_a237_a258_a273.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a278:5「明日、藤堂」／a291:5「ああ。来年」／a301:4「もし保管」／a307:3「渡すか」／
// a309:4「（さくら」／a361:6「古いフィルム」／a373:4「デートの」／a374:5「キス、して」。
// 新規ノード a720〜a727（桜、既存の a 番号の最大値は 719）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura11_a278_a291_a301_a307_a309_a361_a373_a374.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a278', 'a720', 5, '明日、藤堂', 'さんに渡すね'],
  ['sakura', 'a291', 'a721', 5, 'ああ。来年', 'も、その次も'],
  ['sakura', 'a301', 'a722', 4, 'もし保管', 'されていれば、'],
  ['sakura', 'a307', 'a723', 3, '渡すか', '開けるかは。その'],
  ['sakura', 'a309', 'a724', 4, '（さくら', 'は嘘がつけない'],
  ['sakura', 'a361', 'a725', 6, '古いフィルム', 'のことで、'],
  ['sakura', 'a373', 'a726', 4, 'デートの', '監視も兼ねてね'],
  ['sakura', 'a374', 'a727', 5, 'キス、して', '。ここで、今'],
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
console.log('OK: split a278/a291/a301/a307/a309/a361/a373/a374 -> a720..a727');
