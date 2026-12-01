// W2 桜の15字行8件（a308・a310・a323・a324・a325・a326・a327・a329）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura15.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は15字（19件：a308・a310・a323・a324・a325・a326・a327・a329・a333・a334・a336・a341・a344・a350・a355・a357・a361・a362・a364）。
//   凛の最長は15字（50件）、セレナの最長は15字（17件）、美咲12字、優奈12字。
//   a308 はさくら face=serious・char=true、元の後続は jump=a298。
//   a310 は藤堂（face/char なし）、元の後続は jump=a169。
//   a323 はさくら face=cry・char=true、元の後続は jump=a216。
//   a324 はさくら face=ecstasy・char=true・r18=true、元の後続は jump=a262。
//   a325 はさくら face=smile・char=true、元の後続は jump=a05。
//   a326 はさくら face=smile・char=true、元の後続は jump=a99。
//   a327 は藤堂（face/char なし）、元の後続は jump=a165。
//   a329 はさくら face=shy・char=true、元の後続は jump=a184。
// 方式は qa/edit_sakura15_a246_a253_a257_a268_a269_a276_a290_a303.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a530〜a537（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura15_a308_a310_a323_a324_a325_a326_a327_a329.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a308', 'a530', 9, '好きです。ずっと、', '好きだった。'],
  ['sakura', 'a310', 'a531', 6, '私は、穏便に', '済ませたいだけです'],
  ['sakura', 'a323', 'a532', 9, '藤堂さんの家族を、', '守ってたんだ'],
  ['sakura', 'a324', 'a533', 6, '悠太の全部、', 'わたしにちょうだい'],
  ['sakura', 'a325', 'a534', 9, '駅前の花屋さんに、', '用事があって'],
  ['sakura', 'a326', 'a535', 9, '夏休み、毎日ここで', '撮ってたよね'],
  ['sakura', 'a327', 'a536', 6, '個展の件は、', '申し訳なく思います'],
  ['sakura', 'a329', 'a537', 9, '昔から。さらっと、', '言うんだよね'],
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
console.log('OK: split a308/a310/a323/a324/a325/a326/a327/a329 -> a530..a537');
