// W2 美咲の10字行先頭8件（b294・b300・b306・b313・b337・b341・b344・b348）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（106件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は98件になる。
//   b294 は相沢（face/char なし）、元の後続は jump=b697。
//   b300 は悠太（face/char なし）、元の後続は jump=b856。
//   b306 は悠太（face/char なし）、元の後続は jump=b08。
//   b313 は美咲（face=smile・char=true を後半へ継承）、元の後続は jump=b720。
//   b337 は美咲（face=surprise を後半へ継承）、元の後続は jump=b817。
//   b341 は美咲（face=sad を後半へ継承）、元の後続は jump=b779。
//   b344 は美咲（face=sad を後半へ継承）、元の後続は jump=b747。
//   b348 は悠太（face/char なし）、元の後続は jump=b177。
// 方式は qa/edit_misaki10_b222_b228_b244_b265_b267_b268_b271_b276.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b294:4「知人、と」／b300:6「……偶然か？」／b306:4「供養の顔」／b313:3「一つは」／
// b337:4「これだ、」／b341:4「『大島に」／b344:3「五年、」／b348:6「誰かが隠した」。
// 新規ノード b1377〜b1384（美咲、既存の b 番号の最大値は 1376）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b294_b300_b306_b313_b337_b341_b344_b348.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b294', 'b1377', 4, '知人、と', '言うべきか。'],
  ['misaki', 'b300', 'b1378', 6, '……偶然か？', '　いや、'],
  ['misaki', 'b306', 'b1379', 4, '供養の顔', 'じゃないです'],
  ['misaki', 'b313', 'b1380', 3, '一つは', '悠太くんの分。'],
  ['misaki', 'b337', 'b1381', 4, 'これだ、', '間違いない。'],
  ['misaki', 'b341', 'b1382', 4, '『大島に', '引き継ぐ』。'],
  ['misaki', 'b344', 'b1383', 3, '五年、', '守ってくれて。'],
  ['misaki', 'b348', 'b1384', 6, '誰かが隠した', 'みたいに'],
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
console.log('OK: split b294/b300/b306/b313/b337/b341/b344/b348 -> b1377..b1384');
