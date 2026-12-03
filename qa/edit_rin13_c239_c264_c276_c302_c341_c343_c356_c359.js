// W2 凛の13字行つづき8件（c239・c264・c276・c302・c341・c343・c356・c359）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin13.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は13字（31件）。
//   桜の最長は12字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   c239 は凛（face=shy・char=true・r18=true）、元の後続は jump=c429。
//   c264 は悠太（face/char なし）、元の後続は jump=c432。
//   c276 は凛（face=sad・char=true）、元の後続は jump=c317。
//   c302 は小野寺（face/char なし）、元の後続は jump=c528。
//   c341 は小野寺（face/char なし）、元の後続は jump=c281。
//   c343 は悠太（face/char なし）、元の後続は jump=c610。
//   c356 は悠太（face/char なし）、元の後続は jump=c637。
//   c359 は小野寺（face/char なし）、元の後続は jump=c86。
// 方式は qa/edit_rin13_c181_c195_c198_c200_c203_c206_c222_c238.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c879〜c886（凛、既存の c 番号の最大値は 878）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin13_c239_c264_c276_c302_c341_c343_c356_c359.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c239', 'c879', 7, '助手と先輩は今', '夜で終わり。'],
  ['rin', 'c264', 'c880', 5, '帰る場所、', '同じですもんね。'],
  ['rin', 'c276', 'c881', 7, 'あなたは優秀な', '助手だった。'],
  ['rin', 'c302', 'c882', 6, '先輩、本当に', '大丈夫ですか、'],
  ['rin', 'c341', 'c883', 6, '嘘ですよね、', '冗談ですよね！'],
  ['rin', 'c343', 'c884', 7, '凛さんの指示が', '正確なんで、'],
  ['rin', 'c356', 'c885', 6, '心当たりでも', 'あるんですか、'],
  ['rin', 'c359', 'c886', 8, '本当に、そんな、', '急に……。'],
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
console.log('OK: split c239/c264/c276/c302/c341/c343/c356/c359 -> c879..c886');
