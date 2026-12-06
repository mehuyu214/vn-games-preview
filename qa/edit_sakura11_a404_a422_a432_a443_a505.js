// W2 桜の11字行（a404・a422・a432・a443・a505）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜11字は5件、美咲は最長11字（116件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   a404 はさくら（face=ecstasy・char=true・r18=true）、元の後続は jump=a315。
//   a422 は店主（face/char なし）、元の後続は jump=a113。
//   a432 はさくら（face=shy・char=true）、元の後続は jump=a329。
//   a443 はさくら（face=smile・char=true）、元の後続は jump=a59。
//   a505 はミキ（face/char なし）、元の後続は jump=a111。
// 方式は qa/edit_sakura11_a376_a377_a379_a381_a384_a385_a397_a401.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// a404:7「だいじょうぶ、」／a422:4「本当に、」／a432:6「そういうこと」／a443:7「わたしの写真展」／
// a505:5「会場に文句」。
// 新規ノード a736〜a740（桜、既存の a 番号の最大値は 735）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura11_a404_a422_a432_a443_a505.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a404', 'a736', 7, 'だいじょうぶ、', 'だから。'],
  ['sakura', 'a422', 'a737', 4, '本当に、', 'それでいいのか'],
  ['sakura', 'a432', 'a738', 6, 'そういうこと', '言うよね。'],
  ['sakura', 'a443', 'a739', 7, 'わたしの写真展', '、来て？'],
  ['sakura', 'a505', 'a740', 5, '会場に文句', '言ってくる！'],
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
console.log('OK: split a404/a422/a432/a443/a505 -> a736..a740');
