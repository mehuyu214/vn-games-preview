// W2 美咲の10字行先頭8件（b645・b651・b656・b666・b671・b679・b702・b703）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（58件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は50件になる。
//   b645 は悠太（face/char なし）、元の後続は jump=b438。
//   b651 は悠太（face/char なし）、元の後続は jump=b162。
//   b656 は美咲（face=sad を後半へ継承）、元の後続は jump=b445。
//   b666 は藤井（face/char なし）、元の後続は jump=b317。
//   b671 は悠太（face/char なし）、元の後続は jump=b532。
//   b679 は悠太（face/char なし）、元の後続は jump=b64。
//   b702 は美咲（face=sad を後半へ継承）、元の後続は jump=b84。
//   b703 は悠太（face/char なし）、元の後続は jump=b83。
// 方式は qa/edit_misaki10_b572_b573_b582_b610_b627_b636_b639_b643.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b645:3「今日は」／b651:6「忍者ですか、」／b656:3「ずっと」／b666:5「消えちゃう」／
// b671:6「だから友人、」／b679:5「目が笑って」／b702:5「黙って傘を」／b703:4「別の人。」。
// 新規ノード b1425〜b1432（美咲、既存の b 番号の最大値は 1424）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b645_b651_b656_b666_b671_b679_b702_b703.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b645', 'b1425', 3, '今日は', '唐揚げですね。'],
  ['misaki', 'b651', 'b1426', 6, '忍者ですか、', 'この人は'],
  ['misaki', 'b656', 'b1427', 3, 'ずっと', '言いたくて……'],
  ['misaki', 'b666', 'b1428', 5, '消えちゃう', 'じゃない！'],
  ['misaki', 'b671', 'b1429', 6, 'だから友人、', 'とだけ。'],
  ['misaki', 'b679', 'b1430', 5, '目が笑って', 'なかった）'],
  ['misaki', 'b702', 'b1431', 5, '黙って傘を', '差し出して'],
  ['misaki', 'b703', 'b1432', 4, '別の人。', '傘をくれた人'],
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
console.log('OK: split b645/b651/b656/b666/b671/b679/b702/b703 -> b1425..b1432');
