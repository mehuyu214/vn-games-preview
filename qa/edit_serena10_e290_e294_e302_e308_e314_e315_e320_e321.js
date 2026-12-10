// W2 セレナの10字行先頭8件（e290・e294・e302・e308・e314・e315・e320・e321）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（33件）。他作品は前ラン（12:46）時点の実測から変化なし
//   （桜・美咲・凛・優奈の台詞最長9字）。11字超は全作品で0件。
//   e290 はベルタ（face/char なし）、元の後続は jump=e05。
//   e294 はグレゴリー（face/char なし）、元の後続は jump=e68。
//   e302 は悠太（face/char なし）、元の後続は jump=e37。
//   e308 は悠太（face/char なし）、元の後続は jump=e102。
//   e314 はベルタ（face/char なし）、元の後続は jump=e18。
//   e315 は悠太（face/char なし）、元の後続は jump=e23。
//   e320 はベルタ（face/char なし）、元の後続は jump=e28。
//   e321 はセレナ（face=surprise・char=true を後半へ継承）、元の後続は jump=e36。
// 方式は qa/edit_serena10_e238_e256_e257_e261_e269_e275_e279_e287.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e290:4「初日から」／e294:4「申し上げ」／e302:4「ですね、」／e308:4「します、」／
// e314:5「緊張してお」／e315:6「手も借りたい」／e320:3「判定、」／e321:3「の？　」。
// 新規ノード e769〜e776（セレナ、既存の e 番号の最大値は 768）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e290_e294_e302_e308_e314_e315_e320_e321.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e290', 'e769', 4, '初日から', '減点ですね。'],
  ['serena', 'e294', 'e770', 4, '申し上げ', 'られません。'],
  ['serena', 'e302', 'e771', 4, 'ですね、', 'セレナさん。'],
  ['serena', 'e308', 'e772', 4, 'します、', 'アランさん。'],
  ['serena', 'e314', 'e773', 5, '緊張してお', 'られます。'],
  ['serena', 'e315', 'e774', 6, '手も借りたい', '』から。'],
  ['serena', 'e320', 'e775', 3, '判定、', '良い香りです。'],
  ['serena', 'e321', 'e776', 3, 'の？　', '驚きましたわ。'],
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
console.log('OK: split e290/e294/e302/e308/e314/e315/e320/e321 -> e769..e776');
