// W2 桜の16字行（a242・a274・a283・a286・a288・a299・a306・a312）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura16.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は16字（22件）。これがその先頭8件。
//   凛の最長も16字（30件）、セレナ16字（13件）、美咲12字、優奈12字。
//   a242 はミキ、元の後続は a243。a274 はさくら face=laugh・char=true、元の後続は jump=a330。
//   a283 はミキ、元の後続は jump=a360。a286 は藤堂、元の後続は jump=a341。
//   a288 は藤堂、元の後続は jump=a351。a299 はさくら face=smile・char=true、元の後続は jump=a331。
//   a306 は藤堂、元の後続は jump=a222。a312 は悠太、元の後続は jump=a143。いずれも end なし。
// 方式は qa/edit_sakura16_a169_a170_a171_a177_a195_a210_a216_a229.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// a242 は cut=8（「大盛況っしょ！　」／「さくら、すごいよ」）。
// a274 は cut=6（「うん。ねえ、」／「フィルムみたいだね。」）。
// a283 は cut=7（「盛況だね。……」／「でもさくら、時々。」。「……」は2文字）。
// a286 は cut=4（「先日は、」／「ありがとうございました。」）。
// a288 は cut=9（「分からないままが、」／「穏当なのです。」）。
// a299 は cut=9（「暗室の灯みたいに、」／「暗い場所でも。」）。
// a306 は cut=8（「一生、秘密を抱え」／「てくれたのですね」）。
// a312 は cut=9（「（問い詰めるのは、」／「昼の顔でやる）」）。
// 新規ノード a468〜a475（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura16_a242_a274_a283_a286_a288_a299_a306_a312.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a242', 'a468', 8, '大盛況っしょ！　', 'さくら、すごいよ'],
  ['sakura', 'a274', 'a469', 6, 'うん。ねえ、', 'フィルムみたいだね。'],
  ['sakura', 'a283', 'a470', 7, '盛況だね。……', 'でもさくら、時々。'],
  ['sakura', 'a286', 'a471', 4, '先日は、', 'ありがとうございました。'],
  ['sakura', 'a288', 'a472', 9, '分からないままが、', '穏当なのです。'],
  ['sakura', 'a299', 'a473', 9, '暗室の灯みたいに、', '暗い場所でも。'],
  ['sakura', 'a306', 'a474', 8, '一生、秘密を抱え', 'てくれたのですね'],
  ['sakura', 'a312', 'a475', 9, '（問い詰めるのは、', '昼の顔でやる）'],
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
console.log('OK: split a242/a274/a283/a286/a288/a299/a306/a312 -> a468..a475');
