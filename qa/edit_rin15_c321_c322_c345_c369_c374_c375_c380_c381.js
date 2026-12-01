// W2 凛の15字行先頭8件（c321・c322・c345・c369・c374・c375・c380・c381）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin15.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は15字（26件：c321・c322・c345・c369・c374・c375・c380・c381・c430・c435・c443・c452・c475・c476・c477・c483・c490・c494・c501・c502・c504・c507・c508・c512・c519・c521）。
//   桜の最長は14字、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   c321 は凛 face=serious・char=true、元の後続は jump=c529。
//   c322 は悠太（face/char なし）、元の後続は jump=c37。
//   c345 は凛 face=surprise・char=true、元の後続は jump=c13。
//   c369 は悠太（face/char なし）、元の後続は jump=c151。
//   c374 は真壁（face/char なし）、元の後続は jump=c547。
//   c375 は真壁（face/char なし）、元の後続は jump=c190。
//   c380 は悠太（face/char なし）、元の後続は jump=c640。
//   c381 は凛 face=pleasure・char=true・r18=true、元の後続は jump=c242。
// 方式は qa/edit_rin15_c216_c223_c245_c251_c255_c256_c266_c318.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c768〜c775（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin15_c321_c322_c345_c369_c374_c375_c380_c381.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c321', 'c768', 8, '……言えるはず、', 'ないでしょう、'],
  ['rin', 'c322', 'c769', 8, '……間違いなく、', '立ち直れない。'],
  ['rin', 'c345', 'c770', 9, 'どういうことなの、', 'これは一体。'],
  ['rin', 'c369', 'c771', 8, '凛さん、一人じゃ', 'なく、二人で。'],
  ['rin', 'c374', 'c772', 7, '訂正の理由は、', '何だったのかな、'],
  ['rin', 'c375', 'c773', 6, 'しないんだ、', '君たちは、正直に。'],
  ['rin', 'c380', 'c774', 8, '全工程、私が記録', 'しましたから、'],
  ['rin', 'c381', 'c775', 10, '心臓が、うるさいの、', '聞こえる。'],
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
console.log('OK: split c321/c322/c345/c369/c374/c375/c380/c381 -> c768..c775');
