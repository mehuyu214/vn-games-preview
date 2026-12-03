// W2 美咲の12字行先頭8件（b07・b14・b19・b27・b29・b33・b41・b48）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は104件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b07 は悠太（face/char なし）、元の後続は jump=b541。
//   b14 は悠太（face/char なし）、元の後続は jump=b623。
//   b19 は悠太（face/char なし）、元の後続は jump=b569。
//   b27 は悠太（face/char なし）、元の後続は jump=b595。
//   b29 は悠太（face/char なし）、元の後続は jump=b625。
//   b33 は悠太（face/char なし）、元の後続は jump=b626。
//   b41 は美咲（face/char なし）、元の後続は jump=b476。
//   b48 は美咲（face=serious・char=true）、元の後続は jump=b734。
// 方式は qa/edit_serena12_e433_e442_e448_e536.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b07:5「理屈は立派」／b14:6「（二回言えば」／
// b19:7「（あの雨の日の」／b27:6「いえ、あの、」／b29:5「藤井さん、」／
// b33:6「（藤井さん、」／b41:7「悠太くんには、」／b48:7「……お待たせ、」）。
// 新規ノード b1130〜b1137（美咲、既存の b 番号の最大値は 1129）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b07_b14_b19_b27_b29_b33_b41_b48.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b07', 'b1130', 5, '理屈は立派', 'なんですけど、'],
  ['misaki', 'b14', 'b1131', 6, '（二回言えば', '大抵のことは'],
  ['misaki', 'b19', 'b1132', 7, '（あの雨の日の', '傘……？　'],
  ['misaki', 'b27', 'b1133', 6, 'いえ、あの、', 'うちの先輩、'],
  ['misaki', 'b29', 'b1134', 5, '藤井さん、', 'タクシー置いて'],
  ['misaki', 'b33', 'b1135', 6, '（藤井さん、', '初対面の客に'],
  ['misaki', 'b41', 'b1136', 7, '悠太くんには、', '後で話す。'],
  ['misaki', 'b48', 'b1137', 7, '……お待たせ、', 'しました。'],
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
console.log('OK: split b07/b14/b19/b27/b29/b33/b41/b48 -> b1130..b1137');
