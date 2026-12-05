// W2 優奈の11字行（d1032・d1038・d1045・d1071）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は4件（残り全部）、桜は最長11字（53件）、
//   美咲は最長11字（116件）、凛は最長11字（93件）、セレナは最長11字（60件）。
//   12字超は全作品で0件。
//   d1032 は優奈（face=smile・char=true）、元の後続は jump=d203。
//   d1038 は悠太（face/char なし）、元の後続は jump=d66。
//   d1045 は優奈（face=serious・char=true）、元の後続は jump=d142。
//   d1071 は優奈（face=smile・char=true）、元の後続は jump=d275b。
// 方式は qa/edit_yuna11_d975_d985_d1007_d1008_d1009_d1014_d1017_d1023.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d1032:6「ご存じかもし」／d1038:5「その決断に」／d1045:4「隠すのは」／d1071:4「届けられ」。
// 新規ノード d1359〜d1362（優奈、既存の d 番号の最大値は 1358）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d1032_d1038_d1045_d1071.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd1032', 'd1359', 6, 'ご存じかもし', 'れませんね'],
  ['yuna', 'd1038', 'd1360', 5, 'その決断に', '付き合います'],
  ['yuna', 'd1045', 'd1361', 4, '隠すのは', '終わりにします'],
  ['yuna', 'd1071', 'd1362', 4, '届けられ', 'ませんでした。'],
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
console.log('OK: split d1032/d1038/d1045/d1071 -> d1359..d1362');
