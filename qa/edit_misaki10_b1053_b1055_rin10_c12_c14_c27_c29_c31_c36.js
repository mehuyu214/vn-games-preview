// W2 美咲の10字行残り2件（b1053・b1055）と凛の10字行先頭6件（c12・c14・c27・c29・c31・c36）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js・qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（2件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は0件になる。
//   b1053 は店長（face/char なし）、元の後続は jump=b542。
//   b1055 は悠太（face/char なし）、元の後続は jump=b510。
//   c12 は凛（face=surprise・char=true を後半へ継承）、元の後続は jump=c677。
//   c14 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c482。
//   c27 は凛（face=angry・char=true を後半へ継承）、元の後続は jump=c348。
//   c29 は凛（face=sad・char=true を後半へ継承）、元の後続は jump=c392。
//   c31 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c349。
//   c36 は悠太（face/char なし）、元の後続は jump=c655。
// 方式は qa/edit_misaki10_b979_b981_b993_b1030_b1035_b1038_b1046_b1049.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b1053:6「なんとかなる」／b1055:5「って言って」／c12:4「見せて。」／c14:6「悠太、お願い」／
// c27:3「悠太。」／c29:5「……強情ね」／c31:5「分かった、」／c36:5「知らせたら」。
// 新規ノード b1481・b1482（美咲、既存の b 番号の最大値は 1480）、c1088〜c1093（凛、既存の c 番号の最大値は 1087）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b1053_b1055_rin10_c12_c14_c27_c29_c31_c36.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b1053', 'b1481', 6, 'なんとかなる', 'っしょ。'],
  ['misaki', 'b1055', 'b1482', 5, 'って言って', 'ましたね。'],
  ['rin', 'c12', 'c1088', 4, '見せて。', '……本当ね、'],
  ['rin', 'c14', 'c1089', 6, '悠太、お願い', 'がある。'],
  ['rin', 'c27', 'c1090', 3, '悠太。', '助手の分際で、'],
  ['rin', 'c29', 'c1091', 5, '……強情ね', '、ほんと。'],
  ['rin', 'c31', 'c1092', 5, '分かった、', '全部話す。'],
  ['rin', 'c36', 'c1093', 5, '知らせたら', '、あの人は'],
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
console.log('OK: split b1053/b1055/c12/c14/c27/c29/c31/c36 -> b1481/b1482/c1088..c1093');
