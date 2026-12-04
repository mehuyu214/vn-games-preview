// W2 美咲の12字行先頭8件（b557・b559・b562・b568・b578・b587・b616・b618）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は48件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b557 は悠太（face/char なし）、元の後続は jump=b912。
//   b559 は店長（face/char なし）、元の後続は jump=b157。
//   b562 は悠太（face/char なし）、元の後続は jump=b380。
//   b568 は悠太（face/char なし）、元の後続は jump=b44。
//   b578 は美咲（face=sad・char なし）、元の後続は jump=b411。
//   b587 は美咲（face=surprise・char=true）、元の後続は jump=b379。
//   b616 は美咲（face=sad・char なし）、元の後続は jump=b437。
//   b618 は悠太（face/char なし）、元の後続は jump=b359。
// 方式は qa/edit_misaki12_b464_b469_b482_b490_b500_b511_b534_b548.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b557:6「棚卸しの後で」／b559:8「来るかどうかも、」／
// b562:7「店長の受け売り」／b568:7「休んだのを見た」／b578:7「直接、顔を見て」／
// b587:7「何度も書き直し」／b616:8「いつもの場所に、」／b618:4「明日も、」）。
// 新規ノード b1186〜b1193（美咲、既存の b 番号の最大値は 1185）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b557_b559_b562_b568_b578_b587_b616_b618.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b557', 'b1186', 6, '棚卸しの後で', '見ましょう、'],
  ['misaki', 'b559', 'b1187', 8, '来るかどうかも、', '彼次第さ'],
  ['misaki', 'b562', 'b1188', 7, '店長の受け売り', 'ですけど。'],
  ['misaki', 'b568', 'b1189', 7, '休んだのを見た', 'ことがない'],
  ['misaki', 'b578', 'b1190', 7, '直接、顔を見て', '聞きたい。'],
  ['misaki', 'b587', 'b1191', 7, '何度も書き直し', 'そうだよ。'],
  ['misaki', 'b616', 'b1192', 8, 'いつもの場所に、', 'お願い。'],
  ['misaki', 'b618', 'b1193', 4, '明日も、', '隣にいますから。'],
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
console.log('OK: split b557/b559/b562/b568/b578/b587/b616/b618 -> b1186..b1193');
