// W2 桜の15字行8件（a333・a334・a336・a341・a344・a350・a355・a357）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura15.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は15字（11件：a333・a334・a336・a341・a344・a350・a355・a357・a361・a362・a364）。
//   凛の最長は15字（50件）、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   a333 はさくら face=smile・char=true、元の後続は jump=a90。
//   a334 はさくら face=serious・char=true、元の後続は jump=a172。
//   a336 は悠太（face/char なし）、元の後続は jump=a217。
//   a341 は藤堂（face/char なし）、元の後続は jump=a287。
//   a344 は悠太（face/char なし）、元の後続は jump=a22。
//   a350 はさくら face=sad・char=true、元の後続は jump=a218。
//   a355 はさくら face=serious・char=true、元の後続は jump=a144。
//   a357 は藤堂（face/char なし）、元の後続は jump=a306。
// 方式は qa/edit_sakura15_a308_a310_a323_a324_a325_a326_a327_a329.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a538〜a545（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura15_a333_a334_a336_a341_a344_a350_a355_a357.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a333', 'a538', 8, '悠太の笑顔って、', 'もっと困った顔'],
  ['sakura', 'a334', 'a539', 10, 'でも、渡しもしない。', 'それも約束'],
  ['sakura', 'a336', 'a540', 7, '隠蔽じゃなく、', '庇護だったんだな'],
  ['sakura', 'a341', 'a541', 7, 'おかげで、家も', '静かになりました'],
  ['sakura', 'a344', 'a542', 9, '……いただきます。', '濃い、ですね'],
  ['sakura', 'a350', 'a543', 8, 'おじいちゃんを、', '恨んでたんだね'],
  ['sakura', 'a355', 'a544', 5, '詳しくは、', 'まだ言えない。ごめん'],
  ['sakura', 'a357', 'a545', 8, '先代は、我が家を', '脅すどころか。'],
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
console.log('OK: split a333/a334/a336/a341/a344/a350/a355/a357 -> a538..a545');
