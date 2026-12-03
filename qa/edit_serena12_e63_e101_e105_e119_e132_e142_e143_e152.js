// W2 セレナの12字行先頭8件（e63・e101・e105・e119・e132・e142・e143・e152）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。セレナ12字は28件、桜は最長11字、美咲104件、凛85件、優奈100件。
//   15字超は全作品で0件。
//   e63 は悠太（face/char なし）、元の後続は jump=e408。
//   e101 は悠太（face/char なし）、元の後続は jump=e308。
//   e105 はベルタ（face/char なし）、元の後続は jump=e420。
//   e119 はセレナ（face=love・char=true）、元の後続は jump=e421。
//   e132 はセレナ（face=shy・char=true）、元の後続は jump=e425。
//   e142 はセレナ（face=shy・char=true）、元の後続は jump=e369。
//   e143 はアラン（face/char なし）、元の後続は jump=e477。
//   e152 は悠太（face/char なし）、元の後続は jump=e371。
// 方式は qa/edit_serena12_e11_e13_e26_e30_e36_e59_e60_e61.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（e63:6「（判定、容赦」／e101:5「悠太です。」／
// e105:6「判定、この男」／e119:5「ありがとう」／e132:7「あら、わたくし」／
// e142:6「らしく、じゃ」／e143:6「じゃあ本物に」／e152:7「はは、演技です」）。
// 新規ノード e633〜e640（セレナ、既存の e 番号の最大値は 632）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena12_e63_e101_e105_e119_e132_e142_e143_e152.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e63', 'e633', 6, '（判定、容赦', 'ないな……。'],
  ['serena', 'e101', 'e634', 5, '悠太です。', 'よろしくお願い'],
  ['serena', 'e105', 'e635', 6, '判定、この男', 'は騒がしい。'],
  ['serena', 'e119', 'e636', 5, 'ありがとう', 'ございますわ。'],
  ['serena', 'e132', 'e637', 7, 'あら、わたくし', '嘘なんて、'],
  ['serena', 'e142', 'e638', 6, 'らしく、じゃ', '困りますわ。'],
  ['serena', 'e143', 'e639', 6, 'じゃあ本物に', 'なればいい。'],
  ['serena', 'e152', 'e640', 7, 'はは、演技です', 'よ、演技。'],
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
console.log('OK: split e63/e101/e105/e119/e132/e142/e143/e152 -> e633..e640');
