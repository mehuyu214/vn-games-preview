// W2 優奈の12字行（d677・d684・d691・d722・d735・d737・d738・d745）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は44件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d677 は悠太（face/char なし）、元の後続は jump=d511。
//   d684 は悠太（face/char なし）、元の後続は jump=d42。
//   d691 は優奈（face=serious・char=true）、元の後続は jump=d173。
//   d722 は優奈（face=sad・char=true）、元の後続は jump=d36。
//   d735 は優奈（face=pleasure・char=true・r18=true）、元の後続は jump=d532。
//   d737 は優奈（face=shy・char=true）、元の後続は jump=d538。
//   d738 は悠太（face/char なし）、元の後続は jump=d207。
//   d745 は優奈（face=sad・char=true）、元の後続は jump=d145b。
// 方式は qa/edit_yuna12_d615_d616_d621_d624_d633_d634_d651_d673.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d677:5「届けたのは」／d684:5「いつも少し」／d691:6「明日、この本」／d722:5「迷惑をかけ」／
// d735:4「優しく、」／d737:3「いつも」／d738:4「この物語」／d745:6「そっと挟んで」。
// 新規ノード d1219〜d1226（優奈、既存の d 番号の最大値は 1218）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d677_d684_d691_d722_d735_d737_d738_d745.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd677', 'd1219', 5, '届けたのは', '優奈さんです。'],
  ['yuna', 'd684', 'd1220', 5, 'いつも少し', 'だけ嘘くさい）'],
  ['yuna', 'd691', 'd1221', 6, '明日、この本', 'は旅立ちます'],
  ['yuna', 'd722', 'd1222', 5, '迷惑をかけ', 'たくないんです'],
  ['yuna', 'd735', 'd1223', 4, '優しく、', 'してくださいね。'],
  ['yuna', 'd737', 'd1224', 3, 'いつも', '受け止めてくれる。'],
  ['yuna', 'd738', 'd1225', 4, 'この物語', 'には似合いません'],
  ['yuna', 'd745', 'd1226', 6, 'そっと挟んで', 'ありました。'],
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
console.log('OK: split d677/d684/d691/d722/d735/d737/d738/d745 -> d1219..d1226');
