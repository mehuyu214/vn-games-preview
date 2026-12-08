// W2 美咲の10字行先頭8件（b572・b573・b582・b610・b627・b636・b639・b643）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（66件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は58件になる。
//   b572 は悠太（face/char なし）、元の後続は jump=b913。
//   b573 は美咲（face=sad を後半へ継承）、元の後続は jump=b403。
//   b582 は店長（face/char なし）、元の後続は jump=b304。
//   b610 は美咲（face=shy を後半へ継承）、元の後続は jump=b381。
//   b627 は悠太（face/char なし）、元の後続は jump=b333。
//   b636 は店長（face/char なし）、元の後続は jump=b373。
//   b639 は悠太（face/char なし）、元の後続は jump=b492。
//   b643 は悠太（face/char なし）、元の後続は jump=b916。
// 方式は qa/edit_misaki10_b502_b510_b513_b516_b536_b543_b552_b563.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b572:4「聞いても」／b573:3「駅前で」／b582:5「前の店主の」／b610:4「やっと、」／
// b627:6「バックヤード」／b636:6「それが筋って」／b639:5「帰りだった」／b643:4「お礼も、」。
// 新規ノード b1417〜b1424（美咲、既存の b 番号の最大値は 1416）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b572_b573_b582_b610_b627_b636_b639_b643.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b572', 'b1417', 4, '聞いても', 'いいですか、'],
  ['misaki', 'b573', 'b1418', 3, '駅前で', '立ち往生して。'],
  ['misaki', 'b582', 'b1419', 5, '前の店主の', '口癖だよ。'],
  ['misaki', 'b610', 'b1420', 4, 'やっと、', '書けました。'],
  ['misaki', 'b627', 'b1421', 6, 'バックヤード', 'の奥に？'],
  ['misaki', 'b636', 'b1422', 6, 'それが筋って', 'もんさ。'],
  ['misaki', 'b639', 'b1423', 5, '帰りだった', 'んですか。'],
  ['misaki', 'b643', 'b1424', 4, 'お礼も、', '父のことも、'],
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
console.log('OK: split b572/b573/b582/b610/b627/b636/b639/b643 -> b1417..b1424');
