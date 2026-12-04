// W2 優奈の12字行（d221c・d228・d240・d245・d258・d268・d275b・d278）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は84件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d221c は園田（face/char なし）、元の後続は jump=d572。
//   d228 は白鳥（face/char なし）、元の後続は jump=d615。
//   d240 は優奈（face=serious・char=true）、元の後続は jump=d676。
//   d245 は悠太（face/char なし）、元の後続は jump=d817。
//   d258 は優奈（face=ecstasy・char=true・r18=true）、元の後続は jump=d678。
//   d268 は優奈（face=smile・char=true）、元の後続は jump=d780。
//   d275b は悠太（face/char なし、jump なし、配列上の次は d275c）。
//   d278 は優奈（face=sad・char=true）、元の後続は jump=d616。
// 方式は qa/edit_yuna12_d93_d113b_d127_d135c_d145b_d156c_d185c_d213b.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d221c:4「わしも、」／d228:5「園田さん、」／d240:5「悠太さん、」／d245:5「え、帰れ」／
// d258:7「あっ……はぁ、」／d268:6「ママが子供」／d275b:3「俺は、」／d278:4「あれは、」。
// 新規ノード d1179〜d1186（優奈、既存の d 番号の最大値は 1178）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d221c_d228_d240_d245_d258_d268_d275b_d278.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd221c', 'd1179', 4, 'わしも、', '同じだったのに。'],
  ['yuna', 'd228', 'd1180', 5, '園田さん、', 'お茶をどうぞ。'],
  ['yuna', 'd240', 'd1181', 5, '悠太さん、', '話があります。'],
  ['yuna', 'd245', 'd1182', 5, 'え、帰れっ', 'てことですか、'],
  ['yuna', 'd258', 'd1183', 7, 'あっ……はぁ、', '悠太さん、'],
  ['yuna', 'd268', 'd1184', 6, 'ママが子供の', '頃に読んだ、'],
  ['yuna', 'd275b', 'd1185', 3, '俺は、', '隣にいただけですよ'],
  ['yuna', 'd278', 'd1186', 4, 'あれは、', '祖母の言葉です。'],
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
console.log('OK: split d221c/d228/d240/d245/d258/d268/d275b/d278 -> d1179..d1186');
