// W2 優奈の11字行（d150・d167・d168・d176・d177・d184b・d187・d196）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は92件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d150 は悠太（face/char なし）、元の後続は jump=d773。
//   d167 は優奈（face=smile・char=true）、元の後続は jump=d558。
//   d168 は優奈（face=sad・char=true）、元の後続は jump=d633。
//   d176 は優奈（face=serious・char=true）、元の後続は jump=d634。
//   d177 は優奈（face=shy・char=true）、元の後続は jump=d528。
//   d184b は榊（face/char なし）、元の後続は jump=d609。
//   d187 は白鳥（face/char なし）、元の後続は jump=d535。
//   d196 は優奈（face=sad・char=true）、元の後続は jump=d776。
// 方式は qa/edit_yuna11_d15_d22_d46_d51_d63_d74_d78_d104.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d150:5「（修理は、」／d167:6「最後の糸を、」／d168:4「祖母は、」／d176:5「……ふふ、」／
// d177:6「閉館ですよ、」／d184b:4「『今日も」／d187:3「さあ、」／d196:4「祖母が、」。
// 新規ノード d1271〜d1278（優奈、既存の d 番号の最大値は 1270）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d150_d167_d168_d176_d177_d184b_d187_d196.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd150', 'd1271', 5, '（修理は、', '彼女の言い訳'],
  ['yuna', 'd167', 'd1272', 6, '最後の糸を、', '通します。'],
  ['yuna', 'd168', 'd1273', 4, '祖母は、', 'この本を何度も'],
  ['yuna', 'd176', 'd1274', 5, '……ふふ、', 'ありがとう。'],
  ['yuna', 'd177', 'd1275', 6, '閉館ですよ、', '悠太さん。'],
  ['yuna', 'd184b', 'd1276', 4, '『今日も', '言えなかった。'],
  ['yuna', 'd187', 'd1277', 3, 'さあ、', 'お茶が冷めます。'],
  ['yuna', 'd196', 'd1278', 4, '祖母が、', 'ある方に宛てて'],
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
console.log('OK: split d150/d167/d168/d176/d177/d184b/d187/d196 -> d1271..d1278');
