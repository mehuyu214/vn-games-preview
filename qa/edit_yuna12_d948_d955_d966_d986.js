// W2 優奈の12字行（d948・d955・d966・d986）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は4件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d948 は優奈（face=smile・char=true）、元の後続は jump=d560。
//   d955 は園田（face/char なし）、元の後続は jump=d135b。
//   d966 は悠太（face/char なし）、元の後続は jump=d172。
//   d986 は優奈（face=serious・char=true）、元の後続は jump=d67。
// 方式は qa/edit_yuna12_d866_d871_d873_d874_d909_d914_d940_d944.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d948:3「毎週、」／d955:4「その本は」／d966:4「待ったは」／d986:3「製本が」。
// 新規ノード d1259〜d1262（優奈、既存の d 番号の最大値は 1258）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d948_d955_d966_d986.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd948', 'd1259', 3, '毎週、', 'ここに来る方です。'],
  ['yuna', 'd955', 'd1260', 4, 'その本は', '返しそびれてね。'],
  ['yuna', 'd966', 'd1261', 4, '待ったは', '今日で終わりです'],
  ['yuna', 'd986', 'd1262', 3, '製本が', '終わるまでの時間を'],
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
console.log('OK: split d948/d955/d966/d986 -> d1259..d1262');
