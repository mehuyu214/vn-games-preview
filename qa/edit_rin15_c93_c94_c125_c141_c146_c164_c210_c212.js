// W2 凛の15字行先頭8件（c93・c94・c125・c141・c146・c164・c210・c212）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin15.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は15字（42件：c93・c94・c125・c141・c146・c164・c210・c212・c216・c223・c245・c251・c255・c256・c266・c318・c321・c322・c345・c369・c374・c375・c380・c381・c430・c435・c443・c452・c475・c476・c477・c483・c490・c494・c501・c502・c504・c507・c508・c512・c519・c521）。
//   桜の最長は14字、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   c93 は真壁（face/char なし）、元の後続は jump=c309。
//   c94 は悠太（face/char なし）、元の後続は jump=c489。
//   c125 は凛 face=sleepy・char=true、元の後続は jump=c404。
//   c141 は小野寺（face/char なし）、元の後続は jump=c408。
//   c146 は悠太（face/char なし）、元の後続は jump=c516。
//   c164 は悠太（face/char なし）、元の後続は jump=c493。
//   c210 は悠太（face/char なし）、元の後続は jump=c500。
//   c212 は悠太（face/char なし）、元の後続は jump=c518。
// 方式は qa/edit_rin15_c04_c09_c21_c53_c56_c57_c75_c83.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c752〜c759（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin15_c93_c94_c125_c141_c146_c164_c210_c212.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c93', 'c752', 10, 'ああ、今年から厳しく', 'なってね。'],
  ['rin', 'c94', 'c753', 11, '（探るつもりが、こっち', 'が探られ'],
  ['rin', 'c125', 'c754', 9, '平気よ、まだ平気。', '……あと少し'],
  ['rin', 'c141', 'c755', 7, 'す、すみません', '……すみません、'],
  ['rin', 'c146', 'c756', 7, '凛さん。あの夜', 'のアクセスログ、'],
  ['rin', 'c164', 'c757', 9, '発表の仕上げです。', 'いつも通り、'],
  ['rin', 'c210', 'c758', 8, 'はい。……あの、', '凛さん。明日、'],
  ['rin', 'c212', 'c759', 7, '（心拍数が誤差', 'どころじゃない。'],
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
console.log('OK: split c93/c94/c125/c141/c146/c164/c210/c212 -> c752..c759');
