// W2 桜の15字行8件（a76・a77・a80・a85・a95・a97・a107・a110）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura15.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は15字（51件：a76・a77・a80・a85・a95・a97・a107・a110・a118・a121・a144・a145・a148・a154・a157・a162・a165・a196・a204・a217・a222・a225・a226・a243・a246・a253・a257・a268・a269・a276・a290・a303・a308・a310・a323・a324・a325・a326・a327・a329・a333・a334・a336・a341・a344・a350・a355・a357・a361・a362・a364）。
//   凛の最長は15字（50件）、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   a76 はミキ、元の後続は a77（逐次）。a77 は店主、元の後続は a78（逐次）。
//   a80 は悠太、元の後続は a81（逐次）。a85 はさくら face=smile・char=true、元の後続は a86（逐次）。
//   a95 はミキ、元の後続は a96（逐次）。a97 はミキ、元の後続は a98（逐次）。
//   a107 はミキ、元の後続は a108（逐次）。a110 はミキ、元の後続は a111（逐次）。
// 方式は qa/edit_sakura15_a02_a16_a20_a21_a29_a54_a55_a74.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a498〜a505（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura15_a76_a77_a80_a85_a95_a97_a107_a110.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a76', 'a498', 8, '顔、赤いっしょ。', '現像いらずだね'],
  ['sakura', 'a77', 'a499', 8, '若いのはいいな。', 'ワシも昔は――'],
  ['sakura', 'a80', 'a500', 8, '（話を逸らす速度', 'だけは一流だ）'],
  ['sakura', 'a85', 'a501', 9, '悠太、そこ立って。', '逆光がいいの'],
  ['sakura', 'a95', 'a502', 5, 'はいはい。', '桜の下で二人、撮影ね'],
  ['sakura', 'a97', 'a503', 12, 'ほら、シャッター切るよ。', '笑えー'],
  ['sakura', 'a107', 'a504', 3, 'は？　', '昨日まで平気だったじゃん'],
  ['sakura', 'a110', 'a505', 4, 'あたし、', '会場に文句言ってくる！'],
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
console.log('OK: split a76/a77/a80/a85/a95/a97/a107/a110 -> a498..a505');
