// W2 凛の13字行残り7件（c518・c526・c539・c545・c563・c716・c725）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin13.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は13字（7件）。
//   桜の最長は12字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   c518 は悠太（face/char なし）、元の後続は jump=c213。
//   c526 は真壁（face/char なし）、元の後続は jump=c186。
//   c539 は悠太（face/char なし）、元の後続は jump=c177。
//   c545 は凛（face=angry・char=true）、元の後続は jump=c183。
//   c563 は凛（face=surprise・char=true）、元の後続は jump=c52。
//   c716 は高峰（face/char なし）、元の後続は jump=c488。
//   c725 は凛（face=cry・char=true）、元の後続は jump=c292。
// 方式は qa/edit_rin13_c437_c440_c462_c473_c488_c497_c499_c516.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c903〜c909（凛、既存の c 番号の最大値は 902）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin13_c518_c526_c539_c545_c563_c716_c725.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c518', 'c903', 7, 'もはや計測不能', 'だ、これは）'],
  ['rin', 'c526', 'c904', 7, '実に、興味深い', 'じゃないか。'],
  ['rin', 'c539', 'c905', 7, '終わるはずなん', 'だ、きっと）'],
  ['rin', 'c545', 'c906', 7, 'お願い、やめて', '、頼むから。'],
  ['rin', 'c563', 'c907', 7, '本当にいいの、', '後悔しない。'],
  ['rin', 'c716', 'c908', 7, '誤差ゼロで進ん', 'でいるのかい'],
  ['rin', 'c725', 'c909', 7, '教授の字、持っ', 'ていきます。'],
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
console.log('OK: split c518/c526/c539/c545/c563/c716/c725 -> c903..c909');
