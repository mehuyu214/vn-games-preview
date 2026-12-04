// W2 美咲の12字行先頭8件（b328・b343・b351・b354・b359・b361・b365・b372）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は72件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b328 は相沢（face/char なし）、元の後続は jump=b721。
//   b343 は店長（face/char なし）、元の後続は jump=b153。
//   b351 は相沢（face/char なし）、元の後続は jump=b211。
//   b354 は相沢（face/char なし）、元の後続は jump=b224。
//   b359 は悠太（face/char なし）、元の後続は jump=b282。
//   b361 は藤井（face/char なし、先頭は全角空白）、元の後続は jump=b29。
//   b365 は悠太（face/char なし）、元の後続は jump=b75。
//   b372 は美咲（face=surprise・char なし）、元の後続は jump=b143。
// 方式は qa/edit_misaki12_b258_b273_b279_b295_b297_b303_b316_b324.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b328:6「申し訳ない、」／b343:6「根拠もなく、」／
// b351:8「……間に合って、」／b354:8「隠したつもりは、」／b359:5「明後日も、」／
// b361:6「　車に置いて」／b365:7「先週からずっと」／b372:6「なんで店長の」）。
// 新規ノード b1162〜b1169（美咲、既存の b 番号の最大値は 1161）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b328_b343_b351_b354_b359_b361_b365_b372.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b328', 'b1162', 6, '申し訳ない、', '急に訪ねて。'],
  ['misaki', 'b343', 'b1163', 6, '根拠もなく、', '確信を持って'],
  ['misaki', 'b351', 'b1164', 8, '……間に合って、', 'よかった'],
  ['misaki', 'b354', 'b1165', 8, '隠したつもりは、', 'なかった'],
  ['misaki', 'b359', 'b1166', 5, '明後日も、', 'その先もずっと'],
  ['misaki', 'b361', 'b1167', 6, '　車に置いて', 'きちゃったよ'],
  ['misaki', 'b365', 'b1168', 7, '先週からずっと', 'そうですよ'],
  ['misaki', 'b372', 'b1169', 6, 'なんで店長の', '名前が台帳に'],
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
console.log('OK: split b328/b343/b351/b354/b359/b361/b365/b372 -> b1162..b1169');
