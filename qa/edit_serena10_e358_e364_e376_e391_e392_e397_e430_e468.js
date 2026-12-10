// W2 セレナの10字行先頭8件（e358・e364・e376・e391・e392・e397・e430・e468）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（17件）。他作品は前ラン（14:46）時点の実測から変化なし
//   （桜・美咲・凛・優奈の台詞最長9字）。11字超は全作品で0件。
//   e358 はセレナ（face=confused・char=true を後半へ継承）、元の後続は jump=e96。
//   e364 はセレナ（face=sad・char=true を後半へ継承）、元の後続は jump=e124。
//   e376 はグレゴリー（face/char なし）、元の後続は jump=e184。
//   e391 はセレナ（face=pleasure・char=true・r18=true を後半へ継承）、元の後続は jump=e258。
//   e392 はセレナ（face=ecstasy・char=true・r18=true を後半へ継承）、元の後続は jump=e262。
//   e397 は悠太（face/char なし）、元の後続は jump=e30。
//   e430 は悠太（face/char なし）、元の後続は jump=e163。
//   e468 は悠太（face/char なし）、元の後続は jump=e83。
// 方式は qa/edit_serena10_e324_e325_e334_e342_e345_e349_e350_e357.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e358:5「緊張してお」／e364:5「無理なお願」／e376:5「お二人とも」／e391:5「合格の、ご」／
// e392:5「悠太……大」／e397:5「長年の癖な」／e430:5「全部わざと」／e468:5「誰を試して」。
// 新規ノード e785〜e792（セレナ、既存の e 番号の最大値は 784）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e358_e364_e376_e391_e392_e397_e430_e468.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e358', 'e785', 5, '緊張してお', 'りますの。'],
  ['serena', 'e364', 'e786', 5, '無理なお願', 'いでした。'],
  ['serena', 'e376', 'e787', 5, 'お二人とも', '、どうか。'],
  ['serena', 'e391', 'e788', 5, '合格の、ご', '褒美です。'],
  ['serena', 'e392', 'e789', 5, '悠太……大', '好き……！'],
  ['serena', 'e397', 'e790', 5, '長年の癖な', 'んですか？'],
  ['serena', 'e430', 'e791', 5, '全部わざと', 'だったと？'],
  ['serena', 'e468', 'e792', 5, '誰を試して', 'いるんだ）'],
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
console.log('OK: split e358/e364/e376/e391/e392/e397/e430/e468 -> e785..e792');
