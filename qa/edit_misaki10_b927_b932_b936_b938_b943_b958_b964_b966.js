// W2 美咲の10字行先頭8件（b927・b932・b936・b938・b943・b958・b964・b966）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（18件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は10件になる。
//   b927 は悠太（face/char なし）、元の後続は jump=b303。
//   b932 は店長（face/char なし）、元の後続は jump=b644。
//   b936 は悠太（face/char なし）、元の後続は jump=b568。
//   b938 は藤井（face/char なし）、元の後続は jump=b161。
//   b943 は美咲（face=surprise・char=true を後半へ継承）、元の後続は jump=b166。
//   b958 は店長（face/char なし）、元の後続は jump=b442。
//   b964 は美咲（face=sad を後半へ継承）、元の後続は jump=b460。
//   b966 は美咲（face=shy を後半へ継承）、元の後続は jump=b516。
// 方式は qa/edit_misaki10_b862_b863_b868_b870_b889_b895_b903_b920.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b927:5「店長の名前」／b932:6「なんとかなる」／b936:5「必ず出勤し」／b938:5「夜はあたし」／
// b943:6「本当なんです」／b958:6「なんとかなる」／b964:5「全部終わる」／b966:5「もう終わり」。
// 新規ノード b1465〜b1472（美咲、既存の b 番号の最大値は 1464）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b927_b932_b936_b938_b943_b958_b964_b966.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b927', 'b1465', 5, '店長の名前', 'ですよね。'],
  ['misaki', 'b932', 'b1466', 6, 'なんとかなる', '、かな。'],
  ['misaki', 'b936', 'b1467', 5, '必ず出勤し', 'てますね。'],
  ['misaki', 'b938', 'b1468', 5, '夜はあたし', 'の庭なのに'],
  ['misaki', 'b943', 'b1469', 6, '本当なんです', 'か、それ'],
  ['misaki', 'b958', 'b1470', 6, 'なんとかなる', 'っしょ。'],
  ['misaki', 'b964', 'b1471', 5, '全部終わる', 'んですね。'],
  ['misaki', 'b966', 'b1472', 5, 'もう終わり', 'にするの。'],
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
console.log('OK: split b927/b932/b936/b938/b943/b958/b964/b966 -> b1465..b1472');
