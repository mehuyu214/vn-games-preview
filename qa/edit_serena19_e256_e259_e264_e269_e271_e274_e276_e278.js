// W2 セレナの19字行次8件（e256・e259・e264・e269・e271・e274・e276・e278）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena19_e256_e259_e264_e269_e271_e274_e276_e278.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は19字（9件：e256・e259・e264・e269・e271・e274・e276・e278・e281）。
//   桜の台詞最長は18字、美咲12字、優奈12字、凛の最長は18字。
//   e256 は悠太、元の後続 e257。「セレナ……いいのか。」（10字）で分割。r18 を後半へ継承。
//   e259 はセレナ、元の後続 e260。「あっ……悠太、優しく、して……」（15字）で分割。face=pleasure・char=true・r18 を後半へ継承。
//   e264 はベルタ、元の後続 e265。「判定、新婚の朝。」（8字）で分割。
//   e269 はセレナ、end=true（EDノード）。「ふふ、覚えましたわ。」（10字）で分割。face=love・char=true を後半へ継承、end は後半へ移行。
//   e271 はセレナ、元の後続 e272。「判定は……保留、ですわ。」（12字）で分割。face=sad・char=true を後半へ継承。
//   e274 はベルタ、元の後続 e275。「判定、誰のせいでもない。」（12字）で分割。
//   e276 はセレナ、元の後続 e277。「先生の授業、楽しかったですわ。」（15字）で分割。face=cry・char=true を後半へ継承。
//   e278 はセレナ、元の後続 e279。「猫の手も、借りたいくらい、」（13字）で分割。face=cry・char=true を後半へ継承。
// 方式は qa/edit_serena19_e224_e228_e229_e234_e237_e245_e250_e253.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e452〜e459（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena19_e256_e259_e264_e269_e271_e274_e276_e278.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e256', 'e452', 10, 'セレナ……いいのか。', '本当に、いいのか。'],
  ['serena', 'e259', 'e453', 15, 'あっ……悠太、優しく、して……', 'お願い。'],
  ['serena', 'e264', 'e454', 8, '判定、新婚の朝。', 'お茶をお持ちしました。'],
  ['serena', 'e269', 'e455', 10, 'ふふ、覚えましたわ。', '……大好き、悠太。'],
  ['serena', 'e271', 'e456', 12, '判定は……保留、ですわ。', 'ごめんなさい。'],
  ['serena', 'e274', 'e457', 12, '判定、誰のせいでもない。', '……はずです。'],
  ['serena', 'e276', 'e458', 15, '先生の授業、楽しかったですわ。', '本当に。'],
  ['serena', 'e278', 'e459', 13, '猫の手も、借りたいくらい、', '楽しかった。'],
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
console.log('OK: split e256->e452, e259->e453, e264->e454, e269->e455, e271->e456, e274->e457, e276->e458, e278->e459');
