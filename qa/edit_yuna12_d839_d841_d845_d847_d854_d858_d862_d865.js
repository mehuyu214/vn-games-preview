// W2 優奈の12字行（d839・d841・d845・d847・d854・d858・d862・d865）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は20件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d839 は優奈（face=sad・char=true）、元の後続は jump=d169。
//   d841 は優奈（face=serious・char=true）、元の後続は jump=d402。
//   d845 は白鳥（face/char なし）、元の後続は jump=d414。
//   d847 は優奈（face=sad・char=true）、元の後続は jump=d347。
//   d854 は白鳥（face/char なし）、元の後続は jump=d356。
//   d858 は悠太（face/char なし）、元の後続は jump=d485。
//   d862 は優奈（face=serious・char=true）、元の後続は jump=d608。
//   d865 は優奈（face=serious・char=true）、元の後続は jump=d508。
// 方式は qa/edit_yuna12_d797_d799_d819_d820_d824_d825_d831_d837.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d839:5「渡す決意と」／d841:7「ご用件だけなら」／d845:5「始める前に」／d847:4「どうか、」／
// d854:3「お茶を」／d858:4「本の中で」／d862:3「明日、」／d865:7「本をどうしたい」。
// 新規ノード d1243〜d1250（優奈、既存の d 番号の最大値は 1242）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d839_d841_d845_d847_d854_d858_d862_d865.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd839', 'd1243', 5, '渡す決意と', '表裏でしたから'],
  ['yuna', 'd841', 'd1244', 7, 'ご用件だけなら', '伺います。'],
  ['yuna', 'd845', 'd1245', 5, '始める前に', 'お茶をどうぞ。'],
  ['yuna', 'd847', 'd1246', 4, 'どうか、', '忘れてください。'],
  ['yuna', 'd854', 'd1247', 3, 'お茶を', 'お持ちしましたよ。'],
  ['yuna', 'd858', 'd1248', 4, '本の中で', '眠っていたのか。'],
  ['yuna', 'd862', 'd1249', 3, '明日、', '隣にいてください。'],
  ['yuna', 'd865', 'd1250', 7, '本をどうしたい', 'んですか。'],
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
console.log('OK: split d839/d841/d845/d847/d854/d858/d862/d865 -> d1243..d1250');
