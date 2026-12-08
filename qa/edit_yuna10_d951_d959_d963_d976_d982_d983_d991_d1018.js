// W2 優奈の10字行（d951・d959・d963・d976・d982・d983・d991・d1018）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（16件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は8件になる。
//   d951 は悠太（face/char なし）、元の後続は jump=d715。
//   d959 は園田（face/char なし）、元の後続は jump=d222。
//   d963 は悠太（face/char なし）、元の後続は jump=d104。
//   d976 は優奈（face=pleasure・char=true を後半へ継承）、元の後続は jump=d261。
//   d982 は園田（face/char なし）、元の後続は jump=d385。
//   d983 は優奈（face=love・char=true を後半へ継承）、元の後続は jump=d512。
//   d991 は優奈（face=shy・char=true を後半へ継承）、元の後続は jump=d460。
//   d1018 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d375。
// 方式は qa/edit_yuna10_d882_d884_d897_d903_d911_d924_d930_d950.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d951:5「家族は例外」／d959:4「馬鹿同士」／d963:4「ただごと」／d976:3「全部、」／
// d982:4「いいよ、」／d983:5「近くに来て」／d991:5「付き合って」／d1018:4「お渡しは」。
// 新規ノード d1459〜d1466（優奈、既存の d 番号の最大値は 1458）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d951_d959_d963_d976_d982_d983_d991_d1018.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd951', 'd1459', 5, '家族は例外', 'でしょう、'],
  ['yuna', 'd959', 'd1460', 4, '馬鹿同士', 'だったんだな'],
  ['yuna', 'd963', 'd1461', 4, 'ただごと', 'じゃなかった'],
  ['yuna', 'd976', 'd1462', 3, '全部、', '悠太さんにだけ'],
  ['yuna', 'd982', 'd1463', 4, 'いいよ、', '座りなさい。'],
  ['yuna', 'd983', 'd1464', 5, '近くに来て', 'ください。'],
  ['yuna', 'd991', 'd1465', 5, '付き合って', 'ください。'],
  ['yuna', 'd1018', 'd1466', 4, 'お渡しは', 'できません。'],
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
console.log('OK: split d951/d959/d963/d976/d982/d983/d991/d1018 -> d1459..d1466');
