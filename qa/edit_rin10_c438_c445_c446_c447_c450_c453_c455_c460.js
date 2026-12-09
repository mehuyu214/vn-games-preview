// W2 凛の10字行先頭8件（c438・c445・c446・c447・c450・c453・c455・c460）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（52件）、桜は最長9字（0件）、
//   美咲は最長9字（0件）、優奈は最長9字（0件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c438 は悠太（face/char なし）、元の後続は jump=c590。
//   c445 は高峰（face/char なし）、元の後続は jump=c69。
//   c446 は悠太（face/char なし）、元の後続は jump=c709。
//   c447 は悠太（face/char なし）、元の後続は jump=c107。
//   c450 は凛（face=sleepy・char=true を後半へ継承）、元の後続は jump=c649。
//   c453 は凛（face=surprise・char=true を後半へ継承）、元の後続は jump=c573。
//   c455 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c154。
//   c460 は真壁（face/char なし）、元の後続は jump=c711。
// 方式は qa/edit_rin10_c388_c392_c399_c406_c407_c416_c426_c432.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c438:8「アクセスログも、」／c445:4「ははは、」／c446:4「知ってる」／c447:4「、今のも」／
// c450:4「誤差なく」／c453:5「……あなた」／c455:3「十分、」／c460:3「文句の」。
// 新規ノード c1158〜c1165（凛、既存の c 番号の最大値は 1157）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c438_c445_c446_c447_c450_c453_c455_c460.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c438', 'c1158', 8, 'アクセスログも、', '証拠'],
  ['rin', 'c445', 'c1159', 4, 'ははは、', '忘れてたよ。'],
  ['rin', 'c446', 'c1160', 4, '知ってる', 'んでしょう、'],
  ['rin', 'c447', 'c1161', 4, '、今のも', '寸分違わず。'],
  ['rin', 'c450', 'c1162', 4, '誤差なく', '起こしてね、'],
  ['rin', 'c453', 'c1163', 5, '……あなた', '、怖い子ね'],
  ['rin', 'c455', 'c1164', 3, '十分、', '戦えるはずよ。'],
  ['rin', 'c460', 'c1165', 3, '文句の', 'つけようがない'],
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
console.log('OK: split c438/c445/c446/c447/c450/c453/c455/c460 -> c1158..c1165');
