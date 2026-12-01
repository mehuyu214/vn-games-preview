// W2 桜の15字行8件（a118・a121・a144・a145・a148・a154・a157・a162）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura15.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は15字（43件：a118・a121・a144・a145・a148・a154・a157・a162・a165・a196・a204・a217・a222・a225・a226・a243・a246・a253・a257・a268・a269・a276・a290・a303・a308・a310・a323・a324・a325・a326・a327・a329・a333・a334・a336・a341・a344・a350・a355・a357・a361・a362・a364）。
//   凛の最長は15字（50件）、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   a118 はさくら face=sad・char=true、元の後続は a119（逐次）。
//   a121 は悠太、元の後続は a122（逐次）。
//   a144 はさくら face=smile・char=true、元の後続は a145（逐次）。
//   a145 はさくら face=smile・char=true、元の後続は a146（逐次）。
//   a148 はさくら face=smile・char=true、元の後続は a149（逐次）。
//   a154 はさくら face=smile・char=true、元の後続は jump=a380。
//   a157 は悠太、元の後続は a158（逐次）。
//   a162 は藤堂、元の後続は a163（逐次）。
// 方式は qa/edit_sakura15_a76_a77_a80_a85_a95_a97_a107_a110.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a506〜a513（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura15_a118_a121_a144_a145_a148_a154_a157_a162.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a118', 'a506', 7, '……言えない。', '今は、言えないの'],
  ['sakura', 'a121', 'a507', 9, 'お前の平らな声が、', 'そう言ってる'],
  ['sakura', 'a144', 'a508', 5, 'ねえ悠太。', '明日の夜、空いてる？'],
  ['sakura', 'a145', 'a509', 10, '公園で、星を撮るの。', '付き合って'],
  ['sakura', 'a148', 'a510', 9, 'おじいちゃんの話、', 'してもいい？'],
  ['sakura', 'a154', 'a511', 8, 'フィルムの一枚目', 'に写ってる人。'],
  ['sakura', 'a157', 'a512', 6, 'ああ。偶然、', '通りかかったんだろ'],
  ['sakura', 'a162', 'a513', 10, 'おはようございます。', '失礼します'],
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
console.log('OK: split a118/a121/a144/a145/a148/a154/a157/a162 -> a506..a513');
