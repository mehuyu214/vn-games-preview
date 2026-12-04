// W2 優奈の12字行（d93・d113b・d127・d135c・d145b・d156c・d185c・d213b）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は92件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d93 は榊（face/char なし）、元の後続は jump=d556。
//   d113b は白鳥（face/char なし）、元の後続は jump=d547。
//   d127 は優奈（face=smile・char=true）、元の後続は jump=d660。
//   d135c は園田（face/char なし）、元の後続は jump=d540。
//   d145b は優奈（face=sad・char=true）、元の後続は jump=d726。
//   d156c は白鳥（face/char なし）、元の後続は jump=d665。
//   d185c は園田（face/char なし）、元の後続は jump=d670。
//   d213b は悠太（face/char なし、jump なし、配列上の次は d213c）。
// 方式は qa/edit_yuna12_d23_d41_d48_d56_d71_d77_d85_d88.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d93:3「だから」／d113b:6「これで二人も」／d127:7「祖母の字です、」／d135c:5「気づいたら」／
// d145b:5「園田さんに」／d156c:3「判子、」／d185c:3「明日、」／d213b:4「（行け、」。
// 新規ノード d1171〜d1178（優奈、既存の d 番号の最大値は 1170）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d93_d113b_d127_d135c_d145b_d156c_d185c_d213b.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd93', 'd1171', 3, 'だから', '存在しないんです。'],
  ['yuna', 'd113b', 'd1172', 6, 'これで二人も', '共犯ですね。'],
  ['yuna', 'd127', 'd1173', 7, '祖母の字です、', 'この台帳。'],
  ['yuna', 'd135c', 'd1174', 5, '気づいたら', '手元にあって。'],
  ['yuna', 'd145b', 'd1175', 5, '園田さんに', '渡せなかった、'],
  ['yuna', 'd156c', 'd1176', 3, '判子、', '押しておきました。'],
  ['yuna', 'd185c', 'd1177', 3, '明日、', '何かあるんだろう。'],
  ['yuna', 'd213b', 'd1178', 4, '（行け、', '優奈さん……！）'],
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
console.log('OK: split d93/d113b/d127/d135c/d145b/d156c/d185c/d213b -> d1171..d1178');
