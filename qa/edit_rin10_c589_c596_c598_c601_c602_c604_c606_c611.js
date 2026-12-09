// W2 凛の10字行先頭8件（c589・c596・c598・c601・c602・c604・c606・c611）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 凛は最長10字（20件）。他作品は前ラン（03:46）時点の実測から変化なし
//   （桜・美咲・優奈の台詞最長9字、セレナ10字81件）。11字超は全作品で0件。
//   c589 は悠太（face/char なし）、元の後続は jump=c290。
//   c596 は悠太（face/char なし）、元の後続は jump=c447。
//   c598 は悠太（face/char なし）、元の後続は jump=c520。
//   c601 は小野寺（face/char なし）、元の後続は jump=c312。
//   c602 は悠太（face/char なし）、元の後続は jump=c479。
//   c604 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c78。
//   c606 は悠太（face/char なし）、元の後続は jump=c117。
//   c611 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c38。
// 方式は qa/edit_rin10_c542_c548_c555_c566_c567_c568_c578_c580.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c589:5「、ずっと、」／c596:4「と完全に」／c598:6「あと3割でも」／c601:4「本当に、」／
// c602:5「一生続いて」／c604:5「二人とも、」／c606:5「本当のこと」／c611:4「再実験を」。
// 新規ノード c1190〜c1197（凛、既存の c 番号の最大値は 1189）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c589_c596_c598_c601_c602_c604_c606_c611.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c589', 'c1190', 5, '、ずっと、', '約束です。'],
  ['rin', 'c596', 'c1191', 4, 'と完全に', '一致しました'],
  ['rin', 'c598', 'c1192', 6, 'あと3割でも', '戦える、'],
  ['rin', 'c601', 'c1193', 4, '本当に、', 'すごいです、'],
  ['rin', 'c602', 'c1194', 5, '一生続いて', 'いくんだ、'],
  ['rin', 'c604', 'c1195', 5, '二人とも、', '覚悟して。'],
  ['rin', 'c606', 'c1196', 5, '本当のこと', 'を言うと。'],
  ['rin', 'c611', 'c1197', 4, '再実験を', '続けてるの。'],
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
console.log('OK: split c589/c596/c598/c601/c602/c604/c606/c611 -> c1190..c1197');
