// W2 凛の14字行先頭8件（c170・c179・c220・c225・c227・c234・c247・c260）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin14.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は14字（45件）。
//   桜の最長は13字、セレナの最長は14字（27件）、美咲12字、優奈12字。15字超は全作品で0件。
//   c170 は凛（face=smile・char=true を後半へ継承）、元の後続は jump=c600。
//   c179 は真壁（face/char なし）、元の後続は jump=c517。
//   c220 は真壁（face/char なし）、元の後続は jump=c420。
//   c225 は悠太（face/char なし）、元の後続は jump=c501。
//   c227 は悠太（face/char なし）、元の後続は jump=c502。
//   c234 は凛（face=sad・char=true を後半へ継承）、元の後続は jump=c469。
//   c247 は凛（face=ecstasy・char=true・r18=true を後半へ継承）、元の後続は jump=c504。
//   c260 は悠太（face/char なし）、元の後続は jump=c507。
// 方式は qa/edit_rin14_c86_c111_c112_c115_c116_c128_c163_c166.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c810〜c817（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin14_c170_c179_c220_c225_c227_c234_c247_c260.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c170', 'c810', 7, '送信、完了。…', '…終わったわ、'],
  ['rin', 'c179', 'c811', 7, '誰のミスか、と', 'は聞いていない'],
  ['rin', 'c220', 'c812', 7, '完敗だ。うちも', '見習わないと。'],
  ['rin', 'c225', 'c813', 8, '（守れた。俺たち', 'の再実験は、'],
  ['rin', 'c227', 'c814', 8, 'はい。俺もです。', '……凛さん、'],
  ['rin', 'c234', 'c815', 7, 'あの夜、消して', 'と言った私を、'],
  ['rin', 'c247', 'c816', 6, 'ば、ばか……', '近所に聞こえ……'],
  ['rin', 'c260', 'c817', 6, 'データが証明', 'するまでもなく、'],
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
console.log('OK: split c170/c179/c220/c225/c227/c234/c247/c260 -> c810..c817');
