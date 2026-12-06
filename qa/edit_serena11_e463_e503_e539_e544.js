// W2 セレナの11字行（e463・e503・e539・e544）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。セレナ11字は4件、桜は最長11字（53件）、
//   美咲は最長11字（116件）、凛は最長11字（93件）、優奈は最長10字（112件）。
//   12字超は全作品で0件。
//   e463 は悠太（face/char なし）、元の後続は jump=e46。
//   e503 は悠太（face/char なし）、元の後続は jump=e269。
//   e539 はセレナ（face=sad・char=true）、元の後続は jump=e233。
//   e544 は悠太（face/char なし）、元の後続は jump=e285。
// 方式は qa/edit_serena11_e388_e393_e404_e414_e416_e445_e447_e454.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e463:5「この笑顔は」／e503:5「一生現役で」／e539:8「おやすみなさい、」／e544:7「……お元気で。」。
// 新規ノード e717〜e720（セレナ、既存の e 番号の最大値は 716）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena11_e463_e503_e539_e544.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e463', 'e717', 5, 'この笑顔は', 'なんだ……）'],
  ['serena', 'e503', 'e718', 5, '一生現役で', '頑張ります。'],
  ['serena', 'e539', 'e719', 8, 'おやすみなさい、', '先生。'],
  ['serena', 'e544', 'e720', 7, '……お元気で。', '幸せに。'],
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
console.log('OK: split e463/e503/e539/e544 -> e717..e720');
