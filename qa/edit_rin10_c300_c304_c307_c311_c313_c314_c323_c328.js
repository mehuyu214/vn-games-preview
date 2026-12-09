// W2 凛の10字行先頭8件（c300・c304・c307・c311・c313・c314・c323・c328）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（84件）、桜は最長9字（0件）、
//   美咲は最長9字（0件）、優奈は最長9字（0件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c300 は高峰（face/char なし）、元の後続は jump=c660。
//   c304 は悠太（face/char なし）、元の後続は jump=c821。
//   c307 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c604。
//   c311 は悠太（face/char なし）、元の後続は jump=c606。
//   c313 は小野寺（face/char なし）、元の後続は jump=c196。
//   c314 は悠太（face/char なし）、元の後続は jump=c579。
//   c323 は小野寺（face/char なし）、元の後続は jump=c634。
//   c328 は悠太（face/char なし）、元の後続は jump=c581。
// 方式は qa/edit_rin10_c221_c235_c242_c269_c273_c289_c292_c299.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c300:4「君たちは」／c304:4「本当に、」／c307:5「今日も遅く」／c311:5「手を貸しに」／
// c313:4「本当に、」／c314:5「隣に立たせ」／c323:6「、よかったら」／c328:6「そのカウント」。
// 新規ノード c1126〜c1133（凛、既存の c 番号の最大値は 1125）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c300_c304_c307_c311_c313_c314_c323_c328.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c300', 'c1126', 4, '君たちは', '自力で直せた'],
  ['rin', 'c304', 'c1127', 4, '本当に、', 'いいんですか'],
  ['rin', 'c307', 'c1128', 5, '今日も遅く', 'なるわよ、'],
  ['rin', 'c311', 'c1129', 5, '手を貸しに', '来ました、'],
  ['rin', 'c313', 'c1130', 4, '本当に、', '本当に……。'],
  ['rin', 'c314', 'c1131', 5, '隣に立たせ', 'てください'],
  ['rin', 'c323', 'c1132', 6, '、よかったら', 'どうぞ、'],
  ['rin', 'c328', 'c1133', 6, 'そのカウント', 'ダウンは'],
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
console.log('OK: split c300/c304/c307/c311/c313/c314/c323/c328 -> c1126..c1133');
