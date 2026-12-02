// W2 凛の14字行先頭8件（c419・c421・c427・c428・c433・c439・c442・c480）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin14.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は14字（21件）。
//   桜の最長は13字、セレナの最長は14字（27件）、美咲12字、優奈12字。15字超は全作品で0件。
//   c419 は真壁（face/char なし）、元の後続は jump=c551。
//   c421 は悠太（face/char なし）、元の後続は jump=c222。
//   c427 は凛（face=love・char=true を後半へ継承）、元の後続は jump=c238。
//   c428 は悠太（face/char なし）、元の後続は jump=c668。
//   c433 は悠太（face/char なし）、元の後続は jump=c618。
//   c439 は悠太（face/char なし）、元の後続は jump=c553。
//   c442 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c56。
//   c480 は悠太（face/char なし）、元の後続は jump=c286。
// 方式は qa/edit_rin14_c346_c348_c365_c366_c368_c397_c405_c415.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c834〜c841（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin14_c419_c421_c427_c428_c433_c439_c442_c480.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c419', 'c834', 8, '一晩で、ここまで', '直したのか、'],
  ['rin', 'c421', 'c835', 8, '色々と、本当に、', '感謝します。'],
  ['rin', 'c427', 'c836', 7, '大好き、なの、', 'ずっと前から。'],
  ['rin', 'c428', 'c837', 8, '向こうにも確かに', 'あったんだ、'],
  ['rin', 'c433', 'c838', 9, '過去形になってる、', '俺たちは、'],
  ['rin', 'c439', 'c839', 6, '発表までに、', '間に合うんですか'],
  ['rin', 'c442', 'c840', 7, '賢い選択だわ、', '悠太、偉いわ。'],
  ['rin', 'c480', 'c841', 8, '一つも出てこない', '、情けない）'],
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
console.log('OK: split c419/c421/c427/c428/c433/c439/c442/c480 -> c834..c841');
