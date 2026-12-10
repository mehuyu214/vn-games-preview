// W2 セレナの10字行先頭8件（e238・e256・e257・e261・e269・e275・e279・e287）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（41件）。他作品は前ラン（11:46）時点の実測から変化なし
//   （桜・美咲・凛・優奈の台詞最長9字）。11字超は全作品で0件。
//   e238 はアラン（face/char なし）、元の後続は jump=e540。
//   e256 は悠太（r18=true を後半へ継承）、元の後続は jump=e452。
//   e257 はセレナ（face=pleasure・char=true・r18=true を後半へ継承）、元の後続は jump=e391。
//   e261 はセレナ（face=ecstasy・char=true・r18=true を後半へ継承）、元の後続は jump=e392。
//   e269 はセレナ（face=love・char=true を後半へ継承）、元の後続は jump=e455。
//   e275 は悠太（face/char なし）、元の後続は jump=e530。
//   e279 は悠太（face/char なし）、元の後続は jump=e504。
//   e287 はセレナ（face=confused・char=true を後半へ継承）、元の後続は jump=e15。
// 方式は qa/edit_serena10_e189_e190_e191_e193_e196_e202_e212_e215.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e238:4「妥当だ。」／e256:6「セレナ……い」／e257:5「判定は済み」／e261:6「わたしも……」／
// e269:5「ふふ、覚え」／e275:4「（違う。」／e279:5「（最後は、」／e287:5「あら、違い」。
// 新規ノード e761〜e768（セレナ、既存の e 番号の最大値は 760）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e238_e256_e257_e261_e269_e275_e279_e287.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e238', 'e761', 4, '妥当だ。', 'おめでとう、'],
  ['serena', 'e256', 'e762', 6, 'セレナ……い', 'いのか。'],
  ['serena', 'e257', 'e763', 5, '判定は済み', 'ましたわ。'],
  ['serena', 'e261', 'e764', 6, 'わたしも……', 'ああっ、'],
  ['serena', 'e269', 'e765', 5, 'ふふ、覚え', 'ましたわ。'],
  ['serena', 'e275', 'e766', 4, '（違う。', '俺のせいだ。'],
  ['serena', 'e279', 'e767', 5, '（最後は、', '正しい日本'],
  ['serena', 'e287', 'e768', 5, 'あら、違い', 'ましたわ。'],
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
console.log('OK: split e238/e256/e257/e261/e269/e275/e279/e287 -> e761..e768');
