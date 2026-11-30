// W2 桜の16字行（a62・a66・a89・a99・a106・a108・a109・a123）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura16.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は16字（38件）。これがその先頭8件。
//   凛の最長も16字（30件）、セレナ16字（13件）、美咲12字、優奈12字。
//   a62 は店主、元の後続は a63。a66 はミキ、元の後続は a67。
//   a89 はさくら face=smile・char=true、元の後続は jump=a333。
//   a99 は悠太、元の後続は a100。a106 はさくら face=sad・char=true、元の後続は a107。
//   a108 はさくら face=smile・char=true、元の後続は a109。
//   a109 は悠太、元の後続は a110。a123 はミキ、元の後続は a124。いずれも end なし。
// 方式は qa/edit_sakura16_a10_a18_a19_a23_a24_a40_a52_a56.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// a123 はインデックス8が全角スペースのため cut=9（「！　」を前半末尾に置く）。
// 新規ノード a452〜a459（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura16_a62_a66_a89_a99_a106_a108_a109_a123.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a62', 'a452', 6, '搬入祝いだ。', '一杯どうだ。自信作だ'],
  ['sakura', 'a66', 'a453', 11, '先輩、プリント運んで。', '落とすなよ'],
  ['sakura', 'a89', 'a454', 7, 'はい、笑って。', '……ううん、違う。'],
  ['sakura', 'a99', 'a455', 11, 'ああ。お前のじいちゃん', 'のカメラで'],
  ['sakura', 'a106', 'a456', 6, '会場の都合。', '急に、使えなくなって'],
  ['sakura', 'a108', 'a457', 8, '……仕方ないよ。', '決まったことなの'],
  ['sakura', 'a109', 'a458', 7, '（声が平らだ。', '隠してる時の声だ）'],
  ['sakura', 'a123', 'a459', 9, 'じゃあ店でやろ！　', '壁、空いてるし'],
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
console.log('OK: split a62/a66/a89/a99/a106/a108/a109/a123 -> a452..a459');
