// W2 美咲の11字行（b634・b649・b678・b680・b700・b707・b717・b720）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（44件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b634 は悠太（face/char なし）、元の後続は jump=b456。
//   b649 は悠太（face/char なし）、元の後続は jump=b25。
//   b678 は店長（face/char なし）、元の後続は jump=b292。
//   b680 は美咲（face=smile・char=true）、元の後続は jump=b243。
//   b700 は相沢（face/char なし）、元の後続は jump=b32。
//   b707 は悠太（face/char なし）、元の後続は jump=b537。
//   b717 は美咲（face=smile）、元の後続は jump=b968。
//   b720 は美咲（face=smile・char=true）、元の後続は jump=b74。
// 方式は qa/edit_misaki11_b546_b547_b554_b556_b560_b606_b615_b632.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b634:5「美咲さんの」／b649:8「行っちゃったよ、」／b678:4「五年が、」／b680:4「本当に。」／
// b700:8「彼女のペースで、」／b707:4「どうぞ、」／b717:5「傘を貸せる」／b720:7「今日はおにぎり」。
// 新規ノード b1306〜b1313（美咲、既存の b 番号の最大値は 1305）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b634_b649_b678_b680_b700_b707_b717_b720.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b634', 'b1306', 5, '美咲さんの', '雨シフトは、'],
  ['misaki', 'b649', 'b1307', 8, '行っちゃったよ、', '本当に'],
  ['misaki', 'b678', 'b1308', 4, '五年が、', '朝の店になった'],
  ['misaki', 'b680', 'b1309', 4, '本当に。', '……夢みたいだ'],
  ['misaki', 'b700', 'b1310', 8, '彼女のペースで、', 'どうぞ'],
  ['misaki', 'b707', 'b1311', 4, 'どうぞ、', '全部聞きます。'],
  ['misaki', 'b717', 'b1312', 5, '傘を貸せる', '人間であれ』'],
  ['misaki', 'b720', 'b1313', 7, '今日はおにぎり', 'も余った'],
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
console.log('OK: split b634/b649/b678/b680/b700/b707/b717/b720 -> b1306..b1313');
