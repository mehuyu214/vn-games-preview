// W2 優奈の10字行（d607・d614・d637・d646・d660・d665・d670・d676）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（56件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は48件になる。
//   d607 は悠太（face/char なし）、元の後続は jump=d174。
//   d614 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d459。
//   d637 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d378。
//   d646 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d143b。
//   d660 は優奈（face=smile・char=true を後半へ継承）、元の後続は jump=d454。
//   d665 は白鳥（face/char なし）、元の後続は jump=d350。
//   d670 は園田（face/char なし）、元の後続は jump=d458。
//   d676 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d410。
// 方式は qa/edit_yuna10_d549_d553_d561_d575_d579_d585_d591_d598.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d607:6「栞を挟ませて」／d614:5「受け取って」／d637:5「開けてみて」／d646:4「どこにも」／
// d660:5「几帳面で、」／d665:4「『許可』」／d670:5「顔を見れば」／d676:5「今日中に、」。
// 新規ノード d1419〜d1426（優奈、既存の d 番号の最大値は 1418）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d607_d614_d637_d646_d660_d665_d670_d676.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd607', 'd1419', 6, '栞を挟ませて', 'ください'],
  ['yuna', 'd614', 'd1420', 5, '受け取って', 'ください。'],
  ['yuna', 'd637', 'd1421', 5, '開けてみて', 'ください。'],
  ['yuna', 'd646', 'd1422', 4, 'どこにも', 'ありません。'],
  ['yuna', 'd660', 'd1423', 5, '几帳面で、', '優しい字。'],
  ['yuna', 'd665', 'd1424', 4, '『許可』', 'の判子です。'],
  ['yuna', 'd670', 'd1425', 5, '顔を見れば', '分かるよ。'],
  ['yuna', 'd676', 'd1426', 5, '今日中に、', '言います。'],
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
console.log('OK: split d607/d614/d637/d646/d660/d665/d670/d676 -> d1419..d1426');
