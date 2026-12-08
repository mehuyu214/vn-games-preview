// W2 桜の10字行（a262・a279・a298・a304・a311・a334・a372・a382）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（29件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで桜の10字行は21件になる。
//   a262 は悠太（face/char なし）、元の後続は jump=a579。
//   a279 は悠太（face/char なし）、元の後続は次ノード a280。
//   a298 はさくら（face=serious・char=true を後半へ継承）、元の後続は jump=a313。
//   a304 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a583。
//   a311 は悠太（face/char なし）、元の後続は jump=a410。
//   a334 はさくら（face=serious・char=true を後半へ継承）、元の後続は jump=a539。
//   a372 は店主（face/char なし）、元の後続は jump=a21。
//   a382 は悠太（face/char なし）、元の後続は jump=a248。
// 方式は qa/edit_sakura10_a163_a175_a178_a184_a185_a209_a227_a257.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a262:6「ああ。二人の」／a279:5「……本当に」／a298:5「夏の日から」／a304:4「わたしに」／
// a311:5「（……偶然」／a334:5「でも、渡し」／a372:5「一杯どうだ」／a382:6「た理由、半分」。
// 新規ノード a765〜a772（桜、既存の a 番号の最大値は 764）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura10_a262_a279_a298_a304_a311_a334_a372_a382.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a262', 'a765', 6, 'ああ。二人の', '未来ごと'],
  ['sakura', 'a279', 'a766', 5, '……本当に', '、いいのか'],
  ['sakura', 'a298', 'a767', 5, '夏の日から', '、ずっと。'],
  ['sakura', 'a304', 'a768', 4, 'わたしに', '、預けたの。'],
  ['sakura', 'a311', 'a769', 5, '（……偶然', '、にしては'],
  ['sakura', 'a334', 'a770', 5, 'でも、渡し', 'もしない。'],
  ['sakura', 'a372', 'a771', 5, '一杯どうだ', '。自信作だ'],
  ['sakura', 'a382', 'a772', 6, 'た理由、半分', 'はお前だ'],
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
console.log('OK: split a262/a279/a298/a304/a311/a334/a372/a382 -> a765..a772');
