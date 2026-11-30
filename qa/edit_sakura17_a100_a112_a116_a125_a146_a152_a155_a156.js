// W2 桜の17字行（a100・a112・a116・a125・a146・a152・a155・a156）の分割（文面不変・分割のみ）
// 実測（qa/measure_17.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は17字（23件：a100・a112・a116・a125・a146・a152・a155・a156・a164・a172・a179・a183・a194・a198・a199・a201・a233・a249・a280・a285・a314・a345・a346）。
//   凛17字（37件）、セレナ17字（27件）、美咲12字、優奈12字。
//   a100 はさくら（face=smile・char）、元の後続は jump=a354。
//   a112 は店主、元の後続は a113。
//   a116 はさくら（face=sad・char）、元の後続は a117。
//   a125 は店主、元の後続は a126。
//   a146 は悠太、元の後続は a147。
//   a152 はさくら（face=serious・char）、元の後続は jump=a314。
//   a155 は悠太、元の後続は a156。
//   a156 はさくら（face=smile・char）、元の後続は a157。
// 方式は qa/edit_sakura17_a04_a09_a15_a35_a45_a51_a81_a98.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a421〜a428（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura17_a100_a112_a116_a125_a146_a152_a155_a156.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a100', 'a421', 9, 'おじいちゃん、悠太', 'が好きだったな。'],
  ['sakura', 'a112', 'a422', 6, '……さくら。', '本当に、それでいいのか'],
  ['sakura', 'a116', 'a423', 8, '悠太、ごめんね。', '楽しみにしてたのに'],
  ['sakura', 'a125', 'a424', 9, 'ふん。好きに使え。', '若いもんの祭りだ'],
  ['sakura', 'a146', 'a425', 5, '（星、か。', '何かを話す気なのかもな）'],
  ['sakura', 'a152', 'a426', 7, 'うん。現像も、', '焼くのも、全部だめ。'],
  ['sakura', 'a155', 'a427', 9, '（大層な遺言だな。', '……誰だ、それ）'],
  ['sakura', 'a156', 'a428', 5, 'ねえ悠太。', '駅で会った日、覚えてる？'],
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
console.log('OK: split a100/a112/a116/a125/a146/a152/a155/a156 -> a421..a428');
