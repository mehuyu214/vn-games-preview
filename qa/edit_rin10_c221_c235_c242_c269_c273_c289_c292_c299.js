// W2 凛の10字行先頭8件（c221・c235・c242・c269・c273・c289・c292・c299）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（92件）、桜は最長9字（88件）、
//   美咲は最長9字（10字行は前ランで0件化済み）、優奈は最長9字（148件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c221 は悠太（face/char なし）、元の後続は jump=c689。
//   c235 は悠太（face/char なし）、元の後続は jump=c626。
//   c242 は悠太（face/char なし）、元の後続は jump=c471。
//   c269 は悠太（face/char なし）、元の後続は jump=c602。
//   c273 は悠太（face/char なし）、元の後続は jump=c316。
//   c289 は悠太（face/char なし）、元の後続は jump=c434。
//   c292 は凛（face=cry・char=true を後半へ継承）、元の後続は jump=c558。
//   c299 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c189。
// 方式は qa/edit_rin10_c166_c168_c175_c182_c190_c191_c201_c215.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c221:5「真壁先生、」／c235:4「凛さん。」／c242:3「無理、」／c269:5「（俺たちの」／
// c273:4「え。……」／c289:4「凛さん。」／c292:7「……お元気で、」／c299:3「必ず、」。
// 新規ノード c1118〜c1125（凛、既存の c 番号の最大値は 1117）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c221_c235_c242_c269_c273_c289_c292_c299.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c221', 'c1118', 5, '真壁先生、', 'ありがとう'],
  ['rin', 'c235', 'c1119', 4, '凛さん。', '俺は、凛さん'],
  ['rin', 'c242', 'c1120', 3, '無理、', 'してませんか。'],
  ['rin', 'c269', 'c1121', 5, '（俺たちの', '再実験は、'],
  ['rin', 'c273', 'c1122', 4, 'え。……', '推薦ですか。'],
  ['rin', 'c289', 'c1123', 4, '凛さん。', '向こうでも、'],
  ['rin', 'c292', 'c1124', 7, '……お元気で、', '教授、'],
  ['rin', 'c299', 'c1125', 3, '必ず、', '見てください。'],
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
console.log('OK: split c221/c235/c242/c269/c273/c289/c292/c299 -> c1118..c1125');
