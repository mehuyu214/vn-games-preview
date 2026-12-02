// W2 桜の13字行先頭8件（a272・a281・a284・a292・a294・a305・a339・a340）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura13_a11_a12_a25_a26_a33_a34_a41_a46.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は13字（16件）。
//   凛の最長は13字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   a272 はさくら（face=smile・char=true を後半へ継承）、元の後続は jump=a364。
//   a281 は悠太（face/char なし）、元の後続は a282。
//   a284 はさくら（face=smile・char=true を後半へ継承）、元の後続は a285。
//   a292 はさくら（face=smile・char=true を後半へ継承）、元の後続は a293。
//   a294 はさくら（face=smile・char=true を後半へ継承）、元の後続は a295。
//   a305 は藤堂（face/char なし）、元の後続は jump=a171。
//   a339 はさくら（face=ecstasy・char=true・r18=true を後半へ継承）、元の後続は jump=a264。
//   a340 は悠太（face/char なし）、元の後続は jump=a274。
// 方式は qa/edit_sakura13_a238_a248_a249_a251_a254_a255_a266_a270.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a634〜a641（桜、既存の a 番号の最大値は 633）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura13_a272_a281_a284_a292_a294_a305_a339_a340.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a272', 'a634', 8, '名前、考えたんだ', '。聞いて？'],
  ['sakura', 'a281', 'a635', 7, '（その笑顔が、', '一番平らだ）'],
  ['sakura', 'a284', 'a636', 8, 'そんなことないよ', '。嬉しいよ'],
  ['sakura', 'a292', 'a637', 7, '約束だよ。……', '指切り、しよ'],
  ['sakura', 'a294', 'a638', 6, 'わたしたち、', 'いい友達だよね'],
  ['sakura', 'a305', 'a639', 6, '世に出れば、', '人が傷つきます'],
  ['sakura', 'a339', 'a640', 9, '……悠太、わたし、', '幸せだよ'],
  ['sakura', 'a340', 'a641', 7, 'きっと笑ってる', '。空の暗室で'],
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
console.log('OK: split a272/a281/a284/a292/a294/a305/a339/a340 -> a634..a641');
