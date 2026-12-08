// W2 桜の10字行残り5件（a469・a502・a508・a544・a548）＋美咲の10字行先頭3件（b13・b38・b42）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（5件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで桜の10字行は0件になる。
//   a469 はさくら（face=laugh・char=true を後半へ継承）、元の後続は jump=a330。
//   a502 はミキ（face/char なし）、元の後続は jump=a96。
//   a508 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a145。
//   a544 はさくら（face=serious・char=true を後半へ継承）、元の後続は jump=a144。
//   a548 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a299。
//   b13 は店長（face/char なし）、元の後続は jump=b594。
//   b38 は悠太（face/char なし）、元の後続は jump=b973。
//   b42 は相沢（face/char なし）、元の後続は jump=b835。
// 方式は qa/edit_sakura10_a426_a439_a445_a449_a450_a452_a456_a465.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a469:4「フィルム」／a502:4「桜の下で」／a508:5「明日の夜、」／a544:7「まだ言えない。」／a548:4「あかり、」／
// b13:4「おっと、」／b38:4「それ……」／b42:5「彼女は……」。
// 新規ノード a789〜a793（桜、既存の a 番号の最大値は 788）、b1350〜b1352（美咲、既存の b 番号の最大値は 1349）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura10_a469_a502_a508_a544_a548_misaki10_b13_b38_b42.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a469', 'a789', 4, 'フィルム', 'みたいだね。'],
  ['sakura', 'a502', 'a790', 4, '桜の下で', '二人、撮影ね'],
  ['sakura', 'a508', 'a791', 5, '明日の夜、', '空いてる？'],
  ['sakura', 'a544', 'a792', 7, 'まだ言えない。', 'ごめん'],
  ['sakura', 'a548', 'a793', 4, 'あかり、', 'って読むの。'],
  ['misaki', 'b13', 'b1350', 4, 'おっと、', 'これは失敬。'],
  ['misaki', 'b38', 'b1351', 4, 'それ……', 'ビニール傘、'],
  ['misaki', 'b42', 'b1352', 5, '彼女は……', 'この店に、'],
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
console.log('OK: split a469/a502/a508/a544/a548/b13/b38/b42 -> a789..a793/b1350..b1352');
