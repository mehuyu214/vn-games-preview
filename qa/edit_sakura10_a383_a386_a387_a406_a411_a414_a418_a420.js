// W2 桜の10字行（a383・a386・a387・a406・a411・a414・a418・a420）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（21件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで桜の10字行は13件になる。
//   a383 はさくら（face=serious・char=true を後半へ継承）、元の後続は jump=a112。
//   a386 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a155。
//   a387 は悠太（face/char なし）、元の後続は jump=a41。
//   a406 はさくら（face=ecstasy・char=true・r18=true を後半へ継承）、元の後続は jump=a339。
//   a411 は悠太（face/char なし）、元の後続は jump=a56。
//   a414 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a316。
//   a418 は悠太（face/char なし）、元の後続は jump=a52。
//   a420 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a326。
// 方式は qa/edit_sakura10_a262_a279_a298_a304_a311_a334_a372_a382.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a383:5「これ以上、」／a386:5「人と、決め」／a387:4「。それが」／a406:5「熱いのが、」／
// a411:4「現像には」／a414:6「像が浮かんで」／a418:4「嘘つくと」／a420:5「この公園、」。
// 新規ノード a773〜a780（桜、既存の a 番号の最大値は 772）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura10_a383_a386_a387_a406_a411_a414_a418_a420.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a383', 'a773', 5, 'これ以上、', '騒がないで'],
  ['sakura', 'a386', 'a774', 5, '人と、決め', 'なさいって'],
  ['sakura', 'a387', 'a775', 4, '。それが', '常識だった）'],
  ['sakura', 'a406', 'a776', 5, '熱いのが、', 'きた……。'],
  ['sakura', 'a411', 'a777', 4, '現像には', '時間がいる）'],
  ['sakura', 'a414', 'a778', 6, '像が浮かんで', 'くるの。'],
  ['sakura', 'a418', 'a779', 4, '嘘つくと', '左手が止まる'],
  ['sakura', 'a420', 'a780', 5, 'この公園、', '覚えてる？'],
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
console.log('OK: split a383/a386/a387/a406/a411/a414/a418/a420 -> a773..a780');
