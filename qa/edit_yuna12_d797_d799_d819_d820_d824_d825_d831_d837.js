// W2 優奈の12字行（d797・d799・d819・d820・d824・d825・d831・d837）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は28件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d797 は優奈（face=smile・char=true）、元の後続は jump=d328。
//   d799 は白鳥（face/char なし）、元の後続は jump=d360。
//   d819 は優奈（face=pleasure・char=true・r18=true）、元の後続は jump=d515。
//   d820 は園田（face/char なし）、元の後続は jump=d136。
//   d824 は悠太（face/char なし）、元の後続は jump=d14。
//   d825 は優奈（face=serious・char=true）、元の後続は jump=d553。
//   d831 は園田（face/char なし）、元の後続は jump=d185b。
//   d837 は悠太（face/char なし）、元の後続は jump=d282。
// 方式は qa/edit_yuna12_d747_d761_d767_d775_d777_d778_d781_d796.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d797:4「よろしく」／d799:5「今日は早く」／d819:3「いえ、」／d820:6「伝言ひとつ、」／
// d824:6「照らし合わせ」／d825:3「どうか」／d831:5「閲覧室まで」／d837:7「言える日まで、」。
// 新規ノード d1235〜d1242（優奈、既存の d 番号の最大値は 1234）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d797_d799_d819_d820_d824_d825_d831_d837.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd797', 'd1235', 4, 'よろしく', 'お願いしますね。'],
  ['yuna', 'd799', 'd1236', 5, '今日は早く', '休みましょう。'],
  ['yuna', 'd819', 'd1237', 3, 'いえ、', '見ていてください。'],
  ['yuna', 'd820', 'd1238', 6, '伝言ひとつ、', '残せなかった'],
  ['yuna', 'd824', 'd1239', 6, '照らし合わせ', 'たんですけど'],
  ['yuna', 'd825', 'd1240', 3, 'どうか', '分かってください。'],
  ['yuna', 'd831', 'd1241', 5, '閲覧室まで', '届いていたよ。'],
  ['yuna', 'd837', 'd1242', 7, '言える日まで、', '隣にいます'],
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
console.log('OK: split d797/d799/d819/d820/d824/d825/d831/d837 -> d1235..d1242');
