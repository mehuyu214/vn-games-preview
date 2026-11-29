// W2 凛の18字行（c310・c337・c367・c386・c403・c410・c422・c428）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin18.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は18字（16件：c310・c337・c367・c386・c403・c410・c422・c428・c429・c432・c436・c444・c448・c456・c474・c484）。
//   桜17字、美咲12字、優奈12字、セレナの最長は18字（44件）。
//   c310 は小野寺、元の後続は jump=c100。c337 は悠太、元の後続は jump=c217。
//   c367 は凛（face=shy・char）、元の後続は jump=c129。c386 は高峰、元の後続は jump=c284。
//   c403 は悠太、元の後続は jump=c125。c410 は凛（face=serious・char）、元の後続は jump=c157。
//   c422 は小野寺、元の後続は jump=c223。c428 は悠太、元の後続は jump=c239。
// 方式は qa/edit_rin18_c15_c16_c36_c92_c101_c293_c295_c300.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c661〜c668（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin18_c310_c337_c367_c386_c403_c410_c422_c428.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c310', 'c661', 12, '手伝いますぅ、本当です、', '帰りません！'],
  ['rin', 'c337', 'c662', 10, '凛さんは大丈夫です、', '絶対に、信じて。'],
  ['rin', 'c367', 'c663', 7, '噂になったら、', 'どうするのよ、私たち。'],
  ['rin', 'c386', 'c664', 12, 'データは逃げないからね、', 'いつだって。'],
  ['rin', 'c403', 'c665', 13, '顔色が、本当に悪いですよ、', '心配です。'],
  ['rin', 'c410', 'c666', 12, '提出物は私が責任を持って', '仕上げます。'],
  ['rin', 'c422', 'c667', 9, '本当によかったぁ、', '私、嬉しくて……！'],
  ['rin', 'c428', 'c668', 14, '向こうにも確かにあったんだ、', 'やっと）'],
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
console.log('OK: split c310/c337/c367/c386/c403/c410/c422/c428 -> c661..c668');
