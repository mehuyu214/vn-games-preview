// W2 優奈の10字行（d549・d553・d561・d575・d579・d585・d591・d598）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（64件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は56件になる。
//   d549 は優奈（face=ecstasy・char=true を後半へ継承）、元の後続は jump=d259。
//   d553 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d195。
//   d561 は悠太（face/char なし）、元の後続は jump=d753。
//   d575 は優奈（face=smile・char=true を後半へ継承）、元の後続は jump=d269。
//   d579 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d368。
//   d585 は白鳥（face/char なし）、元の後続は jump=d357。
//   d591 は悠太（face/char なし）、元の後続は jump=d26。
//   d598 は悠太（face/char なし）、元の後続は jump=d398。
// 方式は qa/edit_yuna10_d467_d480_d502_d506_d509_d512_d537_d538.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d549:7「離れたくない、」／d553:4「理由を、」／d561:6「新しい糸と、」／d575:5「悠太さん、」／
// d579:3「それは」／d585:6「さあ、座って」／d591:5「本来ここに」／d598:5「今からでも」。
// 新規ノード d1411〜d1418（優奈、既存の d 番号の最大値は 1410）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d549_d553_d561_d575_d579_d585_d591_d598.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd549', 'd1411', 7, '離れたくない、', '今夜は'],
  ['yuna', 'd553', 'd1412', 4, '理由を、', '話しますから'],
  ['yuna', 'd561', 'd1413', 6, '新しい糸と、', '古い糊。'],
  ['yuna', 'd575', 'd1414', 5, '悠太さん、', '閉館ですよ'],
  ['yuna', 'd579', 'd1415', 3, 'それは', '変わりません。'],
  ['yuna', 'd585', 'd1416', 6, 'さあ、座って', '座って。'],
  ['yuna', 'd591', 'd1417', 5, '本来ここに', '無いはずで'],
  ['yuna', 'd598', 'd1418', 5, '今からでも', '遅くない。'],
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
console.log('OK: split d549/d553/d561/d575/d579/d585/d591/d598 -> d1411..d1418');
