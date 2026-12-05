// W2 優奈の11字行（d573・d578・d581・d612・d645・d647・d679・d689）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。優奈11字は60件、桜は最長11字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、セレナは最長11字（60件）。12字超は全作品で0件。
//   d573 は園田（face/char なし）、元の後続は jump=d925。
//   d578 は優奈（face=serious・char=true）、元の後続は jump=d333。
//   d581 は悠太（face/char なし）、元の後続は jump=d480。
//   d612 は榊（face/char なし）、元の後続は jump=d424。
//   d645 は悠太（face/char なし）、元の後続は jump=d244。
//   d647 は悠太（face/char なし）、元の後続は jump=d54。
//   d679 は悠太（face/char なし）、元の後続は jump=d498。
//   d689 は優奈（face=serious・char=true）、元の後続は jump=d17。
// 方式は qa/edit_yuna11_d514_d516_d521_d531_d532_d534_d536_d571.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d573:3「だから」／d578:3「修理は」／d581:3「荷物は」／d612:8「届けたいんです、」／
// d645:3「答えは」／d647:5「声をかけて」／d679:6「園田さんに、」／d689:5「……確認、」。
// 新規ノード d1303〜d1310（優奈、既存の d 番号の最大値は 1302）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna11_d573_d578_d581_d612_d645_d647_d679_d689.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd573', 'd1303', 3, 'だから', '通い続けたんだ、'],
  ['yuna', 'd578', 'd1304', 3, '修理は', '終わりましたか。'],
  ['yuna', 'd581', 'd1305', 3, '荷物は', '分けるものです。'],
  ['yuna', 'd612', 'd1306', 8, '届けたいんです、', '僕は。'],
  ['yuna', 'd645', 'd1307', 3, '答えは', '決まっていました'],
  ['yuna', 'd647', 'd1308', 5, '声をかけて', 'くれる人です'],
  ['yuna', 'd679', 'd1309', 6, '園田さんに、', 'ちゃんと。'],
  ['yuna', 'd689', 'd1310', 5, '……確認、', 'してください'],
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
console.log('OK: split d573/d578/d581/d612/d645/d647/d679/d689 -> d1303..d1310');
