// W2 桜の14字行の次の8件（a296・a300・a304・a318・a335・a343・a348・a351）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura14.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は14字（13件：a296,a300,a304,a318,a335,a343,a348,a351,a356,a358,a359,a365,a367）。
//   凛の最長は14字（61件）、セレナの最長は14字（27件）、美咲・優奈は0件。15字超は全作品で0件。
// 方式は qa/edit_sakura14_a228_a230_a235_a244_a250_a260_a262_a287.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a581〜a588（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura14_a296_a300_a304_a318_a335_a343_a348_a351.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a296', 'a581', 8, '……うん。じゃあ', '、また明日ね'],
  ['sakura', 'a300', 'a582', 8, '悠太が帰るって、', '噂で聞いて。'],
  ['sakura', 'a304', 'a583', 10, 'わたしに、預けたの。', '死ぬ前に'],
  ['sakura', 'a318', 'a584', 7, '（駅の件にも、', '何かあるのか）'],
  ['sakura', 'a335', 'a585', 6, '決めるには、', '見るしかないだろ'],
  ['sakura', 'a343', 'a586', 9, '話には聞いてたよ、', '夏の男って'],
  ['sakura', 'a348', 'a587', 8, 'そう聞かされて、', '育ちました。'],
  ['sakura', 'a351', 'a588', 8, '知らない幸せも、', 'ありますから'],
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
console.log('OK: split a296,a300,a304,a318,a335,a343,a348,a351 -> a581-a588');
