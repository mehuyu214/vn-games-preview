// W2 セレナの19字行次8件（e105・e119・e126・e128・e131・e132・e134・e139）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena19_e105_e119_e126_e128_e131_e132_e134_e139.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は19字（41件：e105・e119・e126・e128・e131・e132・e134・e139・e140・e154・e162・e164・e168・e170・e175・e180・e188・e197・e207・e210・e211・e212・e214・e217・e224・e228・e229・e234・e237・e245・e250・e253・e256・e259・e264・e269・e271・e274・e276・e278・e281）。
//   桜の台詞最長は18字、美咲12字、優奈12字、凛の最長は18字。
//   e105 はベルタ、元の後続 e106。「判定、この男は騒がしい。」（12字）で分割。
//   e119 はセレナ、元の後続 e120。「ありがとうございますわ。」（12字）で分割。face=love・char=true を後半へ継承。
//   e126 は悠太、元の後続 e127。「……一回だけ、ですよ。」（11字）で分割。
//   e128 は悠太、元の jump=e129。「（結局やるのか、俺は。」（11字）で分割。
//   e131 は悠太、元の後続 e132。「嘘のつけないところ、ですかね。」（15字）で分割。
//   e132 はセレナ、元の後続 e133。「あら、わたくし嘘なんて、」（12字）で分割。face=shy・char=true を後半へ継承。
//   e134 はアラン、元の後続 e135。「ははは！　」（5字）で分割。
//   e139 はアラン、元の後続 e140。「お、言うじゃないか。」（10字）で分割。
// 方式は qa/edit_serena19_e79_e83_e86_e89_e90_e96_e97_e98.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e420〜e427（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena19_e105_e119_e126_e128_e131_e132_e134_e139.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e105', 'e420', 12, '判定、この男は騒がしい。', '耳が疲れます。'],
  ['serena', 'e119', 'e421', 12, 'ありがとうございますわ。', '一生の恩です。'],
  ['serena', 'e126', 'e422', 11, '……一回だけ、ですよ。', '本当に一回だけ。'],
  ['serena', 'e128', 'e423', 11, '（結局やるのか、俺は。', '情けないな……）'],
  ['serena', 'e131', 'e424', 15, '嘘のつけないところ、ですかね。', 'たぶん。'],
  ['serena', 'e132', 'e425', 12, 'あら、わたくし嘘なんて、', 'つきませんわ。'],
  ['serena', 'e134', 'e426', 5, 'ははは！　', 'この館、使用人が一番正直だ。'],
  ['serena', 'e139', 'e427', 10, 'お、言うじゃないか。', '気に入ったよ、君。'],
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
console.log('OK: split e105->e420, e119->e421, e126->e422, e128->e423, e131->e424, e132->e425, e134->e426, e139->e427');
