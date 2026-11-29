// W2 凛の18字行（c429・c432・c436・c444・c448・c456・c474・c484）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin18.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は18字（8件：c429・c432・c436・c444・c448・c456・c474・c484）。
//   桜17字、美咲12字、優奈12字、セレナの最長は18字（44件）。
//   c429 は凛（face=shy・char・r18）、元の後続は jump=c240。c432 は悠太、元の後続は jump=c265。
//   c436 は凛（face=serious・char）、元の後続は jump=c23。c444 は悠太、元の後続は jump=c60。
//   c448 は悠太、元の後続は jump=c120。c456 は高峰、元の後続は jump=c156。
//   c474 は悠太（r18）、元の後続は jump=c251。c484 は悠太、元の後続は jump=c36。
// 方式は qa/edit_rin18_c310_c337_c367_c386_c403_c410_c422_c428.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c669〜c676（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin18_c429_c432_c436_c444_c448_c456_c474_c484.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c429', 'c669', 11, '今夜は、女として見て、', '悠太、お願い。'],
  ['rin', 'c432', 'c670', 10, '俺たちの家に、二人で', '帰るんですから。'],
  ['rin', 'c436', 'c671', 9, '忘れてちょうだい、', 'いいわね、約束よ。'],
  ['rin', 'c444', 'c672', 11, 'いつの書き込みなんだ、', '一体いつから）'],
  ['rin', 'c448', 'c673', 9, 'それだけは確かだ、', 'うん、間違いない）'],
  ['rin', 'c456', 'c674', 12, '照合の件、聞いているよ、', '事務局から。'],
  ['rin', 'c474', 'c675', 10, '俺が合わせますから、', '怖くないですよ。'],
  ['rin', 'c484', 'c676', 10, '締切前のパニックで、', '列ごと、ですか。'],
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
console.log('OK: split c429/c432/c436/c444/c448/c456/c474/c484 -> c669..c676');
