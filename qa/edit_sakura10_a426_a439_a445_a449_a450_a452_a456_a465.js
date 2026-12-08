// W2 桜の10字行（a426・a439・a445・a449・a450・a452・a456・a465）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（13件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで桜の10字行は5件になる。
//   a426 はさくら（face=serious・char=true を後半へ継承）、元の後続は jump=a314。
//   a439 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a281。
//   a445 はミキ（face/char なし）、元の後続は jump=a343。
//   a449 は悠太（face/char なし）、元の後続は jump=a309。
//   a450 はさくら（face=sad・char=true を後半へ継承）、元の後続は jump=a352。
//   a452 は店主（face/char なし）、元の後続は jump=a63。
//   a456 はさくら（face=sad・char=true を後半へ継承）、元の後続は jump=a107。
//   a465 は悠太（face/char なし）、元の後続は jump=a211。
// 方式は qa/edit_sakura10_a383_a386_a387_a406_a411_a414_a418_a420.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a426:5「焼くのも、」／a439:6「おじいちゃん」／a445:4「さくらの」／a449:4「今のは、」／
// a450:6「変わらないね」／a452:6「一杯どうだ。」／a456:3「急に、」／a465:5「一枚ずつ、」。
// 新規ノード a781〜a788（桜、既存の a 番号の最大値は 780）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura10_a426_a439_a445_a449_a450_a452_a456_a465.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a426', 'a781', 5, '焼くのも、', '全部だめ。'],
  ['sakura', 'a439', 'a782', 6, 'おじいちゃん', 'との約束'],
  ['sakura', 'a445', 'a783', 4, 'さくらの', '後輩っしょ。'],
  ['sakura', 'a449', 'a784', 4, '今のは、', '嘘の顔だ）。'],
  ['sakura', 'a450', 'a785', 6, '変わらないね', '悠太は。'],
  ['sakura', 'a452', 'a786', 6, '一杯どうだ。', '自信作だ'],
  ['sakura', 'a456', 'a787', 3, '急に、', '使えなくなって'],
  ['sakura', 'a465', 'a788', 5, '一枚ずつ、', '確かめよう'],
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
console.log('OK: split a426/a439/a445/a449/a450/a452/a456/a465 -> a781..a788');
