// W2 凛の10字行先頭8件（c464・c465・c467・c468・c474・c478・c479・c484）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（44件）、桜は最長9字（0件）、
//   美咲は最長9字（0件）、優奈は最長9字（0件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c464 は真壁（face/char なし）、元の後続は jump=c592。
//   c465 は凛（face=sad・char=true を後半へ継承）、元の後続は jump=c593。
//   c467 は凛（face=smile・char=true を後半へ継承）、元の後続は jump=c651。
//   c468 は悠太（face/char なし）、元の後続は jump=c575。
//   c474 は悠太（r18=true を後半へ継承）、元の後続は jump=c675。
//   c478 は凛（face=laugh・char=true を後半へ継承）、元の後続は jump=c594。
//   c479 は悠太（end=true、後半へ継承）、元の後続はなし（ED）。
//   c484 は悠太（face/char なし）、元の後続は jump=c676。
// 方式は qa/edit_rin10_c438_c445_c446_c447_c450_c453_c455_c460.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c464:5「文句なし、」／c465:5「……でも、」／c467:3「教授、」／c468:6「何でも言って」／
// c474:2「俺が」／c478:7「それで異論は、」／c479:6「これからも、」／c484:4「締切前の」。
// 新規ノード c1166〜c1173（凛、既存の c 番号の最大値は 1165）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c464_c465_c467_c468_c474_c478_c479_c484.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c464', 'c1166', 5, '文句なし、', '合格だよ、'],
  ['rin', 'c465', 'c1167', 5, '……でも、', '今のは少し'],
  ['rin', 'c467', 'c1168', 3, '教授、', '行ってきます、'],
  ['rin', 'c468', 'c1169', 6, '何でも言って', 'ください'],
  ['rin', 'c474', 'c1170', 2, '俺が', '合わせますから、'],
  ['rin', 'c478', 'c1171', 7, 'それで異論は、', '認めな'],
  ['rin', 'c479', 'c1172', 6, 'これからも、', 'ずっと）'],
  ['rin', 'c484', 'c1173', 4, '締切前の', 'パニックで、'],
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
console.log('OK: split c464/c465/c467/c468/c474/c478/c479/c484 -> c1166..c1173');
