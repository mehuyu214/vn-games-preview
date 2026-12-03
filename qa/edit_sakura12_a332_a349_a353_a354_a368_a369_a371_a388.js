// W2 桜の12字行先頭8件（a332・a349・a353・a354・a368・a369・a371・a388）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。桜12字は14件、美咲104件、凛85件、優奈100件、セレナ36件。
//   15字超は全作品で0件。
//   a332 はさくら（face=laugh・char=true）、元の後続は jump=a412。
//   a349 はさくら（face=smile・char=true）、元の後続は jump=a300。
//   a353 はさくら（face=smile・char=true）、元の後続は jump=a82。
//   a354 はさくら（face=smile・char=true）、元の後続は jump=a101。
//   a368 はさくら（face=smile・char=true）、元の後続は jump=a244。
//   a369 は藤堂（face/char なし）、元の後続は jump=a167。
//   a371 はさくら（face=smile・char=true）、元の後続は jump=a193。
//   a388 は悠太（face/char なし）、元の後続は jump=a49。
// 方式は qa/edit_sakura12_a224_a239_a240_a247_a267_a271_a275_a295.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（a332:6「おじいちゃん」／a349:6「だから、駅で」／
// a353:6「公園の桜か、」／a354:5「『あの子は」／a368:7「夜、時間ある？」／
// a369:6「会場は、すぐ」／a371:6「偶然なんて、」／a388:7「が一番なんでも」）。
// 新規ノード a674〜a681（桜、既存の a 番号の最大値は 673）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura12_a332_a349_a353_a354_a368_a369_a371_a388.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a332', 'a674', 6, 'おじいちゃん', 'の代からの、'],
  ['sakura', 'a349', 'a675', 6, 'だから、駅で', '待ってたの。'],
  ['sakura', 'a353', 'a676', 6, '公園の桜か、', '駅の時計台か'],
  ['sakura', 'a354', 'a677', 5, '『あの子は', '目がいい』って'],
  ['sakura', 'a368', 'a678', 7, '夜、時間ある？', '　大事な話'],
  ['sakura', 'a369', 'a679', 6, '会場は、すぐ', '元に戻せます'],
  ['sakura', 'a371', 'a680', 6, '偶然なんて、', '嘘。ごめんね'],
  ['sakura', 'a388', 'a681', 7, 'が一番なんでも', 'なくない）'],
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
console.log('OK: split a332/a349/a353/a354/a368/a369/a371/a388 -> a674..a681');
