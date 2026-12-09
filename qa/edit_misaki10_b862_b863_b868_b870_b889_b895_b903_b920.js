// W2 美咲の10字行先頭8件（b862・b863・b868・b870・b889・b895・b903・b920）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（26件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は18件になる。
//   b862 は悠太（face/char なし）、元の後続は jump=b254。
//   b863 は店長（face/char なし）、元の後続は jump=b171。
//   b868 は相沢（face/char なし）、元の後続は jump=b22。
//   b870 は藤井（face/char なし）、元の後続は jump=b361。
//   b889 は悠太（face/char なし）、元の後続は jump=b603。
//   b895 は美咲（face=smile を後半へ継承）、元の後続は jump=b607。
//   b903 は美咲（face=shy を後半へ継承）、元の後続は jump=b261。
//   b920 は相沢（face/char なし）、元の後続は jump=b17。
// 方式は qa/edit_misaki10_b807_b815_b818_b819_b845_b846_b851_b860.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b862:5「俺も、隣で」／b863:6「台風並みって」／b868:4「この店へ」／b870:4「忘れてき」／
// b889:6「……落とし物」／b895:6「傘磨きが得意」／b903:6「二人きりで、」／b920:5「いただきた」。
// 新規ノード b1457〜b1464（美咲、既存の b 番号の最大値は 1456）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b862_b863_b868_b870_b889_b895_b903_b920.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b862', 'b1457', 5, '俺も、隣で', '固まってて'],
  ['misaki', 'b863', 'b1458', 6, '台風並みって', '言ってた'],
  ['misaki', 'b868', 'b1459', 4, 'この店へ', '預けた傘です'],
  ['misaki', 'b870', 'b1460', 4, '忘れてき', 'ちゃったー！'],
  ['misaki', 'b889', 'b1461', 6, '……落とし物', 'の傘は、'],
  ['misaki', 'b895', 'b1462', 6, '傘磨きが得意', 'なんだ。'],
  ['misaki', 'b903', 'b1463', 6, '二人きりで、', 'ちゃんと'],
  ['misaki', 'b920', 'b1464', 5, 'いただきた', 'いのですが'],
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
console.log('OK: split b862/b863/b868/b870/b889/b895/b903/b920 -> b1457..b1464');
