// W2 優奈の11字行（d913・d923・d945・d954・d968・d970・d972・d974）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は20件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d913 は悠太（face/char なし）、元の後続は jump=d106。
//   d923 は白鳥（face/char なし）、元の後続は jump=d483。
//   d945 は優奈（face=serious・char=true）、元の後続は jump=d671。
//   d954 は榊（face/char なし）、元の後続は jump=d681。
//   d968 は優奈（face=smile・char=true）、元の後続は jump=d06。
//   d970 は悠太（face/char なし）、元の後続は jump=d145。
//   d972 は優奈（face=love・char=true）、元の後続は jump=d254。
//   d974 は優奈（face=serious・char=true）、元の後続は jump=d105。
// 方式は qa/edit_yuna11_d853_d864_d881_d889_d890_d898_d900_d910.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d913:5「一気に身内」／d923:6「私の前の前の」／d945:5「少しお話が」／d954:5「どうしても」／
// d968:4「根気との」／d970:6「たった一度の」／d972:4「わたしの」／d974:4「わたしの」。
// 新規ノード d1343〜d1350（優奈、既存の d 番号の最大値は 1342）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d913_d923_d945_d954_d968_d970_d972_d974.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd913', 'd1343', 5, '一気に身内', 'ごとになった'],
  ['yuna', 'd923', 'd1344', 6, '私の前の前の', '館長です。'],
  ['yuna', 'd945', 'd1345', 5, '少しお話が', 'できますか。'],
  ['yuna', 'd954', 'd1346', 5, 'どうしても', '気になる一文'],
  ['yuna', 'd968', 'd1347', 4, '根気との', '勝負になります'],
  ['yuna', 'd970', 'd1348', 6, 'たった一度の', '規則破りで'],
  ['yuna', 'd972', 'd1349', 4, 'わたしの', '新しい規則です'],
  ['yuna', 'd974', 'd1350', 4, 'わたしの', '憧れの人でした'],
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
console.log('OK: split d913/d923/d945/d954/d968/d970/d972/d974 -> d1343..d1350');
