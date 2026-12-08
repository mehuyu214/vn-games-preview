// W2 美咲の10字行先頭8件（b47・b53・b54・b63・b78・b80・b90・b105）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（130件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は122件になる。
//   b47 は悠太（face/char なし）、元の後続は jump=b683。
//   b53 は悠太（face/char なし）、元の後続は jump=b657。
//   b54 は美咲（face=surprise を後半へ継承）、元の後続は jump=b684。
//   b63 は悠太（face/char なし）、元の後続は jump=b479。
//   b78 は悠太（face/char なし）、元の後続は jump=b572。
//   b80 は悠太（face/char なし）、元の後続は jump=b707。
//   b90 は悠太（face/char なし）、元の後続は jump=b659。
//   b105 は藤井（face/char なし）、元の後続は jump=b762。
// 方式は qa/edit_sakura10_a469_a502_a508_a544_a548_misaki10_b13_b38_b42.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b47:4「（雨の日」／b53:5「（あの男？」／b54:4「じゃあ、」／b63:4「（今のは」／
// b78:4「あの傘、」／b80:5「夜勤は長い」／b90:4「（五年。」／b105:4「あとね、」。
// 新規ノード b1353〜b1360（美咲、既存の b 番号の最大値は 1352）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b47_b53_b54_b63_b78_b80_b90_b105.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b47', 'b1353', 4, '（雨の日', 'だけ来る客。'],
  ['misaki', 'b53', 'b1354', 5, '（あの男？', '　友人？　'],
  ['misaki', 'b54', 'b1355', 4, 'じゃあ、', 'あの人は……'],
  ['misaki', 'b63', 'b1356', 4, '（今のは', '誤魔化しだ。'],
  ['misaki', 'b78', 'b1357', 4, 'あの傘、', 'なんですか。'],
  ['misaki', 'b80', 'b1358', 5, '夜勤は長い', 'ですから。'],
  ['misaki', 'b90', 'b1359', 4, '（五年。', '雨のたびに、'],
  ['misaki', 'b105', 'b1360', 4, 'あとね、', 'メモの住所。'],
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
console.log('OK: split b47/b53/b54/b63/b78/b80/b90/b105 -> b1353..b1360');
