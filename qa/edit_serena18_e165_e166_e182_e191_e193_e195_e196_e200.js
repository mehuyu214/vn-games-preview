// W2 セレナの18字行（e165・e166・e182・e191・e193・e195・e196・e200）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena18.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は18字（20件：e165・e166・e182・e191・e193・e195・e196・e200・e203・e209・e213・e215・e223・e225・e230・e239・e252・e265・e268・e279）。
//   桜17字、美咲12字、優奈12字、凛の最長は17字。
//   e165 は悠太、元の後続は e166。e166 はベルタ、元の後続は e167。
//   e182 は悠太、元の後続は e183。e191 はベルタ、元の後続は e192。
//   e193 はセレナ（face=shy・char）、元の後続は e194。
//   e195 はセレナ（face=serious・char）、元の後続は e196。e196 は悠太、元の後続は e197。
//   e200 は悠太、元の後続は e201。
// 方式は qa/edit_serena18_e143_e144_e145_e148_e149_e150_e156_e161.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e485〜e492（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena18_e165_e166_e182_e191_e193_e195_e196_e200.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e165', 'e485', 9, '（やっぱり！　全部', '演技だったのか！）'],
  ['serena', 'e166', 'e486', 9, '判定、私は最初から', '知っておりました。'],
  ['serena', 'e182', 'e487', 10, '（判定が、いちいち一', '番耳に痛い……）'],
  ['serena', 'e191', 'e488', 10, '判定、アランは良い男', '。惜しい方です。'],
  ['serena', 'e193', 'e489', 10, '先生、今夜、庭で待っ', 'てますわ。来て。'],
  ['serena', 'e195', 'e490', 9, '今日は、嘘なしで話', 'したいの。お願い。'],
  ['serena', 'e196', 'e491', 10, '（ですわ、が消えた…', '…。本気の顔だ）'],
  ['serena', 'e200', 'e492', 11, '終わりじゃなく、始まり', 'です。きっと。'],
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
console.log('OK: split e165/e166/e182/e191/e193/e195/e196/e200 -> e485..e492');
