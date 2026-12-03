// W2 セレナの13字行残り4件（e401・e411・e412・e443）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena13.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は13字（4件）。
//   桜の最長は12字、凛の最長は12字、美咲12字、優奈12字。15字超は全作品で0件。
//   e401 は悠太（face/char なし）、元の後続は jump=e44。
//   e411 はグレゴリー（face/char なし）、元の後続は jump=e72。
//   e412 はセレナ（face=sad・char=true）、元の後続は jump=e80。
//   e443 はグレゴリー（face/char なし）、元の後続は jump=e218。
// 方式は qa/edit_serena13_e272_e278_e281_e283_e303_e309_e339_e353.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（e401:3「全部、」／e411:5「例外は一切」／
// e412:6「優しい嘘も、」／e443:5「応接間に、」）。
// 新規ノード e621〜e624（セレナ、既存の e 番号の最大値は 620）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena13_e401_e411_e412_e443.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e401', 'e621', 3, '全部、', '聞いてしまいました。'],
  ['serena', 'e411', 'e622', 5, '例外は一切', '認められません。'],
  ['serena', 'e412', 'e623', 6, '優しい嘘も、', '意地悪な嘘も。'],
  ['serena', 'e443', 'e624', 5, '応接間に、', 'お越しください。'],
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
console.log('OK: split e401/e411/e412/e443 -> e621..e624');
