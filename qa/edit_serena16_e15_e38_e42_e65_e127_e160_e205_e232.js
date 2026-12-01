// W2 セレナの16字行先頭8件（e15・e38・e42・e65・e127・e160・e205・e232）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena16.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は16字（13件：e15・e38・e42・e65・e127・e160・e205・e232・e238・e267・e273・e282・e284）。
//   桜15字、美咲12字、優奈12字、凛の最長は15字。
//   e15 はセレナ、face=shy・char=true、元の後続は jump=e396。e38 は悠太、元の後続は jump=e399。
//   e42 はセレナ、face=smile・char=true、元の後続は jump=e400。e65 はグレゴリー、元の後続は jump=e409。
//   e127 はセレナ、face=laugh・char=true、元の後続は jump=e365。e160 はセレナ、face=sad・char=true、元の後続は e161。
//   e205 は悠太、元の後続は jump=e380。e232 はセレナ、face=sad・char=true、元の後続は e233。
// 方式は qa/edit_rin16_c469_c487_c492_c495_c499_c514.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e532〜e539（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena16_e15_e38_e42_e65_e127_e160_e205_e232.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e15', 'e532', 8, 'ペラペラは失礼な', '言い方ですわね、'],
  ['serena', 'e38', 'e533', 8, '漱石が、まぐれで', '読めるものですか'],
  ['serena', 'e42', 'e534', 13, '……見てしまいましたわね、', '先生。'],
  ['serena', 'e65', 'e535', 8, '契約書、第七条を', 'ご確認ください、'],
  ['serena', 'e127', 'e536', 4, '先生！　', 'ありがとうございますわ、'],
  ['serena', 'e160', 'e537', 10, 'ごめんなさい、先生。', '黙っていて。'],
  ['serena', 'e205', 'e538', 7, 'セレナ。俺は、', 'あなたが好きです。'],
  ['serena', 'e232', 'e539', 5, '……はい。', 'おやすみなさい、先生。'],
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
console.log('OK: split e15/e38/e42/e65/e127/e160/e205/e232 -> e532..e539');
