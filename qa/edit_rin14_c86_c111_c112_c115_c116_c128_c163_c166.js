// W2 凛の14字行先頭8件（c86・c111・c112・c115・c116・c128・c163・c166）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin14.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は14字（53件）。
//   桜の最長は13字、セレナの最長は14字（27件）、美咲12字、優奈12字。15字超は全作品で0件。
//   c86 は真壁（face/char なし）、元の後続は jump=c308。
//   c111 は小野寺（face/char なし）、元の後続は jump=c400。
//   c112 は悠太（face/char なし）、元の後続は jump=c490。
//   c115 は凛（face=surprise・char=true を後半へ継承）、元の後続は jump=c401。
//   c116 は悠太（face/char なし）、元の後続は jump=c311。
//   c128 は凛（face=shy・char=true を後半へ継承）、元の後続は jump=c367。
//   c163 は真壁（face/char なし）、元の後続は jump=c458。
//   c166 は悠太（face/char なし）、元の後続は jump=c494。
// 方式は qa/edit_rin14_c07_c23_c33_c44_c60_c74_c76_c77.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c802〜c809（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin14_c86_c111_c112_c115_c116_c128_c163_c166.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c86', 'c802', 6, 'まあ高峰研は', '大丈夫だろうね。'],
  ['rin', 'c111', 'c803', 5, '心配で……', 'お二人のお幸せ……'],
  ['rin', 'c112', 'c804', 7, '分かってます。', 'だから余計に、'],
  ['rin', 'c115', 'c805', 7, '悠太。あなた、', '帰ったはずよ。'],
  ['rin', 'c116', 'c806', 8, '忘れ物を取りに。', '……嘘です、'],
  ['rin', 'c128', 'c807', 8, '学部生の肩で寝る', '大学院生……'],
  ['rin', 'c163', 'c808', 5, '助手くん、', 'ちょっといいかな。'],
  ['rin', 'c166', 'c809', 10, '（今はまだ言えない。', '言うな、'],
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
console.log('OK: split c86/c111/c112/c115/c116/c128/c163/c166 -> c802..c809');
