// W2 凛の14字行先頭8件（c481・c485・c486・c489・c493・c500・c503・c506）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin14.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は14字（13件：c481,c485,c486,c489,c493,c500,c503,c506,c511,c513,c517,c527,c531）。
//   桜の最長は13字、セレナの最長は14字（27件）、美咲12字、優奈12字。15字超は全作品で0件。
//   c481 は悠太（face/char なし）、元の後続は jump=c10。
//   c485 は凛（face=smile・char=true を後半へ継承）、元の後続は jump=c54。
//   c486 は悠太（face/char なし）、元の後続は jump=c57。
//   c489 は悠太（face/char なし）、元の後続は jump=c95。
//   c493 は悠太（face/char なし）、元の後続は jump=c165。
//   c500 は悠太（face/char なし）、元の後続は jump=c211。
//   c503 は凛（face=pleasure・char=true・r18=true を後半へ継承）、元の後続は jump=c246。
//   c506 は悠太（face/char なし）、元の後続は jump=c257。
// 方式は qa/edit_rin14_c419_c421_c427_c428_c433_c439_c442_c480.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c842〜c849（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin14_c481_c485_c486_c489_c493_c500_c503_c506.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c481', 'c842', 7, '数だけは異常に', '高いんだよな）'],
  ['rin', 'c485', 'c843', 8, 'ありがとう、悠太', '、心強いわ。'],
  ['rin', 'c486', 'c844', 8, '顔をするんですか', '、凛さんは。'],
  ['rin', 'c489', 'c845', 8, 'てる、完全に出し', '抜かれてる）'],
  ['rin', 'c493', 'c846', 8, '完璧ですよ、真壁', '先生、ええ。'],
  ['rin', 'c500', 'c847', 8, '全部終わったら、', '話があって。'],
  ['rin', 'c503', 'c848', 8, '悠太ぁ、待って、', 'そこは……。'],
  ['rin', 'c506', 'c849', 8, '幸せですか、今、', 'この瞬間は。'],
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
console.log('OK: split c481/c485/c486/c489/c493/c500/c503/c506 -> c842..c849');
