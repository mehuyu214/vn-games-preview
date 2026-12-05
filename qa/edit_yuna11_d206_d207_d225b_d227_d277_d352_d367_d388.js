// W2 優奈の11字行（d206・d207・d225b・d227・d277・d352・d367・d388）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は84件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d206 は悠太（face/char なし）、元の後続は jump=d613。
//   d207 は榊（face/char なし）、元の後続は jump=d587。
//   d225b は園田（face/char なし）、元の後続は jump=d589。
//   d227 は園田（face/char なし）、元の後続は jump=d708。
//   d277 は悠太（face/char なし）、元の後続は jump=d679。
//   d352 は優奈（face=serious・char=true）、元の後続は jump=d867。
//   d367 は優奈（face=sad・char=true）、元の後続は jump=d592。
//   d388 は悠太（face/char なし）、元の後続は jump=d827。
// 方式は qa/edit_yuna11_d150_d167_d168_d176_d177_d184b_d187_d196.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d206:5「園田さんは」／d207:5「僕は遠くで」／d225b:6「ありがとう、」／d227:6「届けたのも、」／
// d277:3「届けた」／d352:3「もう、」／d367:3「何も、」／d388:7「疑ってしまった」。
// 新規ノード d1279〜d1286（優奈、既存の d 番号の最大値は 1278）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d206_d207_d225b_d227_d277_d352_d367_d388.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd206', 'd1279', 5, '園田さんは', 'いつもの席。'],
  ['yuna', 'd207', 'd1280', 5, '僕は遠くで', '見守ります。'],
  ['yuna', 'd225b', 'd1281', 6, 'ありがとう、', '司書さん。'],
  ['yuna', 'd227', 'd1282', 6, '届けたのも、', 'あんただ。'],
  ['yuna', 'd277', 'd1283', 3, '届けた', 'じゃないですか。'],
  ['yuna', 'd352', 'd1284', 3, 'もう、', '直すだけの日々は'],
  ['yuna', 'd367', 'd1285', 3, '何も、', '無かったんです。'],
  ['yuna', 'd388', 'd1286', 7, '疑ってしまった', 'ことを、'],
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
console.log('OK: split d206/d207/d225b/d227/d277/d352/d367/d388 -> d1279..d1286');
