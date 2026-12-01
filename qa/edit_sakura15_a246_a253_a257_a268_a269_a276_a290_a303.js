// W2 桜の15字行8件（a246・a253・a257・a268・a269・a276・a290・a303）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura15.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は15字（27件：a246・a253・a257・a268・a269・a276・a290・a303・a308・a310・a323・a324・a325・a326・a327・a329・a333・a334・a336・a341・a344・a350・a355・a357・a361・a362・a364）。
//   凛の最長は15字（50件）、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   a246 はさくら face=serious・char=true、元の後続は jump=a359。
//   a253 はさくら face=shy・char=true、元の後続は a254（逐次）。
//   a257 はさくら face=pleasure・char=true・r18=true、元の後続は jump=a338。
//   a268 はさくら face=love・char=true、元の後続は a269（逐次）。
//   a269 はミキ（face/char なし）、元の後続は a270（逐次）。
//   a276 はさくら face=love・char=true、end=true（EDノード）。
//   a290 はさくら face=smile・char=true、元の後続は a291（逐次）。
//   a303 はさくら face=serious・char=true、元の後続は jump=a195。
// 方式は qa/edit_sakura15_a165_a196_a204_a217_a222_a225_a226_a243.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a522〜a529（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura15_a246_a253_a257_a268_a269_a276_a290_a303.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a246', 'a522', 7, '悠太。わたし、', '嘘つかないから。'],
  ['sakura', 'a253', 'a523', 7, '緊張、してる。', 'わたし、初めてで'],
  ['sakura', 'a257', 'a524', 10, 'んっ……恥ずかしい、', '見ないで。'],
  ['sakura', 'a268', 'a525', 7, 'うん。お腹に、', '赤ちゃんがいるの'],
  ['sakura', 'a269', 'a526', 6, 'えええ！？　', 'あたし叔母さん！？'],
  ['sakura', 'a276', 'a527', 6, '悠太、灯里。', 'わたしたち家族だね'],
  ['sakura', 'a290', 'a528', 6, 'ねえ、悠太。', '来年も桜、撮ろうね'],
  ['sakura', 'a303', 'a529', 8, '悠太が来るまで、', '誰にも渡さずに'],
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
console.log('OK: split a246/a253/a257/a268/a269/a276/a290/a303 -> a522..a529');
