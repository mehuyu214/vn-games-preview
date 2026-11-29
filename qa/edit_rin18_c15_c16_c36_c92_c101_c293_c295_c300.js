// W2 凛の18字行先頭8件（c15・c16・c36・c92・c101・c293・c295・c300）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin18.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は18字（24件：c15・c16・c36・c92・c101・c293・c295・c300・c310・c337・c367・c386・c403・c410・c422・c428・c429・c432・c436・c444・c448・c456・c474・c484）。
//   桜17字、美咲12字、優奈12字、セレナの最長は18字（44件）。
//   c15 は悠太、元の後続は jump=c346。c16 は凛（face=sad・char）、元の後続は jump=c509。
//   c36 は悠太、元の後続は jump=c322。c92 は悠太、元の後続は jump=c296。
//   c101 は小野寺、元の後続は jump=c297。c293 は小野寺、元の後続は jump=c72。
//   c295 は凛（face=serious・char）、元の後続は jump=c91。c300 は高峰、元の後続は jump=c195。
// 方式は qa/edit_sakura18_a263_a273_a301_a302_a311_a322_a332.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c653〜c660（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin18_c15_c16_c36_c92_c101_c293_c295_c300.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c15', 'c653', 8, 'え。……今、何て', '言いました、凛さん。'],
  ['rin', 'c16', 'c654', 8, '消して。今すぐ。', 'なかったことにして、'],
  ['rin', 'c36', 'c655', 10, '知らせたら、あの人は', '確実に崩れますね'],
  ['rin', 'c92', 'c656', 9, '真壁先生、一つだけ', '聞かせてください。'],
  ['rin', 'c101', 'c657', 9, 'で、でも……はいぃ', '……すみません……'],
  ['rin', 'c293', 'c658', 11, '何か大きな、取り返しの', 'つかない……。'],
  ['rin', 'c295', 'c659', 9, '再実験を終わらせる', 'だけよ、私たちは。'],
  ['rin', 'c300', 'c660', 10, '君たちは自力で直せた', '、それが答えだ。'],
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
console.log('OK: split c15/c16/c36/c92/c101/c293/c295/c300 -> c653..c660');
