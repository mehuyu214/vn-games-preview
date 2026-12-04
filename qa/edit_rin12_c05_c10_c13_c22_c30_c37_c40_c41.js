// W2 凛の12字行先頭8件（c05・c10・c13・c22・c30・c37・c40・c41）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は85件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c05 は悠太（face/char なし）、元の後続は jump=c343。
//   c10 は凛（face=serious・char=true）、元の後続は jump=c555。
//   c13 は悠太（face/char なし）、元の後続は jump=c391。
//   c22 は凛（face=serious・char=true）、元の後続は jump=c436。
//   c30 は悠太（face/char なし）、元の後続は jump=c519。
//   c37 は凛（face=serious・char=true）、元の後続は jump=c350。
//   c40 は悠太（face/char なし）、元の後続は jump=c541。
//   c41 は凛（face=sad・char=true）、元の後続は jump=c352。
// 方式は qa/edit_misaki12_b847_b849_b853_b887_b888_b893_b894_b935.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（c05:5「はい、8割」／c10:3「悠太、」／
// c13:6「（凛さんの手」／c22:6「今夜のことは」／c30:8「（なんだその例え」／
// c37:8「私が見つけたのは」／c40:6「高峰先生の、」／c41:6「だから消して」）。
// 新規ノード c910〜c917（凛、既存の c 番号の最大値は 909）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c05_c10_c13_c22_c30_c37_c40_c41.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c05', 'c910', 5, 'はい、8割', '終わりました。'],
  ['rin', 'c10', 'c911', 3, '悠太、', 'その図3、生データ'],
  ['rin', 'c13', 'c912', 6, '（凛さんの手', 'が止まった。'],
  ['rin', 'c22', 'c913', 6, '今夜のことは', '誤差範囲よ。'],
  ['rin', 'c30', 'c914', 8, '（なんだその例え', '。でも、'],
  ['rin', 'c37', 'c915', 8, '私が見つけたのは', '三日前。'],
  ['rin', 'c40', 'c916', 6, '高峰先生の、', '現役最後の研'],
  ['rin', 'c41', 'c917', 6, 'だから消して', 'ほしかった。'],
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
console.log('OK: split c05/c10/c13/c22/c30/c37/c40/c41 -> c910..c917');
