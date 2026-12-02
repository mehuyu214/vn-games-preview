// W2 セレナの14字行残り3件（e426・e432・e434）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena14.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は14字（3件：e426,e432,e434）。
//   桜の最長は13字、凛の最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   e426 はアラン（face/char なし）、元の後続は jump=e135。
//   e432 はグレゴリー（face/char なし）、元の後続は jump=e169。
//   e434 はセレナ（face=surprise・char=true を後半へ継承）、元の後続は jump=e176。
// 方式は qa/edit_serena14_e322_e326_e337_e344_e384_e415_e417_e419.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e586〜e588（セレナ、既存の e 番号の最大値は 585）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena14_e426_e432_e434.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e426', 'e586', 8, 'この館、使用人が', '一番正直だ。'],
  ['serena', 'e432', 'e587', 8, '彼女ご自身が判定', 'なさいます。'],
  ['serena', 'e434', 'e588', 7, 'そんな言い方、', 'ずるいですわ。'],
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
console.log('OK: split e426/e432/e434 -> e586..e588');
