// W2 美咲の10字行先頭8件（b502・b510・b513・b516・b536・b543・b552・b563）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（74件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は66件になる。
//   b502 は美咲（face=smile・char=true を後半へ継承）、元の後続は jump=b730。
//   b510 は悠太（face/char なし）、元の後続は jump=b788。
//   b513 は悠太（face/char なし）、元の後続は jump=b130。
//   b516 は美咲（face=shy を後半へ継承）、元の後続は jump=b265。
//   b536 は悠太（face/char なし）、元の後続は jump=b72。
//   b543 は美咲（face=sad・char=true を後半へ継承）、元の後続は jump=b705。
//   b552 は悠太（face/char なし）、元の後続は jump=b682。
//   b563 は美咲（face=serious・char=true を後半へ継承）、元の後続は jump=b352。
// 方式は qa/edit_misaki10_b456_b457_b461_b470_b473_b487_b497_b501.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b502:5「供養しよう」／b510:4「あの男の」／b513:3「でも、」／b516:4「今日で、」／
// b536:5「俺、ここに」／b543:5「今は、まだ」／b552:6「俺は、ずっと」／b563:5「今日こそ、」。
// 新規ノード b1409〜b1416（美咲、既存の b 番号の最大値は 1408）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b502_b510_b513_b516_b536_b543_b552_b563.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b502', 'b1409', 5, '供養しよう', '、二人で。'],
  ['misaki', 'b510', 'b1410', 4, 'あの男の', '友人だって。'],
  ['misaki', 'b513', 'b1411', 3, 'でも、', '否定できない）'],
  ['misaki', 'b516', 'b1412', 4, '今日で、', '待つのは卒業'],
  ['misaki', 'b536', 'b1413', 5, '俺、ここに', 'いますから'],
  ['misaki', 'b543', 'b1414', 5, '今は、まだ', '話せない。'],
  ['misaki', 'b552', 'b1415', 6, '俺は、ずっと', '前から、'],
  ['misaki', 'b563', 'b1416', 5, '今日こそ、', '返します。'],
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
console.log('OK: split b502/b510/b513/b516/b536/b543/b552/b563 -> b1409..b1416');
