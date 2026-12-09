// W2 凛の10字行先頭8件（c490・c496・c498・c504・c507・c509・c529・c534）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（36件）、桜は最長9字（0件）、
//   美咲は最長9字（0件）、優奈は最長9字（0件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c490 は悠太（face/char なし）、元の後続は jump=c784。
//   c496 は悠太（face/char なし）、元の後続は jump=c713。
//   c498 は凛（face=shy・char=true を後半へ継承）、元の後続は jump=c207。
//   c504 は凛（face=ecstasy・char=true・r18=true を後半へ継承）、元の後続は jump=c788。
//   c507 は悠太（face/char なし）、元の後続は jump=c789。
//   c509 は凛（face=sad・char=true を後半へ継承）、元の後続は jump=c17。
//   c529 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c26。
//   c534 は悠太（face/char なし）、元の後続は jump=c274。
// 方式は qa/edit_rin10_c464_c465_c467_c468_c474_c478_c479_c484.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c490:4「守りたく」／c496:2「全部」／c498:6「心強かった、」／c504:4「ああっ、」／
// c507:6「約束します、」／c509:7「お願いだから、」／c529:3「こんな」／c534:4「本当に、」。
// 新規ノード c1174〜c1181（凛、既存の c 番号の最大値は 1173）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c490_c496_c498_c504_c507_c509_c529_c534.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c490', 'c1174', 4, '守りたく', 'なるんです、'],
  ['rin', 'c496', 'c1175', 2, '全部', '知っていたんだ、'],
  ['rin', 'c498', 'c1176', 6, '心強かった、', '本当に。'],
  ['rin', 'c504', 'c1177', 4, 'ああっ、', 'だめ、悠太、'],
  ['rin', 'c507', 'c1178', 6, '約束します、', '凛さん、'],
  ['rin', 'c509', 'c1179', 7, 'お願いだから、', '悠太。'],
  ['rin', 'c529', 'c1180', 3, 'こんな', '情けないこと。'],
  ['rin', 'c534', 'c1181', 4, '本当に、', '嘘みたいに。'],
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
console.log('OK: split c490/c496/c498/c504/c507/c509/c529/c534 -> c1174..c1181');
