// W2 凛の10字行先頭8件（c350・c352・c357・c368・c373・c381・c383・c384）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（68件）、桜は最長9字（0件）、
//   美咲は最長9字（0件）、優奈は最長9字（0件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c350 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c611。
//   c352 は凛（face=sad・char=true を後半へ継承）、元の後続は jump=c612。
//   c357 は真壁（face/char なし）、元の後続は jump=c565。
//   c368 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c830。
//   c373 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c569。
//   c381 は凛（face=pleasure・char=true・r18=true を後半へ継承）、元の後続は jump=c775。
//   c383 は凛（face=love・char=true・r18=true を後半へ継承）、元の後続は jump=c733。
//   c384 は凛（face=shy・char=true を後半へ継承）、元の後続は jump=c616。
// 方式は qa/edit_rin10_c334_c336_c337_c339_c340_c344_c346_c349.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c350:7「それから毎晩、」／c352:6「守る方法が、」／c357:5「発表資料は」／c368:7「それが研究者の」／
// c373:7「今日の最終は、」／c381:4「心臓が、」／c383:5「……ふふ、」／c384:6「でも私たち、」。
// 新規ノード c1142〜c1149（凛、既存の c 番号の最大値は 1141）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c350_c352_c357_c368_c373_c381_c383_c384.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c350', 'c1142', 7, 'それから毎晩、', '一人で'],
  ['rin', 'c352', 'c1143', 6, '守る方法が、', 'それしか'],
  ['rin', 'c357', 'c1144', 5, '発表資料は', '順調そうだ'],
  ['rin', 'c368', 'c1145', 7, 'それが研究者の', '矜持で'],
  ['rin', 'c373', 'c1146', 7, '今日の最終は、', 'これよ'],
  ['rin', 'c381', 'c1147', 4, '心臓が、', 'うるさいの、'],
  ['rin', 'c383', 'c1148', 5, '……ふふ、', 'ねえ悠太、'],
  ['rin', 'c384', 'c1149', 6, 'でも私たち、', '全部は話'],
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
console.log('OK: split c350/c352/c357/c368/c373/c381/c383/c384 -> c1142..c1149');
