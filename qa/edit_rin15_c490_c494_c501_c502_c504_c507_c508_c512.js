// W2 凛の15字行先頭8件（c490・c494・c501・c502・c504・c507・c508・c512）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin15.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は15字（10件：c490・c494・c501・c502・c504・c507・c508・c512・c519・c521）。
//   桜の最長は14字、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   c490 は悠太（face/char なし）、元の後続は jump=c120。
//   c494 は悠太（face/char なし）、元の後続は jump=c167。
//   c501 は悠太（face/char なし）、元の後続は jump=c226。
//   c502 は悠太（face/char なし）、元の後続は jump=c228。
//   c504 は凛 face=ecstasy・char=true・r18=true、元の後続は jump=c248。
//   c507 は悠太（face/char なし）、元の後続は jump=c261。
//   c508 は悠太（face/char なし）、元の後続は jump=c268。
//   c512 は悠太（face/char なし）、元の後続は jump=c53。
// 方式は qa/edit_rin15_c430_c435_c443_c452_c475_c476_c477_c483.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c784〜c791（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin15_c490_c494_c501_c502_c504_c507_c508_c512.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c490', 'c784', 10, '守りたくなるんです、', 'あの子を。'],
  ['rin', 'c494', 'c785', 7, '絶対に言うな、', '俺、ここは黙れ）'],
  ['rin', 'c501', 'c786', 11, '無駄じゃなかったんだ、', '本当に）'],
  ['rin', 'c502', 'c787', 9, '俺も話があります、', '今夜、必ず。'],
  ['rin', 'c504', 'c788', 10, 'ああっ、だめ、悠太、', 'もう……！'],
  ['rin', 'c507', 'c789', 10, '約束します、凛さん、', '一生です。'],
  ['rin', 'c508', 'c790', 11, '最初の共同研究ですね、', 'これは。'],
  ['rin', 'c512', 'c791', 11, '文句は言わせませんよ、', '誰にも。'],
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
console.log('OK: split c490/c494/c501/c502/c504/c507/c508/c512 -> c784..c791');
