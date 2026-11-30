// W2 セレナの17字行（e138・e155・e163・e167・e176・e177・e181・e189）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena17.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は17字（19件：e138・e155・e163・e167・e176・e177・e181・e189・e190・e201・e202・e221・e231・e233・e244・e247・e260・e275・e277）。
//   桜16字、美咲12字、優奈12字、凛の最長は16字。
//   e138 はセレナ、face=love・char=true、元の後続は e139。e155 はベルタ、元の後続は e156。
//   e163 はセレナ、face=shy・char=true、元の後続は e164。e167 は悠太、元の後続は e168。
//   e176 は悠太、jump=e296。e177 はベルタ、元の後続は e178。
//   e181 はベルタ、元の後続は e182。e189 は悠太、元の後続は e190。
//   いずれも end なし。
// 方式は qa/edit_serena17_e48_e69_e78_e81_e93_e112_e114_e133.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e513〜e520（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena17_e138_e155_e163_e167_e176_e177_e181_e189.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e138', 'e513', 10, '先生……。今の言葉、', '嬉しいですわ。'],
  ['serena', 'e155', 'e514', 11, '判定、今のは逃げです。', '明白な逃げ。'],
  ['serena', 'e163', 'e515', 10, '全部、わざとですわ。', 'ごめんなさい。'],
  ['serena', 'e167', 'e516', 10, 'ベルタさんまで共犯だ', 'ったとは……。'],
  ['serena', 'e176', 'e517', 9, '試すなら、最後まで', '試してください。'],
  ['serena', 'e177', 'e518', 11, '判定、先生は合格圏内。', '油断は禁物。'],
  ['serena', 'e181', 'e519', 8, '判定、今のは本音', 'じゃありませんね。'],
  ['serena', 'e189', 'e520', 10, 'え、認めるんですか。', '意外だな……。'],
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
console.log('OK: split e138/e155/e163/e167/e176/e177/e181/e189 -> e513..e520');
