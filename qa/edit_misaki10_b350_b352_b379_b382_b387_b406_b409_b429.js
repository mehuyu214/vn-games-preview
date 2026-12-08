// W2 美咲の10字行先頭8件（b350・b352・b379・b382・b387・b406・b409・b429）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（98件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は90件になる。
//   b350 は美咲（face=sad を後半へ継承）、元の後続は jump=b208。
//   b352 は美咲（face=serious・char=true を後半へ継承）、元の後続は jump=b212。
//   b379 は美咲（face=surprise・char=true を後半へ継承）、元の後続は jump=b193。
//   b382 は相沢（face/char なし）、元の後続は jump=b229。
//   b387 は悠太（face/char なし）、元の後続は jump=b264。
//   b406 は藤井（face/char なし）、元の後続は jump=b100。
//   b409 は悠太（face/char なし）、元の後続は jump=b782。
//   b429 は藤井（face/char なし）、元の後続は jump=b205。
// 方式は qa/edit_misaki10_b294_b300_b306_b313_b337_b341_b344_b348.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b350:4「台帳も、」／b352:3「ずっと」／b379:6「五年分なんて」／b382:5「口癖みたい」／
// b387:6「夜勤のたびに」／b406:6「忘れられない」／b409:6「日付と天気で」／b429:4「空港まで」。
// 新規ノード b1385〜b1392（美咲、既存の b 番号の最大値は 1384）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b350_b352_b379_b382_b387_b406_b409_b429.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b350', 'b1385', 4, '台帳も、', '手紙も、全部'],
  ['misaki', 'b352', 'b1386', 3, 'ずっと', '預かってた傘を'],
  ['misaki', 'b379', 'b1387', 6, '五年分なんて', '、重くて'],
  ['misaki', 'b382', 'b1388', 5, '口癖みたい', 'に、何度も'],
  ['misaki', 'b387', 'b1389', 6, '夜勤のたびに', '、ずっと'],
  ['misaki', 'b406', 'b1390', 6, '忘れられない', '言い方で'],
  ['misaki', 'b409', 'b1391', 6, '日付と天気で', '追えば、'],
  ['misaki', 'b429', 'b1392', 4, '空港まで', '、一直線でね'],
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
console.log('OK: split b350/b352/b379/b382/b387/b406/b409/b429 -> b1385..b1392');
