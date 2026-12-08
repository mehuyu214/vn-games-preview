// W2 美咲の10字行先頭8件（b456・b457・b461・b470・b473・b487・b497・b501）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（82件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は74件になる。
//   b456 は悠太（face/char なし）、元の後続は jump=b145。
//   b457 は美咲（face=sad を後半へ継承）、元の後続は jump=b147。
//   b461 は悠太（face/char なし）、元の後続は jump=b183。
//   b470 は悠太（face/char なし）、元の後続は jump=b270。
//   b473 は悠太（face/char なし）、元の後続は jump=b290。
//   b487 は美咲（face=confused を後半へ継承）、元の後続は jump=b823。
//   b497 は美咲（face=cry・char=true を後半へ継承）、元の後続は jump=b787。
//   b501 は悠太（face/char なし）、元の後続は jump=b257。
// 方式は qa/edit_misaki10_b431_b434_b435_b437_b440_b441_b443_b453.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b456:3「店長が」／b457:4「わたし、」／b461:5「……全部、」／b470:6「……重くて、」／
// b473:6「元気そうで、」／b487:6「なんで店長の」／b497:6「……大事に、」／b501:5「不思議と、」。
// 新規ノード b1401〜b1408（美咲、既存の b 番号の最大値は 1400）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b456_b457_b461_b470_b473_b487_b497_b501.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b456', 'b1401', 3, '店長が', 'わざと組んでた'],
  ['misaki', 'b457', 'b1402', 4, 'わたし、', '知らなかった'],
  ['misaki', 'b461', 'b1403', 5, '……全部、', '繋がった）'],
  ['misaki', 'b470', 'b1404', 6, '……重くて、', '嬉しい）'],
  ['misaki', 'b473', 'b1405', 6, '元気そうで、', 'よかった'],
  ['misaki', 'b487', 'b1406', 6, 'なんで店長の', '名前が、'],
  ['misaki', 'b497', 'b1407', 6, '……大事に、', 'します。'],
  ['misaki', 'b501', 'b1408', 5, '不思議と、', '救われた）'],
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
console.log('OK: split b456/b457/b461/b470/b473/b487/b497/b501 -> b1401..b1408');
