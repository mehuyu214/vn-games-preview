// W2 桜の17字行（a04・a09・a15・a35・a45・a51・a81・a98）の分割（文面不変・分割のみ）
// 実測（qa/measure_17.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は17字（31件：a04・a09・a15・a35・a45・a51・a81・a98・a100・a112・a116・a125・a146・a152・a155・a156・a164・a172・a179・a183・a194・a198・a199・a201・a233・a249・a280・a285・a314・a345・a346）。
//   凛17字（37件）、セレナ17字（27件）、美咲12字、優奈12字。
//   a04 はさくら（face=smile・char）、元の後続は jump=a325。
//   a09 はさくら（face=smile・char）、元の後続は jump=a316。
//   a15 はさくら（face=smile・char）、元の後続は a16。
//   a35 は藤堂、元の後続は jump=a301。
//   a45 はさくら（face=smile・char）、元の後続は a46。
//   a51 は悠太、元の後続は a52。
//   a81 はさくら（face=smile・char）、元の後続は jump=a353。
//   a98 はさくら（face=smile・char）、元の後続は jump=a326。
// 方式は qa/edit_serena18_e252_e265_e268_e279.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a413〜a420（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura17_a04_a09_a15_a35_a45_a51_a81_a98.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a04', 'a413', 9, 'えっとね、ちょうど', '通りかかったの。'],
  ['sakura', 'a09', 'a414', 7, '時間を置くと、', '像が浮かんでくるの。'],
  ['sakura', 'a15', 'a415', 8, '店主、ただいま。', '客じゃなくて、悠太'],
  ['sakura', 'a35', 'a416', 8, 'いえ。数十年前の', '未現像のロールを。'],
  ['sakura', 'a45', 'a417', 9, '……さ、仕事しよ。', '暗室、片付けるね'],
  ['sakura', 'a51', 'a418', 7, '見えた。お前、', '嘘つくと左手が止まる'],
  ['sakura', 'a81', 'a419', 9, 'ねえ、個展のメイン', '写真、迷ってて。'],
  ['sakura', 'a98', 'a420', 7, '……ねえ悠太。', 'この公園、覚えてる？'],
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
console.log('OK: split a04/a09/a15/a35/a45/a51/a81/a98 -> a413..a420');
