// W2 優奈の12字行（d23・d41・d48・d56・d71・d77・d85・d88）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は100件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d23 は悠太（face/char なし）、元の後続は jump=d756。
//   d41 は悠太（face/char なし）、元の後続は jump=d698。
//   d48 は優奈（face=shy・char=true）、元の後続は jump=d807。
//   d56 は優奈（face=serious・char=true）、元の後続は jump=d700。
//   d71 は園田（face/char なし）、元の後続は jump=d545。
//   d77 は悠太（face/char なし）、元の後続は jump=d565。
//   d85 は榊（face/char なし）、元の後続は jump=d809。
//   d88 は榊（face/char なし）、元の後続は jump=d583。
// 方式は qa/edit_rin12_c591_c608_c652_c715_c723.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d23:6「（規則の人・」／d41:6「（出て行けと」／d48:5「……よく、」／d56:5「規則では、」／
// d71:3「やあ、」／d77:4「（お茶に」／d85:3「あの、」／d88:6「すみません、」。
// 新規ノード d1163〜d1170（優奈、既存の d 番号の最大値は 1162）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d23_d41_d48_d56_d71_d77_d85_d88.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd23', 'd1163', 6, '（規則の人・', '優奈さんが、'],
  ['yuna', 'd41', 'd1164', 6, '（出て行けと', '言いながら、'],
  ['yuna', 'd48', 'd1165', 5, '……よく、', '見ていますね。'],
  ['yuna', 'd56', 'd1166', 5, '規則では、', '未登録の資料は'],
  ['yuna', 'd71', 'd1167', 3, 'やあ、', '修理屋の兄ちゃん。'],
  ['yuna', 'd77', 'd1168', 4, '（お茶に', '判子は要らない。'],
  ['yuna', 'd85', 'd1169', 3, 'あの、', '閉館って……もう、'],
  ['yuna', 'd88', 'd1170', 6, 'すみません、', '助かります。'],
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
console.log('OK: split d23/d41/d48/d56/d71/d77/d85/d88 -> d1163..d1170');
