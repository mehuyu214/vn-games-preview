// W2 凛の13字行先頭8件（c06・c52・c63・c72・c73・c89・c96・c108）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin13.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は13字（55件）。
//   桜の最長は12字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   c06 は凛（face=smile・char=true を後半へ継承）、元の後続は jump=c319。
//   c52 は悠太（face/char なし）、元の後続は jump=c512。
//   c63 は高峰（face/char なし）、元の後続は jump=c487。
//   c72 は悠太（face/char なし）、元の後続は jump=c356。
//   c73 は小野寺（face/char なし）、元の後続は jump=c542。
//   c89 は悠太（face/char なし）、元の後続は jump=c446。
//   c96 は悠太（face/char なし）、元の後続は jump=c361。
//   c108 は凛（face=laugh・char=true を後半へ継承）、元の後続は jump=c622。
// 方式は qa/edit_sakura13_a342_a352_a360_a366_a370_a378_a403_a409.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c855〜c862（凛、既存の c 番号の最大値は 854）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin13_c06_c52_c63_c72_c73_c89_c96_c108.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c06', 'c855', 7, 'お世辞はデータ', 'じゃないわ。'],
  ['rin', 'c52', 'c856', 7, '照合助手の業務', '範囲内です。'],
  ['rin', 'c63', 'c857', 7, 'やあ、みんな。', 'いい顔で徹夜'],
  ['rin', 'c72', 'c858', 7, 'ど、どうしたん', 'ですか急に。'],
  ['rin', 'c73', 'c859', 7, '先輩、最近ずっ', 'と夜遅くて。'],
  ['rin', 'c89', 'c860', 8, '凛さん。真壁先生', '、どこまで'],
  ['rin', 'c96', 'c861', 8, '凛さん、コーヒー', '淹れます。'],
  ['rin', 'c108', 'c862', 7, '……ふふ、言う', 'ようになった'],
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
console.log('OK: split c06/c52/c63/c72/c73/c89/c96/c108 -> c855..c862');
