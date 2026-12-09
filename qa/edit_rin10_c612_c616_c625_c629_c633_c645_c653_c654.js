// W2 凛の10字行先頭8件（c612・c616・c625・c629・c633・c645・c653・c654）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 凛は最長10字（12件）。他作品は前ラン（04:46）時点の実測から変化なし
//   （桜・美咲・優奈の台詞最長9字、セレナ10字81件）。11字超は全作品で0件。
//   c612 は凛（face=sad・char=true を後半へ継承）、元の後続は jump=c42。
//   c616 は凛（face=shy・char=true を後半へ継承）、元の後続は jump=c279。
//   c625 は凛（face=shy・char=true を後半へ継承）、元の後続は jump=c466。
//   c629 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c187。
//   c633 は高峰（face/char なし）、元の後続は jump=c224。
//   c645 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c174。
//   c653 は悠太（face/char なし）、元の後続は jump=c346。
//   c654 は凛（face=sad・char=true を後半へ継承）、元の後続は jump=c509。
// 方式は qa/edit_rin10_c589_c596_c598_c601_c602_c604_c606_c611.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c612:5「思いつかな」／c616:5「せなかった」／c625:5「終わったら」／c629:3「どうぞ」／
// c633:4「凛くん、」／c645:5「、どうぞ、」／c653:5「言いました」／c654:6「なかったこと」。
// 新規ノード c1198〜c1205（凛、既存の c 番号の最大値は 1197）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c612_c616_c625_c629_c633_c645_c653_c654.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c612', 'c1198', 5, '思いつかな', 'かったの。'],
  ['rin', 'c616', 'c1199', 5, 'せなかった', 'わ、結局。'],
  ['rin', 'c625', 'c1200', 5, '終わったら', '話がある。'],
  ['rin', 'c629', 'c1201', 3, 'どうぞ', '見てください。'],
  ['rin', 'c633', 'c1202', 4, '凛くん、', 'ありがとう。'],
  ['rin', 'c645', 'c1203', 5, '、どうぞ、', '遠慮なく。'],
  ['rin', 'c653', 'c1204', 5, '言いました', '、凛さん。'],
  ['rin', 'c654', 'c1205', 6, 'なかったこと', 'にして、'],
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
console.log('OK: split c612/c616/c625/c629/c633/c645/c653/c654 -> c1198..c1205');
