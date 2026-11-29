// W2 セレナの18字行（e143・e144・e145・e148・e149・e150・e156・e161）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena18.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は18字（28件：e143・e144・e145・e148・e149・e150・e156・e161・e165・e166・e182・e191・e193・e195・e196・e200・e203・e209・e213・e215・e223・e225・e230・e239・e252・e265・e268・e279）。
//   桜17字、美咲12字、優奈12字、凛の最長は17字。
//   e143 はアラン、元の後続は e144。e144 は悠太、元の後続は e145。
//   e145 はアラン、元の後続は e146。e148 はセレナ（face=surprise・char）、元の後続は e149。
//   e149 はベルタ、元の後続は e150。e150 は悠太、元の後続は e151。
//   e156 は悠太、元の jump=e157。e161 はセレナ（face=smile・char）、元の後続は e162。
// 方式は qa/edit_serena18_e100_e110_e113_e120_e121_e124_e125_e135.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e477〜e484（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena18_e143_e144_e145_e148_e149_e150_e156_e161.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e143', 'e477', 12, 'じゃあ本物になればいい。', '簡単な話だ。'],
  ['serena', 'e144', 'e478', 10, 'アランさん、ずいぶん', '煽りますね……。'],
  ['serena', 'e145', 'e479', 9, '本気の顔が見たくて', 'ね。悪く思うなよ。'],
  ['serena', 'e148', 'e480', 8, 'せ、先生……！？', '　今のは、その……。'],
  ['serena', 'e149', 'e481', 9, '判定、演技を完全に', '超えました。拍手。'],
  ['serena', 'e150', 'e482', 9, '（言ってしまった。', 'でも、嘘じゃない）'],
  ['serena', 'e156', 'e483', 10, '（判定、当たってるの', 'が一番痛い……）'],
  ['serena', 'e161', 'e484', 9, '最初から、ずっと試', 'しておりましたわ。'],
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
console.log('OK: split e143/e144/e145/e148/e149/e150/e156/e161 -> e477..e484');
