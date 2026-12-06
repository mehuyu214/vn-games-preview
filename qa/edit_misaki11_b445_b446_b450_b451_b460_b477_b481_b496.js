// W2 美咲の11字行（b445・b446・b450・b451・b460・b477・b481・b496）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（68件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b445 は美咲（face=sad）、元の後続は jump=b52。
//   b446 は悠太（face/char なし）、元の後続は jump=b54。
//   b450 は美咲（face=serious）、元の後続は jump=b90。
//   b451 は美咲（face=surprise・char=true）、元の後続は jump=b821。
//   b460 は美咲（face=sad）、元の後続は jump=b172。
//   b477 は相沢（face/char なし）、元の後続は jump=b822。
//   b481 は美咲（face=serious）、元の後続は jump=b785。
//   b496 は相沢（face/char なし）、元の後続は jump=b867。
// 方式は qa/edit_misaki11_b393_b394_b408_b412_b424_b428_b432_b438.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b445:6「わたし、あの」／b446:5「先輩だけが」／b450:5「それだけの」／b451:6「何か、言って」／
// b460:5「返せても、」／b477:6「……ずっと、」／b481:5「　長いよ、」／b496:4「……ね、」。
// 新規ノード b1282〜b1289（美咲、既存の b 番号の最大値は 1281）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b445_b446_b450_b451_b460_b477_b481_b496.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b445', 'b1282', 6, 'わたし、あの', '日のことを'],
  ['misaki', 'b446', 'b1283', 5, '先輩だけが', '分かってる）'],
  ['misaki', 'b450', 'b1284', 5, 'それだけの', '理由で、五年'],
  ['misaki', 'b451', 'b1285', 6, '何か、言って', 'ましたか。'],
  ['misaki', 'b460', 'b1286', 5, '返せても、', '返せなくても'],
  ['misaki', 'b477', 'b1287', 6, '……ずっと、', '雨の日に。'],
  ['misaki', 'b481', 'b1288', 5, '　長いよ、', '夜勤だけど。'],
  ['misaki', 'b496', 'b1289', 4, '……ね、', 'そうでしょう。'],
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
console.log('OK: split b445/b446/b450/b451/b460/b477/b481/b496 -> b1282..b1289');
