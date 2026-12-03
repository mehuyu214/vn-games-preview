// W2 美咲の12字行先頭8件（b145・b176・b177・b179・b185・b227・b246・b252）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は88件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b145 は店長（face/char なし）、元の後続は jump=b736。
//   b176 は悠太（face/char なし）、元の後続は jump=b560。
//   b177 は美咲（face=serious・char なし）、元の後続は jump=b738。
//   b179 は美咲（face=surprise・char なし）、元の後続は jump=b584。
//   b185 は美咲（face=sad・char なし）、元の後続は jump=b640。
//   b227 は美咲（face=cry・char なし）、元の後続は jump=b614。
//   b246 は相沢（face/char なし）、元の後続は jump=b498。
//   b252 は美咲（face=sad・char=true）、元の後続は jump=b716。
// 方式は qa/edit_misaki12_b71_b77_b83_b86_b104_b119_b124_b127.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b145:6「美咲ちゃんの」／b176:6「中から、何か」／
// b177:5「写真……。」／b179:5「もう一枚、」／b185:3「うん。」／
// b227:5「それでも、」／b246:6「……無理を、」／b252:6「……わたし、」）。
// 新規ノード b1146〜b1153（美咲、既存の b 番号の最大値は 1145）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b145_b176_b177_b179_b185_b227_b246_b252.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b145', 'b1146', 6, '美咲ちゃんの', '雨シフトは、'],
  ['misaki', 'b176', 'b1147', 6, '中から、何か', '……細い筒？'],
  ['misaki', 'b177', 'b1148', 5, '写真……。', '若い男の人が、'],
  ['misaki', 'b179', 'b1149', 5, 'もう一枚、', '紙が入ってる。'],
  ['misaki', 'b185', 'b1150', 3, 'うん。', 'お父さんの友達が、'],
  ['misaki', 'b227', 'b1151', 5, 'それでも、', '返してくれた。'],
  ['misaki', 'b246', 'b1152', 6, '……無理を、', 'なさらずに。'],
  ['misaki', 'b252', 'b1153', 6, '……わたし、', '五年待って、'],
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
console.log('OK: split b145/b176/b177/b179/b185/b227/b246/b252 -> b1146..b1153');
