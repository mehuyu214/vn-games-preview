// W2 美咲の11字行（b848・b852・b861・b879・b881・b885・b896・b899）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（20件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b848 は相沢（face/char なし）、元の後続は jump=b609。
//   b852 は相沢（face/char なし）、元の後続は jump=b432。
//   b861 は美咲（face=serious）、元の後続は jump=b107。
//   b879 は店長（face/char なし）、元の後続は jump=b335。
//   b881 は悠太（face/char なし）、元の後続は jump=b401。
//   b885 は藤井（face/char なし）、元の後続は jump=b556。
//   b896 は相沢（face/char なし）、元の後続は jump=b430。
//   b899 は藤井（face/char なし）、元の後続は jump=b96。
// 方式は qa/edit_misaki11_b797_b798_b799_b804_b809_b810_b840_b841.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b848:5「最後の雨だ」／b852:3「確かに」／b861:7「見ちゃいけない」／b879:7「来たんだねえ、」／
// b881:6「結局来ません」／b885:7「よく似ている』」／b896:6「受け取りに、」／b899:8「先週はひどかった」。
// 新規ノード b1330〜b1337（美咲、既存の b 番号の最大値は 1329）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b848_b852_b861_b879_b881_b885_b896_b899.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b848', 'b1330', 5, '最後の雨だ', 'そうですね。'],
  ['misaki', 'b852', 'b1331', 3, '確かに', '受け取りました。'],
  ['misaki', 'b861', 'b1332', 7, '見ちゃいけない', 'ものです'],
  ['misaki', 'b879', 'b1333', 7, '来たんだねえ、', 'ついに。'],
  ['misaki', 'b881', 'b1334', 6, '結局来ません', 'でしたね。'],
  ['misaki', 'b885', 'b1335', 7, 'よく似ている』', 'ってさ。'],
  ['misaki', 'b896', 'b1336', 6, '受け取りに、', '来ました。'],
  ['misaki', 'b899', 'b1337', 8, '先週はひどかった', 'からね'],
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
console.log('OK: split b848/b852/b861/b879/b881/b885/b896/b899 -> b1330..b1337');
