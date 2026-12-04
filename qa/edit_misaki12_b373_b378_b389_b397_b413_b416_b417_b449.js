// W2 美咲の12字行先頭8件（b373・b378・b389・b397・b413・b416・b417・b449）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は64件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b373 は店長（face/char なし）、元の後続は jump=b155。
//   b378 は美咲（face=sad・char なし）、元の後続は jump=b186。
//   b389 は店長（face/char なし）、元の後続は jump=b678。
//   b397 は悠太（face/char なし）、元の後続は jump=b41。
//   b413 は美咲（face=confused・char=true）、元の後続は jump=b133。
//   b416 は悠太（face/char なし）、元の後続は jump=b151。
//   b417 は店長（face/char なし）、元の後続は jump=b152。
//   b449 は美咲（face=sad・char なし）、元の後続は jump=b702。
// 方式は qa/edit_misaki12_b328_b343_b351_b354_b359_b361_b365_b372.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b373:6「まだ終わって」／b378:5「娘だって、」／
// b389:7「……なったねえ」／b397:5「なんで先輩」／b413:7「今までの経験上」／
// b416:5「先代の真似」／b417:7「心配するおれに」／b449:8「ずぶ濡れのわたし」）。
// 新規ノード b1170〜b1177（美咲、既存の b 番号の最大値は 1169）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b373_b378_b389_b397_b413_b416_b417_b449.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b373', 'b1170', 6, 'まだ終わって', 'ないんだから'],
  ['misaki', 'b378', 'b1171', 5, '娘だって、', '分かってくれて'],
  ['misaki', 'b389', 'b1172', 7, '……なったねえ', '、本当に。'],
  ['misaki', 'b397', 'b1173', 5, 'なんで先輩', 'が震えるんだ）'],
  ['misaki', 'b413', 'b1174', 7, '今までの経験上', '、百発百中'],
  ['misaki', 'b416', 'b1175', 5, '先代の真似', 'だったんですか'],
  ['misaki', 'b417', 'b1176', 7, '心配するおれに', '、笑ってね'],
  ['misaki', 'b449', 'b1177', 8, 'ずぶ濡れのわたし', 'を見て、'],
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
console.log('OK: split b373/b378/b389/b397/b413/b416/b417/b449 -> b1170..b1177');
