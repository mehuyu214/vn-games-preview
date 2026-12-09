// W2 美咲の10字行先頭8件（b708・b711・b713・b722・b737・b740・b742・b743）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（50件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は42件になる。
//   b708 は美咲（face=sad を後半へ継承）、元の後続は jump=b509。
//   b711 は店長（face/char なし）、元の後続は jump=b415。
//   b713 は悠太（face/char なし）、元の後続は jump=b427。
//   b722 は店長（face/char なし）、元の後続は jump=b61。
//   b737 は美咲（face=surprise・char=true を後半へ継承）、元の後続は jump=b420。
//   b740 は美咲（face=sad を後半へ継承）、元の後続は jump=b551。
//   b742 は美咲（face=shy を後半へ継承）、元の後続は jump=b384。
//   b743 は悠太（face/char なし）、元の後続は jump=b358。
// 方式は qa/edit_misaki10_b645_b651_b656_b666_b671_b679_b702_b703.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b708:5「その人じゃ」／b711:5「知ってて、」／b713:3「後悔も」／b722:5「おれも年を」／
// b737:5「帰ってくる」／b740:4「物だって」／b742:5「閉店したら」／b743:4「じゃあ、」。
// 新規ノード b1433〜b1440（美咲、既存の b 番号の最大値は 1432）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b708_b711_b713_b722_b737_b740_b742_b743.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b708', 'b1433', 5, 'その人じゃ', 'なかった。'],
  ['misaki', 'b711', 'b1434', 5, '知ってて、', '黙ってた。'],
  ['misaki', 'b713', 'b1435', 3, '後悔も', '落ちればいい。'],
  ['misaki', 'b722', 'b1436', 5, 'おれも年を', '取るはずだ'],
  ['misaki', 'b737', 'b1437', 5, '帰ってくる', 'んですか。'],
  ['misaki', 'b740', 'b1438', 4, '物だって', '知りました。'],
  ['misaki', 'b742', 'b1439', 5, '閉店したら', '、うちで。'],
  ['misaki', 'b743', 'b1440', 4, 'じゃあ、', 'これからは。'],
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
console.log('OK: split b708/b711/b713/b722/b737/b740/b742/b743 -> b1433..b1440');
