// W2 凛の10字行残り4件（c705・c718・c729・c751）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 凛は最長10字（4件）。他作品は前ラン（05:46）時点の実測から変化なし
//   （桜・美咲・優奈の台詞最長9字、セレナ10字81件）。11字超は全作品で0件。
//   c705 は凛（face=surprise・char=true を後半へ継承）、元の後続は jump=c116。
//   c718 は小野寺（face/char なし）、元の後続は jump=c310。
//   c729 は真壁（face/char なし）、元の後続は jump=c98。
//   c751 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c358。
// 方式は qa/edit_rin10_c612_c616_c625_c629_c633_c645_c653_c654.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c705:5「こんな時間」／c718:5「私も今夜は」／c729:5「彼女は大事」／c751:5「何かご用で」。
// 新規ノード c1206〜c1209（凛、既存の c 番号の最大値は 1205）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c705_c718_c729_c751.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c705', 'c1206', 5, 'こんな時間', 'に、一体。'],
  ['rin', 'c718', 'c1207', 5, '私も今夜は', '残ります、'],
  ['rin', 'c729', 'c1208', 5, '彼女は大事', 'な人材だ。'],
  ['rin', 'c751', 'c1209', 5, '何かご用で', 'しょうか、'],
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
console.log('OK: split c705/c718/c729/c751 -> c1206..c1209');
