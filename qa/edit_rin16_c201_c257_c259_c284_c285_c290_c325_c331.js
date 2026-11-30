// W2 凛の16字行（c201・c257・c259・c284・c285・c290・c325・c331）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin16.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は16字（22件：c201・c257・c259・c284・c285・c290・c325・c331・c340・c376・c378・c383・c404・c408・c416・c458・c469・c487・c492・c495・c499・c514）。
//   桜15字、美咲12字、優奈12字、セレナの最長は16字（13件）。
//   c201 は高峰、元の後続は jump=c497。c257 は凛、face=love・char=true・r18=true、元の後続は jump=c383。
//   c259 は凛、face=love・char=true、元の後続は jump=c430。c284 は凛、face=cry・char=true、元の後続は jump=c292。
//   c285 は悠太、元の後続は jump=c480。c290 は凛、face=cry・char=true、元の後続は jump=c435。
//   c325 は悠太、元の後続は jump=c530。c331 は真壁、元の後続は jump=c98。
// 方式は qa/edit_rin16_c45_c55_c65_c84_c99_c186_c190_c199.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c722〜c729（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin16_c201_c257_c259_c284_c285_c290_c325_c331.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c201', 'c722', 10, 'うん。いい研究室だよ', '、本当にね、'],
  ['rin', 'c257', 'c723', 4, '幸せよ。', '再現性も、きっと高いわ。'],
  ['rin', 'c259', 'c724', 5, 'ねえ悠太。', 'これからも、隣にいて。'],
  ['rin', 'c284', 'c725', 3, 'はい。', '教授の字、持っていきます。'],
  ['rin', 'c285', 'c726', 9, '（言いたいことは山', 'ほどあるのに、'],
  ['rin', 'c290', 'c727', 5, 'あなたも。', '……ありがとう、悠太。'],
  ['rin', 'c325', 'c728', 5, '……明日、', 'ちゃんと考えますから、'],
  ['rin', 'c331', 'c729', 6, '本気で頼む、', '彼女は大事な人材だ。'],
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
console.log('OK: split c201/c257/c259/c284/c285/c290/c325/c331 -> c722..c729');
