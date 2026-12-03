// W2 セレナの12字行先頭8件（e179・e201・e231・e245・e251・e253・e255・e271）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。セレナ12字は20件（e179,e201,e231,e245,e251,e253,e255,e271,e274,
//   e295,e330,e333,e336,e340,e343,e361,e433,e442,e448,e536）、桜は最長11字、美咲104件、凛85件、優奈100件。
//   15字超は全作品で0件。
//   e179 は悠太（face/char なし）、元の後続は jump=e375。
//   e201 はセレナ（face=shy・char=true）、元の後続は jump=e522。
//   e231 は悠太（face/char なし）、元の後続は jump=e525。
//   e245 はベルタ（face/char なし）、元の後続は jump=e449。
//   e251 は悠太（face/char なし）、元の後続は jump=e297。
//   e253 はベルタ（face/char なし）、元の後続は jump=e451。
//   e255 はセレナ（face=love・char=true・r18=true）、元の後続は jump=e390。
//   e271 はセレナ（face=sad・char=true）、元の後続は jump=e456。
// 方式は qa/edit_serena12_e63_e101_e105_e119_e132_e142_e143_e152.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（e179:5「……授業を」／e201:6「……始まり、」／
// e231:5「よろしく、」／e245:6「判定、読めば」／e251:4「セレナ。」／
// e253:6「判定、館に春」／e255:6「今夜は、先生」／e271:5「判定は……」）。
// 新規ノード e641〜e648（セレナ、既存の e 番号の最大値は 640）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena12_e179_e201_e231_e245_e251_e253_e255_e271.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e179', 'e641', 5, '……授業を', '続けましょう。'],
  ['serena', 'e201', 'e642', 6, '……始まり、', 'にしたいの。'],
  ['serena', 'e231', 'e643', 5, 'よろしく、', 'お願いします。'],
  ['serena', 'e245', 'e644', 6, '判定、読めば', '分かります。'],
  ['serena', 'e251', 'e645', 4, 'セレナ。', '改めて言います。'],
  ['serena', 'e253', 'e646', 6, '判定、館に春', 'が来ました。'],
  ['serena', 'e255', 'e647', 6, '今夜は、先生', 'じゃなくて、'],
  ['serena', 'e271', 'e648', 5, '判定は……', '保留、ですわ。'],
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
console.log('OK: split e179/e201/e231/e245/e251/e253/e255/e271 -> e641..e648');
