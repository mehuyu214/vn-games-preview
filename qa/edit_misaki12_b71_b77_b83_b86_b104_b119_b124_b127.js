// W2 美咲の12字行先頭8件（b71・b77・b83・b86・b104・b119・b124・b127）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は96件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b71 は美咲（face=smile・char なし）、元の後続は jump=b838。
//   b77 は美咲（face=sad・char なし）、元の後続は jump=b301。
//   b83 は美咲（face=sad・char なし）、元の後続は jump=b449。
//   b86 は悠太（face/char なし）、元の後続は jump=b483。
//   b104 は悠太（face/char なし）、元の後続は jump=b600。
//   b119 は美咲（face=serious・char なし）、元の後続は jump=b601。
//   b124 は美咲（face=serious・char=true）、元の後続は jump=b577。
//   b127 は悠太（face/char なし）、元の後続は jump=b524。
// 方式は qa/edit_misaki12_b07_b14_b19_b27_b29_b33_b41_b48.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b71:7「悠太くん。……」／b77:5「……うん。」／
// b83:3「うん。」／b86:4「優しい人」／b104:8「（寝たふりって、」／
// b119:7「『木製柄の傘、」／b124:6「……店長に、」／b127:6「なんで雨の日」）。
// 新規ノード b1138〜b1145（美咲、既存の b 番号の最大値は 1137）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b71_b77_b83_b86_b104_b119_b124_b127.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b71', 'b1138', 7, '悠太くん。……', 'コーヒー、'],
  ['misaki', 'b77', 'b1139', 5, '……うん。', '来なかったね。'],
  ['misaki', 'b83', 'b1140', 3, 'うん。', '知らないおじさん。'],
  ['misaki', 'b86', 'b1141', 4, '優しい人', 'じゃないですか。'],
  ['misaki', 'b104', 'b1142', 8, '（寝たふりって、', '運転手に'],
  ['misaki', 'b119', 'b1143', 7, '『木製柄の傘、', '紙袋同封』'],
  ['misaki', 'b124', 'b1144', 6, '……店長に、', '聞いてみる。'],
  ['misaki', 'b127', 'b1145', 6, 'なんで雨の日', 'なんですか。'],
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
console.log('OK: split b71/b77/b83/b86/b104/b119/b124/b127 -> b1138..b1145');
