// W2 凛の15字行先頭8件（c216・c223・c245・c251・c255・c256・c266・c318）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin15.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は15字（34件：c216・c223・c245・c251・c255・c256・c266・c318・c321・c322・c345・c369・c374・c375・c380・c381・c430・c435・c443・c452・c475・c476・c477・c483・c490・c494・c501・c502・c504・c507・c508・c512・c519・c521）。
//   桜の最長は14字、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   c216 は悠太（face/char なし）、元の後続は jump=c337。
//   c223 は高峰（face/char なし）、元の後続は jump=c315。
//   c245 は凛 face=pleasure・char=true・r18=true、元の後続は jump=c503。
//   c251 は凛 face=ecstasy・char=true・r18=true、元の後続は jump=c475。
//   c255 は凛 face=pleasure・char=true・r18=true、元の後続は jump=c476。
//   c256 は悠太（face/char なし）、元の後続は jump=c506。
//   c266 は凛 face=love・char=true、元の後続は jump=c477。
//   c318 は悠太（face/char なし）、元の後続は jump=c523。
// 方式は qa/edit_rin15_c93_c94_c125_c141_c146_c164_c210_c212.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c760〜c767（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin15_c216_c223_c245_c251_c255_c256_c266_c318.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c216', 'c760', 9, '小野寺さんは座って', 'てください。'],
  ['rin', 'c223', 'c761', 7, '助成金の継続が', '決まったそうだ。'],
  ['rin', 'c245', 'c762', 7, 'あっ……そこ、', 'だめ……んんっ、'],
  ['rin', 'c251', 'c763', 9, '全部、あなたの好き', 'にしていい。'],
  ['rin', 'c255', 'c764', 8, 'はぁ……はぁ……', '誤差、ゼロ……'],
  ['rin', 'c256', 'c765', 9, '距離ゼロ、ですね。', '……凛さん、'],
  ['rin', 'c266', 'c766', 9, '悠太、この子の名前', 'を考えたの。'],
  ['rin', 'c318', 'c767', 8, '言えないことが、', '多すぎました、'],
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
console.log('OK: split c216/c223/c245/c251/c255/c256/c266/c318 -> c760..c767');
