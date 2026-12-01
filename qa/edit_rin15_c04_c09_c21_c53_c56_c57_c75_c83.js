// W2 凛の15字行先頭8件（c04・c09・c21・c53・c56・c57・c75・c83）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin15.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は15字（50件：c04・c09・c21・c53・c56・c57・c75・c83・c93・c94・c125・c141・c146・c164・c210・c212・c216・c223・c245・c251・c255・c256・c266・c318・c321・c322・c345・c369・c374・c375・c380・c381・c430・c435・c443・c452・c475・c476・c477・c483・c490・c494・c501・c502・c504・c507・c508・c512・c519・c521）。
//   桜の最長は14字、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   c04 は凛 face=serious・char=true、元の後続は jump=c303。
//   c09 は悠太（face/char なし）、元の後続は jump=c481。
//   c21 は凛 face=sad・char=true、元の後続は jump=c347。
//   c53 は凛 face=smile・char=true、元の後続は jump=c485。
//   c56 は悠太（face/char なし）、元の後続は jump=c486。
//   c57 は凛 face=sad・char=true、元の後続は jump=c443。
//   c75 は小野寺（face/char なし）、元の後続は jump=c306。
//   c83 は凛 face=serious・char=true、元の後続は jump=c358。
// 方式は qa/edit_sakura15_a361_a362_a364.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c744〜c751（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin15_c04_c09_c21_c53_c56_c57_c75_c83.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c04', 'c744', 7, '悠太、そっちの', '照合は進んでる。'],
  ['rin', 'c09', 'c745', 9, '（小野寺さん、今日', 'も謝罪の回転'],
  ['rin', 'c21', 'c746', 6, 'いいの。……', 'ありがとう、悠太。'],
  ['rin', 'c53', 'c747', 9, '……再現性の高い、', 'いい返事ね。'],
  ['rin', 'c56', 'c748', 7, 'じゃあ、なんで', 'そんな寂しそうな'],
  ['rin', 'c57', 'c749', 6, '気のせいよ。', 'データの見すぎで、'],
  ['rin', 'c75', 'c750', 7, '違いますよね！', '　そうですよね、'],
  ['rin', 'c83', 'c751', 5, '真壁先生。', '何かご用でしょうか、'],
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
console.log('OK: split c04/c09/c21/c53/c56/c57/c75/c83 -> c744..c751');
