// W2 優奈の11字行（d15・d22・d46・d51・d63・d74・d78・d104）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は100件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d15 は悠太（face/char なし）、元の後続は jump=d595。
//   d22 は優奈（face=serious・char=true）、元の後続は jump=d621。
//   d46 は優奈（face=angry・char=true）、元の後続は jump=d580。
//   d51 は悠太（face/char なし）、元の後続は jump=d762。
//   d63 は優奈（face=smile・char=true）、元の後続は jump=d624。
//   d74 は悠太（face/char なし）、元の後続は jump=d601。
//   d78 は園田（face/char なし）、元の後続は jump=d582。
//   d104 は優奈（face=serious・char=true）、元の後続は jump=d764。
// 方式は qa/edit_yuna12_d948_d955_d966_d986.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d15:4「台帳にも」／d22:6「お願いです、」／d46:4「隠しては」／d51:6「園田さんって」／
// d63:6「悠太さんは、」／d74:5「（この席に」／d78:4「あんたの」／d104:3「榊梓。」。
// 新規ノード d1263〜d1270（優奈、既存の d 番号の最大値は 1262）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d15_d22_d46_d51_d63_d74_d78_d104.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd15', 'd1263', 4, '台帳にも', '蔵書目録にも、'],
  ['yuna', 'd22', 'd1264', 6, 'お願いです、', '悠太さん。'],
  ['yuna', 'd46', 'd1265', 4, '隠しては', '……いません。'],
  ['yuna', 'd51', 'd1266', 6, '園田さんって', '人に宛てた'],
  ['yuna', 'd63', 'd1267', 6, '悠太さんは、', '本当に……'],
  ['yuna', 'd74', 'd1268', 5, '（この席に', '座り続けて、'],
  ['yuna', 'd78', 'd1269', 4, 'あんたの', '淹れるお茶は、'],
  ['yuna', 'd104', 'd1270', 3, '榊梓。', 'わたしの祖母で、'],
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
console.log('OK: split d15/d22/d46/d51/d63/d74/d78/d104 -> d1263..d1270');
