// W2 凛の15字行先頭8件（c430・c435・c443・c452・c475・c476・c477・c483）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin15.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は15字（18件：c430・c435・c443・c452・c475・c476・c477・c483・c490・c494・c501・c502・c504・c507・c508・c512・c519・c521）。
//   桜の最長は14字、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   c430 は凛 face=love・char=true、元の後続は jump=c260。
//   c435 は凛 face=cry・char=true、元の後続は jump=c291。
//   c443 は凛 face=sad・char=true、元の後続は jump=c58。
//   c452 は凛 face=serious・char=true、元の後続は jump=c650。
//   c475 は凛 face=ecstasy・char=true・r18=true、元の後続は jump=c252。
//   c476 は凛 face=pleasure・char=true・r18=true、元の後続は jump=c256。
//   c477 は凛 face=love・char=true、元の後続は jump=c267。
//   c483 は悠太（face/char なし）、元の後続は jump=c32。
// 方式は qa/edit_rin15_c321_c322_c345_c369_c374_c375_c380_c381.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c776〜c783（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin15_c430_c435_c443_c452_c475_c476_c477_c483.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c430', 'c776', 7, 'ずっとよ、約束', 'してちょうだい。'],
  ['rin', 'c435', 'c777', 9, '元気でね、じゃあ、', '私は行くわ。'],
  ['rin', 'c443', 'c778', 7, '目が疲れている', 'だけ、ほんとに。'],
  ['rin', 'c452', 'c779', 7, 'あなたは今日、', 'もう帰りなさい、'],
  ['rin', 'c475', 'c780', 8, '……全部、あげる', 'から、悠太に。'],
  ['rin', 'c476', 'c781', 7, '二人の距離が、', 'ゼロ、なの……。'],
  ['rin', 'c477', 'c782', 7, 'まっすぐ育つ、', 'いい名前を、ね。'],
  ['rin', 'c483', 'c783', 6, 'さすがに無理', 'があると思います。'],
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
console.log('OK: split c430/c435/c443/c452/c475/c476/c477/c483 -> c776..c783');
