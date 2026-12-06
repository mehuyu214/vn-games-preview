// W2 桜の11字行（a376・a377・a379・a381・a384・a385・a397・a401）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜11字は13件、美咲は最長11字（116件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   a376 はさくら（face=serious・char=true）、元の後続は jump=a489。
//   a377 は店主（face/char なし）、元の後続は jump=a80。
//   a379 はさくら（face=love・char=true）、元の後続は jump=a256。
//   a381 は藤堂（face/char なし）、元の後続は jump=a310。
//   a384 は店主（face/char なし）、元の後続は jump=a186。
//   a385 は店主（face/char なし）、元の後続は jump=a228。
//   a397 はさくら（face=smile・char=true）、元の後続は jump=a304。
//   a401 はさくら（face=smile・char=true）、元の後続は jump=a349。
// 方式は qa/edit_sakura11_a278_a291_a301_a307_a309_a361_a373_a374.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a376:4「未現像の」／a377:6「一杯どうだ、」／a379:6「ねえ、もっと」／a381:6「強く聞こえる」／
// a384:6「のならある。」／a385:4「どうだ。」／a397:5「って言った」／a401:6「おじいちゃん」。
// 新規ノード a728〜a735（桜、既存の a 番号の最大値は 727）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura11_a376_a377_a379_a381_a384_a385_a397_a401.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a376', 'a728', 4, '未現像の', '古いロールは、'],
  ['sakura', 'a377', 'a729', 6, '一杯どうだ、', '冷えてるぞ'],
  ['sakura', 'a379', 'a730', 6, 'ねえ、もっと', '近くに来て'],
  ['sakura', 'a381', 'a731', 6, '強く聞こえる', 'でしょう。'],
  ['sakura', 'a384', 'a732', 6, 'のならある。', '一杯どうだ'],
  ['sakura', 'a385', 'a733', 4, 'どうだ。', '今日のは特別だ'],
  ['sakura', 'a397', 'a734', 5, 'って言った', 'フィルムを。'],
  ['sakura', 'a401', 'a735', 6, 'おじいちゃん', 'が撮った。'],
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
console.log('OK: split a376/a377/a379/a381/a384/a385/a397/a401 -> a728..a735');
