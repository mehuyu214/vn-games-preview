// W2 美咲の10字行先頭8件（b431・b434・b435・b437・b440・b441・b443・b453）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（90件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は82件になる。
//   b431 は美咲（face=cry を後半へ継承）、元の後続は jump=b228。
//   b434 は藤井（face/char なし）、元の後続は jump=b905。
//   b435 は相沢（face/char なし）、元の後続は jump=b1005。
//   b437 は美咲（face=sad を後半へ継承）、元の後続は jump=b255。
//   b440 は美咲（face=smile を後半へ継承）、元の後続は jump=b286。
//   b441 は藤井（face/char なし）、元の後続は jump=b288。
//   b443 は悠太（face/char なし）、元の後続は jump=b34。
//   b453 は悠太（face/char なし）、元の後続は jump=b124。
// 方式は qa/edit_misaki10_b350_b352_b379_b382_b387_b406_b409_b429.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b431:4「わたしは」／b434:5「泣くのは車」／b435:4「目元が。」／b437:5「……また、」／
// b440:3「ふふ、」／b441:3「五年、」／b443:4「記憶力は」／b453:5「　傘ごと、」。
// 新規ノード b1393〜b1400（美咲、既存の b 番号の最大値は 1392）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b431_b434_b435_b437_b440_b441_b443_b453.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b431', 'b1393', 4, 'わたしは', 'そう思います'],
  ['misaki', 'b434', 'b1394', 5, '泣くのは車', 'の中でね、'],
  ['misaki', 'b435', 'b1395', 4, '目元が。', '……どうか、'],
  ['misaki', 'b437', 'b1396', 5, '……また、', '預かるから'],
  ['misaki', 'b440', 'b1397', 3, 'ふふ、', '楽しみにしてて'],
  ['misaki', 'b441', 'b1398', 3, '五年、', '待ったんだから'],
  ['misaki', 'b443', 'b1399', 4, '記憶力は', 'すごいけど）'],
  ['misaki', 'b453', 'b1400', 5, '　傘ごと、', 'この店を）'],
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
console.log('OK: split b431/b434/b435/b437/b440/b441/b443/b453 -> b1393..b1400');
