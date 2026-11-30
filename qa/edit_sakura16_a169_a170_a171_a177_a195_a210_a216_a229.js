// W2 桜の16字行（a169・a170・a171・a177・a195・a210・a216・a229）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura16.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は16字（30件）。これがその先頭8件。
//   凛の最長も16字（30件）、セレナ16字（13件）、美咲12字、優奈12字。
//   a169 は店主、元の後続は a170。a170 は藤堂、元の後続は jump=a328。
//   a171 はさくら face=serious・char=true、元の後続は jump=a334。
//   a177 は藤堂、元の後続は jump=a348。a195 は悠太、元の後続は a196。
//   a210 は悠太、元の後続は a211。a216 は悠太、元の後続は jump=a336。
//   a229 はミキ、元の後続は a230。いずれも end なし。
// 方式は qa/edit_sakura16_a62_a66_a89_a99_a106_a108_a109_a123.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// a229 はインデックス7が全角スペースのため cut=8（「！　」を前半末尾に置く）。
// a210 は cut=6（「現像しよう。」／「一枚ずつ、確かめよう」）。
// a216 は cut=7（「スキャンダルを」／「撮ったんじゃない。」）。
// 新規ノード a460〜a467（桜）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura16_a169_a170_a171_a177_a195_a210_a216_a229.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a169', 'a460', 8, '藤堂さん。ワシの', '店で何を言っとる'],
  ['sakura', 'a170', 'a461', 8, '店主。先代の件、', 'ご存じでしょう。'],
  ['sakura', 'a171', 'a462', 11, '出さない。約束だから、', '出さない。'],
  ['sakura', 'a177', 'a463', 8, '先代が、我が家の', '不祥事を撮った。'],
  ['sakura', 'a195', 'a464', 8, '……重い役目を、', '背負ってたんだな'],
  ['sakura', 'a210', 'a465', 6, '現像しよう。', '一枚ずつ、確かめよう'],
  ['sakura', 'a216', 'a466', 7, 'スキャンダルを', '撮ったんじゃない。'],
  ['sakura', 'a229', 'a467', 8, '藤堂さん、顔！　', '顔がすごいことに'],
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
console.log('OK: split a169/a170/a171/a177/a195/a210/a216/a229 -> a460..a467');
