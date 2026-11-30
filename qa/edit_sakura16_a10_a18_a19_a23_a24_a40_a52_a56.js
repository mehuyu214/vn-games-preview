// W2 桜の16字行（a10・a18・a19・a23・a24・a40・a52・a56）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura16.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は16字（46件）。これがその先頭8件。
//   凛の最長も16字（30件）、セレナ16字（13件）、美咲12字、優奈12字。
//   a10 は悠太、元の後続は a11。a18 はミキ、元の後続は jump=a343。
//   a19 は悠太、元の後続は a20。a23 はミキ、元の後続は a24。
//   a24 はさくら face=laugh・char=true、元の後続は a25。
//   a40 は悠太、元の後続は jump=a309。a52 はさくら face=sad・char=true、元の後続は jump=a352。
//   a56 はミキ、元の後続は a57。いずれも end なし。
// 方式は qa/edit_serena17_e260_e275_e277.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a444〜a451（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura16_a10_a18_a19_a23_a24_a40_a52_a56.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a10', 'a444', 8, '（褒め言葉として', '受け取っておく）'],
  ['sakura', 'a18', 'a445', 6, 'あたしミキ。', 'さくらの後輩っしょ。'],
  ['sakura', 'a19', 'a446', 7, '（夏の男。俺、', '季節物だったのか）'],
  ['sakura', 'a23', 'a447', 7, '先輩、それ謝礼', 'じゃなくて試練だよ'],
  ['sakura', 'a24', 'a448', 7, 'あはは。店主の', 'コーヒーは名物なの'],
  ['sakura', 'a40', 'a449', 6, '（――嘘だ。', '今のは、嘘の顔だ）。'],
  ['sakura', 'a52', 'a450', 6, '……昔から、', '変わらないね悠太は。'],
  ['sakura', 'a56', 'a451', 10, '先輩、じっと見すぎ。', '視線が熱いよ'],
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
console.log('OK: split a10/a18/a19/a23/a24/a40/a52/a56 -> a444..a451');
