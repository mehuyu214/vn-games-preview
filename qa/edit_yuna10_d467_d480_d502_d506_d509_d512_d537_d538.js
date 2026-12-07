// W2 優奈の10字行（d467・d480・d502・d506・d509・d512・d537・d538）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（72件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は64件になる。
//   d467 は園田（face/char なし）、元の後続は jump=d74。
//   d480 は悠太（face/char なし）、元の後続は jump=d63。
//   d502 は優奈（face=sad・char=true を後半へ継承）、元の後続は jump=d55。
//   d506 は優奈（face=sad・char=true を後半へ継承）、元の後続は jump=d121。
//   d509 は優奈（face=cry・char=true を後半へ継承）、元の後続は jump=d1046。
//   d512 は優奈（face=love・char=true を後半へ継承）、元の後続は jump=d253b。
//   d537 は悠太（face/char なし）、元の後続は jump=d921。
//   d538 は優奈（face=shy・char=true を後半へ継承）、元の後続は jump=d245。
// 方式は qa/edit_yuna10_d358_d374_d418_d429_d434_d441_d444_d458.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d467:5「誰も座って」／d480:5「本だって、」／d502:5「本の中で、」／d506:6「言い逃れは、」／
// d509:6「こんなに近い」／d512:6「……もっと、」／d537:6「本の話をする」／d538:6「閉館ですよ、」。
// 新規ノード d1403〜d1410（優奈、既存の d 番号の最大値は 1402）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d467_d480_d502_d506_d509_d512_d537_d538.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd467', 'd1403', 5, '誰も座って', 'なかったし'],
  ['yuna', 'd480', 'd1404', 5, '本だって、', '人生だって'],
  ['yuna', 'd502', 'd1405', 5, '本の中で、', '眠ったまま'],
  ['yuna', 'd506', 'd1406', 6, '言い逃れは、', 'しません'],
  ['yuna', 'd509', 'd1407', 6, 'こんなに近い', '場所で、'],
  ['yuna', 'd512', 'd1408', 6, '……もっと、', '近くに。'],
  ['yuna', 'd537', 'd1409', 6, '本の話をする', '時より、'],
  ['yuna', 'd538', 'd1410', 6, '閉館ですよ、', '悠太さん'],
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
console.log('OK: split d467/d480/d502/d506/d509/d512/d537/d538 -> d1403..d1410');
