// W2 凛の14字行先頭8件（c346・c348・c365・c366・c368・c397・c405・c415）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin14.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は14字（29件）。
//   桜の最長は13字、セレナの最長は14字（27件）、美咲12字、優奈12字。15字超は全作品で0件。
//   c346 は悠太（face/char なし）、元の後続は jump=c16。
//   c348 は凛（face=angry・char=true を後半へ継承）、元の後続は jump=c560。
//   c365 は悠太（face/char なし）、元の後続は jump=c524。
//   c366 は凛（face=smile・char=true を後半へ継承）、元の後続は jump=c525。
//   c368 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c613。
//   c397 は凛（face=shy・char=true を後半へ継承）、元の後続は jump=c98。
//   c405 は悠太（face/char なし）、元の後続は jump=c643。
//   c415 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c646。
// 方式は qa/edit_rin14_c263_c267_c283_c304_c309_c312_c316_c326.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c826〜c833（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin14_c346_c348_c365_c366_c368_c397_c405_c415.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c346', 'c826', 10, '聞き間違いですよね、', 'きっと。'],
  ['rin', 'c348', 'c827', 7, '誰に口をきいて', 'いるか分かって'],
  ['rin', 'c365', 'c828', 9, '記録係は俺に任せて', 'ください、'],
  ['rin', 'c366', 'c829', 8, 'ここの値、元通り', '再現したわ。'],
  ['rin', 'c368', 'c830', 10, 'それが研究者の矜持で', 'しょう、'],
  ['rin', 'c397', 'c831', 8, '助かるわ、悠太、', 'いただくわ。'],
  ['rin', 'c405', 'c832', 9, '凛さん仕様の濃さで', '淹れました'],
  ['rin', 'c415', 'c833', 9, '責任は、すべて私に', 'あります、'],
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
console.log('OK: split c346/c348/c365/c366/c368/c397/c405/c415 -> c826..c833');
