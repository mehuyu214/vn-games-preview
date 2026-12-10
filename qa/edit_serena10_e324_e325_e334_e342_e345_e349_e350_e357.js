// W2 セレナの10字行先頭8件（e324・e325・e334・e342・e345・e349・e350・e357）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（25件）。他作品は前ラン（13:46）時点の実測から変化なし
//   （桜・美咲・凛・優奈の台詞最長9字）。11字超は全作品で0件。
//   e324 はセレナ（face=surprise・char=true を後半へ継承）、元の後続は jump=e52。
//   e325 はセレナ（face=smile・char=true を後半へ継承）、元の後続は jump=e54。
//   e334 はアラン（face/char なし）、元の後続は jump=e107。
//   e342 はセレナ（face=smile・char=true を後半へ継承）、元の後続は jump=e200。
//   e345 はセレナ（face=sleepy・char=true を後半へ継承）、元の後続は jump=e220。
//   e349 は悠太（face/char なし）、元の後続は jump=e06。
//   e350 は悠太（face/char なし）、元の後続は jump=e08。
//   e357 はセレナ（face=laugh・char=true を後半へ継承）、元の後続は jump=e95。
// 方式は qa/edit_serena10_e290_e294_e302_e308_e314_e315_e320_e321.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e324:5「まっすぐな」／e325:4「本当に。」／e334:6「面白い館だ、」／e342:4「終わって」／
// e345:4「わたしも」／e349:5「……しかも」／e350:5「誰が撮った」／e357:6「ふふ、ごめん」。
// 新規ノード e777〜e784（セレナ、既存の e 番号の最大値は 776）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e324_e325_e334_e342_e345_e349_e350_e357.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e324', 'e777', 5, 'まっすぐな', '方ですわ。'],
  ['serena', 'e325', 'e778', 4, '本当に。', '困りますわ。'],
  ['serena', 'e334', 'e779', 6, '面白い館だ、', 'ここは。'],
  ['serena', 'e342', 'e780', 4, '終わって', 'しまうから。'],
  ['serena', 'e345', 'e781', 4, 'わたしも', '眠れなくて。'],
  ['serena', 'e349', 'e782', 5, '……しかも', '減点まで）'],
  ['serena', 'e350', 'e783', 5, '誰が撮った', 'んだ……）'],
  ['serena', 'e357', 'e784', 6, 'ふふ、ごめん', 'なさい。'],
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
console.log('OK: split e324/e325/e334/e342/e345/e349/e350/e357 -> e777..e784');
