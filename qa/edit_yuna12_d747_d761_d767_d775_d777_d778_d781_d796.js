// W2 優奈の12字行（d747・d761・d767・d775・d777・d778・d781・d796）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。優奈12字は36件、桜は最長11字、美咲は最長11字、
//   凛は最長11字、セレナは最長11字。15字超は全作品で0件。
//   d747 は優奈（face=sad・char=true）、元の後続は jump=d29。
//   d761 は悠太（face/char なし）、元の後続は jump=d597。
//   d767 は優奈（face=sad・char=true）、元の後続は jump=d605。
//   d775 は園田（face/char なし）、元の後続は jump=d457。
//   d777 は優奈（face=cry・char=true）、元の後続は jump=d509。
//   d778 は園田（face/char なし）、元の後続は jump=d536。
//   d781 は優奈（face=sad・char=true）、元の後続は jump=d522。
//   d796 は榊（face/char なし）、元の後続は jump=d86。
// 方式は qa/edit_yuna12_d677_d684_d691_d722_d735_d737_d738_d745.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d747:5「わたしを、」／d761:4「優奈さん」／d767:5「除籍される」／d775:6「お茶の匂いに」／
// d777:5「すれ違って」／d778:5「とびきりの」／d781:4「直すこと」／d796:5「話を聞いて」。
// 新規ノード d1227〜d1234（優奈、既存の d 番号の最大値は 1226）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna12_d747_d761_d767_d775_d777_d778_d781_d796.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd747', 'd1227', 5, 'わたしを、', '信じてください'],
  ['yuna', 'd761', 'd1228', 4, '優奈さん', '仕込みですから。'],
  ['yuna', 'd767', 'd1229', 5, '除籍される', 'はずなんです。'],
  ['yuna', 'd775', 'd1230', 6, 'お茶の匂いに', '釣られてね。'],
  ['yuna', 'd777', 'd1231', 5, 'すれ違って', 'いたんですね。'],
  ['yuna', 'd778', 'd1232', 5, 'とびきりの', '一杯を頼むよ。'],
  ['yuna', 'd781', 'd1233', 4, '直すこと', 'しかできません。'],
  ['yuna', 'd796', 'd1234', 5, '話を聞いて', 'もらえませんか'],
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
console.log('OK: split d747/d761/d767/d775/d777/d778/d781/d796 -> d1227..d1234');
