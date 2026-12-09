// W2 美咲の10字行先頭8件（b979・b981・b993・b1030・b1035・b1038・b1046・b1049）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（10件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は2件になる。
//   b979 は美咲（face=sad を後半へ継承）、元の後続は jump=b578。
//   b981 は店長（face/char なし）、元の後続は jump=b891。
//   b993 は店長（face/char なし）、元の後続は jump=b519。
//   b1030 は美咲（face=surprise を後半へ継承）、元の後続は jump=b372。
//   b1035 は相沢（face/char なし）、元の後続は jump=b478。
//   b1038 は美咲（face=serious・char=true を後半へ継承）、元の後続は jump=b531。
//   b1046 は店長（face/char なし）、元の後続は jump=b604。
//   b1049 は店長（face/char なし）、元の後続は jump=b391。
// 方式は qa/edit_misaki10_b927_b932_b936_b938_b943_b958_b964_b966.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b979:5「……雨の日」／b981:6「なんとかなる」／b993:5「開店おめで」／b1030:4「どういう」／
// b1035:5「まだあった」／b1038:6「そうしてきた」／b1046:6「なんとかなる」／b1049:6「なんとかなる」。
// 新規ノード b1473〜b1480（美咲、既存の b 番号の最大値は 1472）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b979_b981_b993_b1030_b1035_b1038_b1046_b1049.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b979', 'b1473', 5, '……雨の日', 'に、聞く。'],
  ['misaki', 'b981', 'b1474', 6, 'なんとかなる', 'っしょ』'],
  ['misaki', 'b993', 'b1475', 5, '開店おめで', 'とうさん。'],
  ['misaki', 'b1030', 'b1476', 4, 'どういう', '意味ですか。'],
  ['misaki', 'b1035', 'b1477', 5, 'まだあった', 'んですね。'],
  ['misaki', 'b1038', 'b1478', 6, 'そうしてきた', 'んです。'],
  ['misaki', 'b1046', 'b1479', 6, 'なんとかなる', 'っしょ』'],
  ['misaki', 'b1049', 'b1480', 6, 'なんとかなる', 'っしょ。'],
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
console.log('OK: split b979/b981/b993/b1030/b1035/b1038/b1046/b1049 -> b1473..b1480');
