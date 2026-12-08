// W2 優奈の10字行（d1039・d1040・d1044・d1060・d1064・d1068・d1069・d1102）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（8件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は0件になる。
//   d1039 は優奈（face=sad・char=true を後半へ継承）、元の後続は jump=d65。
//   d1040 は優奈（face=smile・char=true を後半へ継承）、元の後続は jump=d90。
//   d1044 は悠太（face/char なし）、元の後続は jump=d44。
//   d1060 は悠太（face/char なし）、元の後続は jump=d334。
//   d1064 は園田（face/char なし）、元の後続は jump=d221b。
//   d1068 は白鳥（face/char なし）、元の後続は jump=d358。
//   d1069 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d57。
//   d1102 は園田（face/char なし）、元の後続は jump=d875。
// 方式は qa/edit_yuna10_d951_d959_d963_d976_d982_d983_d991_d1018.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d1039:4「わたしに」／d1040:6「探し物の味方」／d1044:5「放っておけ」／d1060:5「直し続ける」／
// d1064:5「同じ馬鹿だ」／d1068:4「後悔して」／d1069:5「捨てられて」／d1102:7「気になっていた」。
// 新規ノード d1467〜d1474（優奈、既存の d 番号の最大値は 1466）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d1039_d1040_d1044_d1060_d1064_d1068_d1069_d1102.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd1039', 'd1467', 4, 'わたしに', '委ねるなんて'],
  ['yuna', 'd1040', 'd1468', 6, '探し物の味方', 'ですから'],
  ['yuna', 'd1044', 'd1469', 5, '放っておけ', 'ないんです'],
  ['yuna', 'd1060', 'd1470', 5, '直し続ける', 'んですか。'],
  ['yuna', 'd1064', 'd1471', 5, '同じ馬鹿だ', 'ったのに。'],
  ['yuna', 'd1068', 'd1472', 4, '後悔して', 'いましたよ。'],
  ['yuna', 'd1069', 'd1473', 5, '捨てられて', 'しまいます'],
  ['yuna', 'd1102', 'd1474', 7, '気になっていた', 'んだ、'],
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
console.log('OK: split d1039/d1040/d1044/d1060/d1064/d1068/d1069/d1102 -> d1467..d1474');
