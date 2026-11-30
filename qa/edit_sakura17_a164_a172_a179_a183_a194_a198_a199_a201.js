// W2 桜の17字行（a164・a172・a179・a183・a194・a198・a199・a201）の分割（文面不変・分割のみ）
// 実測（qa/measure_17.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は17字（15件：a164・a172・a179・a183・a194・a198・a199・a201・a233・a249・a280・a285・a314・a345・a346）。
//   凛17字（37件）、セレナ17字（27件）、美咲12字、優奈12字。
//   a164 は藤堂、元の後続は jump=a327。
//   a172 は藤堂、元の後続は jump=a319。
//   a179 は藤堂、元の後続は jump=a320。
//   a183 はさくら（face=shy・char）、元の後続は jump=a329。
//   a194 はさくら（face=serious・char）、元の後続は jump=a321。
//   a198 はさくら（face=surprise・char）、元の後続は a199（jump なし）。
//   a199 は悠太、元の後続は jump=a335。
//   a201 はさくら（face=sad・char）、元の後続は a202（jump なし）。
// 方式は qa/edit_sakura17_a100_a112_a116_a125_a146_a152_a155_a156.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a429〜a436（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura17_a164_a172_a179_a183_a194_a198_a199_a201.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a164', 'a429', 9, '支配人には、私から', '話を通しました。'],
  ['sakura', 'a172', 'a430', 8, '……頑固ですね。', '先代に、似ている。'],
  ['sakura', 'a179', 'a431', 8, '……ありません。', 'だからこそ、怖い。'],
  ['sakura', 'a183', 'a432', 6, '……悠太は、', 'そういうこと言うよね。'],
  ['sakura', 'a194', 'a433', 11, 'うん。おじいちゃんの、', '最後の約束。'],
  ['sakura', 'a198', 'a434', 9, 'ほんとに、いいの？', '　開けちゃうの？'],
  ['sakura', 'a199', 'a435', 9, 'ああ。じいちゃんは', '決めろと言った。'],
  ['sakura', 'a201', 'a436', 8, '……そうだよね。', '約束は、約束だよね'],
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
console.log('OK: split a164/a172/a179/a183/a194/a198/a199/a201 -> a429..a436');
