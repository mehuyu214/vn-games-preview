// W2 桜の15字行8件（a165・a196・a204・a217・a222・a225・a226・a243）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura15.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は15字（35件：a165・a196・a204・a217・a222・a225・a226・a243・a246・a253・a257・a268・a269・a276・a290・a303・a308・a310・a323・a324・a325・a326・a327・a329・a333・a334・a336・a341・a344・a350・a355・a357・a361・a362・a364）。
//   凛の最長は15字（50件）、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   a165 はさくら face=angry・char=true、元の後続は a166（逐次）。
//   a196 はさくら face=smile・char=true、元の後続は jump=a356。
//   a204 は悠太、元の後続は a205（逐次）。
//   a217 はさくら face=sad・char=true、元の後続は jump=a350。
//   a222 は店主、元の後続は jump=a337。
//   a225 は藤堂、元の後続は jump=a358。
//   a226 はミキ、元の後続は a227（逐次）。
//   a243 はさくら face=smile・char=true、元の後続は jump=a368。
// 方式は qa/edit_sakura15_a118_a121_a144_a145_a148_a154_a157_a162.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a514〜a521（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura15_a165_a196_a204_a217_a222_a225_a226_a243.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a165', 'a514', 7, '……やっぱり、', 'あなただったんだ'],
  ['sakura', 'a196', 'a515', 6, 'うん。でも、', 'もう一人じゃない。'],
  ['sakura', 'a204', 'a516', 6, '（楽、の声が', '一番、平らだった）'],
  ['sakura', 'a217', 'a517', 6, '藤堂さんは、', '真逆だと思ってた。'],
  ['sakura', 'a222', 'a518', 6, 'あの人はな、', '口の堅い男だった。'],
  ['sakura', 'a225', 'a519', 7, '……皆さんで、', '決めてください。'],
  ['sakura', 'a226', 'a520', 6, 'よかった……', 'ほんと、よかったね'],
  ['sakura', 'a243', 'a521', 8, 'みんなのおかげ。', '……ねえ悠太。'],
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
console.log('OK: split a165/a196/a204/a217/a222/a225/a226/a243 -> a514..a521');
