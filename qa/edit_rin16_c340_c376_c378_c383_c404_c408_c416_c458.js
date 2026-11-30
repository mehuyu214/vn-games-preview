// W2 凛の16字行（c340・c376・c378・c383・c404・c408・c416・c458）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin16.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は16字（14件：c340・c376・c378・c383・c404・c408・c416・c458・c469・c487・c492・c495・c499・c514）。
//   桜15字、美咲12字、優奈12字、セレナの最長は16字（13件）。
//   c340 は悠太、元の後続は jump=c276。c376 は高峰、元の後続は jump=c191。
//   c378 は凛、face=surprise・char=true、元の後続は jump=c200。c383 は凛、face=love・char=true・r18=true、元の後続は jump=c258。
//   c404 は凛、face=sleepy・char=true、元の後続は jump=c126。c408 は小野寺、元の後続は jump=c142。
//   c416 は小野寺、元の後続は jump=c532。c458 は真壁、元の後続は jump=c164。
// 方式は qa/edit_rin16_c201_c257_c259_c284_c285_c290_c325_c331.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c730〜c737（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin16_c340_c376_c378_c383_c404_c408_c416_c458.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c340', 'c730', 10, '凛さん、俺のことは、', 'どうなるの。'],
  ['rin', 'c376', 'c731', 11, 'よく直した、立派だよ、', '二人とも。'],
  ['rin', 'c378', 'c732', 9, 'なのに、どうして、', 'そこまで……。'],
  ['rin', 'c383', 'c733', 10, '……ふふ、ねえ悠太、', 'ありがとう。'],
  ['rin', 'c404', 'c734', 9, 'だけ、付き合って、', '悠太、お願い。'],
  ['rin', 'c408', 'c735', 8, '私、私のせいで、', 'きっと私の……。'],
  ['rin', 'c416', 'c736', 10, '　貼り間違えたのは、', '私なんです、'],
  ['rin', 'c458', 'c737', 12, '凛さんの様子はどうだい、', '最近は。'],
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
console.log('OK: split c340/c376/c378/c383/c404/c408/c416/c458 -> c730..c737');
