// W2 美咲の11字行（b546・b547・b554・b556・b560・b606・b615・b632）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（52件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b546 は悠太（face/char なし）、元の後続は jump=b124。
//   b547 は悠太（face/char なし）、元の後続は jump=b792。
//   b554 は美咲（face/char なし）、元の後続は jump=b793。
//   b556 は藤井（face/char なし）、元の後続は jump=b102。
//   b560 は悠太（face/char なし）、元の後続は jump=b953。
//   b606 は悠太（face/char なし）、元の後続は jump=b915。
//   b615 は店長（face/char なし）、元の後続は jump=b383。
//   b632 は悠太（face/char なし）、元の後続は jump=b872。
// 方式は qa/edit_misaki11_b499_b509_b514_b518_b522_b531_b539_b541.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b546:5「……この店」／b547:3「店長、」／b554:5「傘、持って」／b556:5「……彼女、」／
// b560:4「　防水の」／b606:5「『相沢と、」／b615:6「……よかった、」／b632:5「今の店長に」。
// 新規ノード b1298〜b1305（美咲、既存の b 番号の最大値は 1297）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b546_b547_b554_b556_b560_b606_b615_b632.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b546', 'b1298', 5, '……この店', 'そのものだ）'],
  ['misaki', 'b547', 'b1299', 3, '店長、', '起きてますかね、'],
  ['misaki', 'b554', 'b1300', 5, '傘、持って', '……せめて、'],
  ['misaki', 'b556', 'b1301', 5, '……彼女、', 'って誰のこと'],
  ['misaki', 'b560', 'b1302', 4, '　防水の', 'ケースみたいな'],
  ['misaki', 'b606', 'b1303', 5, '『相沢と、', '傘の持ち主、'],
  ['misaki', 'b615', 'b1304', 7, '……よかった、', '本当に。'],
  ['misaki', 'b632', 'b1305', 5, '今の店長に', '引き継いだ、'],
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
console.log('OK: split b546/b547/b554/b556/b560/b606/b615/b632 -> b1298..b1305');
