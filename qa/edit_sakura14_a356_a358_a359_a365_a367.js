// W2 桜の14字行の残り5件（a356・a358・a359・a365・a367）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura14.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は14字（5件：a356,a358,a359,a365,a367）。
//   凛の最長は14字（61件）、セレナの最長は14字（27件）、美咲・優奈は0件。15字超は全作品で0件。
// 方式は qa/edit_sakura14_a296_a300_a304_a318_a335_a343_a348_a351.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a589〜a593（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura14_a356_a358_a359_a365_a367.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a356', 'a589', 7, '悠太が、帰って', 'きてくれたから'],
  ['sakura', 'a358', 'a590', 8, '私はもう、怯える', 'のをやめます'],
  ['sakura', 'a359', 'a591', 8, '今から言うのは、', '全部ほんと。'],
  ['sakura', 'a365', 'a592', 9, 'フィルムの巻き方、', '覚えてる？'],
  ['sakura', 'a367', 'a593', 7, '全て元通りに。', '謝罪も、正式に'],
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
console.log('OK: split a356,a358,a359,a365,a367 -> a589-a593');
