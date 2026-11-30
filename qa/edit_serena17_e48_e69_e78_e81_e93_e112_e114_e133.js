// W2 セレナの17字行（e48・e69・e78・e81・e93・e112・e114・e133）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena17.js 新規、台詞＝name ありのみ）：
// - セレナの台詞の最長は17字（27件：e48・e69・e78・e81・e93・e112・e114・e133・e138・e155・e163・e167・e176・e177・e181・e189・e190・e201・e202・e221・e231・e233・e244・e247・e260・e275・e277）。
//   桜16字、美咲12字、優奈12字、凛の最長は16字。
//   e48 は悠太、元の後続は e49。e69 はグレゴリー、元の後続は e70。
//   e78 は悠太、元の後続は e79。e81 はセレナ、face=smile・char=true、元の後続は e82。
//   e93 は悠太、元の後続は e94。e112 は悠太、元の後続は e113。
//   e114 はセレナ、face=sad・char=true、元の後続は e115。e133 はベルタ、元の後続は e134。
//   いずれも jump・end なし（逐次後続）。
// 方式は qa/edit_rin17_c446_c459_c460_c461_c496.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e505〜e512（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena17_e48_e69_e78_e81_e93_e112_e114_e133.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e48', 'e505', 11, 'ベルタさん、いつの間に', '後ろに……。'],
  ['serena', 'e69', 'e506', 7, '……初対面で、', '手厳しい判定ですね。'],
  ['serena', 'e78', 'e507', 10, '人は、つくんですか。', '優しい嘘とか。'],
  ['serena', 'e81', 'e508', 9, '……試験中ですわ。', '今は、まだ内緒。'],
  ['serena', 'e93', 'e509', 7, '生徒が先生より', '上手なのに、ですか？'],
  ['serena', 'e112', 'e510', 10, '……はい？　婚約者、', 'ですか。俺が？'],
  ['serena', 'e114', 'e511', 11, '先生しか、いませんの。', '本当ですわ。'],
  ['serena', 'e133', 'e512', 10, '判定、今のは嘘です。', 'お嬢様、残念。'],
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
console.log('OK: split e48/e69/e78/e81/e93/e112/e114/e133 -> e505..e512');
