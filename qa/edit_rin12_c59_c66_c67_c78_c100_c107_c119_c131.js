// W2 凛の12字行（c59・c66・c67・c78・c100・c107・c119・c131）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は77件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c59 は悠太（face/char なし）、元の後続は jump=c444。
//   c66 は高峰（face/char なし）、元の後続は jump=c305。
//   c67 は凛（face=serious・char=true）、元の後続は jump=c396。
//   c78 は悠太（face/char なし）、元の後続は jump=c328。
//   c100 は凛（face=serious・char=true）、元の後続は jump=c332。
//   c107 は悠太（face/char なし）、元の後続は jump=c514。
//   c119 は悠太（face/char なし）、元の後続は jump=c448。
//   c131 は悠太（face/char なし）、元の後続は jump=c405。
// 方式は qa/edit_rin12_c05_c10_c13_c22_c30_c37_c40_c41.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（c59:8「（教授の字……？」／c66:6「データは人を」／
// c67:6「……肝に銘じ」／c78:6「昼に言われて」／c100:8「小野寺は帰るの。」／
// c107:7「事実ですから。」／c119:6「（帰らなくて」／c131:7「コーヒーです、」）。
// 新規ノード c918〜c925（凛、既存の c 番号の最大値は 917）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c59_c66_c67_c78_c100_c107_c119_c131.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c59', 'c918', 8, '（教授の字……？', '　これ、'],
  ['rin', 'c66', 'c919', 6, 'データは人を', '裏切らんよ。'],
  ['rin', 'c67', 'c920', 6, '……肝に銘じ', 'ます、教授。'],
  ['rin', 'c78', 'c921', 6, '昼に言われて', 'も困ります、'],
  ['rin', 'c100', 'c922', 8, '小野寺は帰るの。', '命令よ。'],
  ['rin', 'c107', 'c923', 7, '事実ですから。', 'n数1の、'],
  ['rin', 'c119', 'c924', 6, '（帰らなくて', '正解だった。'],
  ['rin', 'c131', 'c925', 7, 'コーヒーです、', '熱いやつ。'],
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
console.log('OK: split c59/c66/c67/c78/c100/c107/c119/c131 -> c918..c925');
