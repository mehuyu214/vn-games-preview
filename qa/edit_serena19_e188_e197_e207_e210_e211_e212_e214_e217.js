// W2 セレナの19字行次8件（e188・e197・e207・e210・e211・e212・e214・e217）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena19_e188_e197_e207_e210_e211_e212_e214_e217.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は19字（25件：e188・e197・e207・e210・e211・e212・e214・e217・e224・e228・e229・e234・e237・e245・e250・e253・e256・e259・e264・e269・e271・e274・e276・e278・e281）。
//   桜の台詞最長は18字、美咲12字、優奈12字、凛の最長は18字。
//   e188 はセレナ、元の後続 e189。「アラン、わたくしは……」（11字）で分割。face=serious・char=true を後半へ継承。
//   e197 はセレナ、元の後続 e198。「怖いの。判定する側なのに、」（13字）で分割。face=smile・char=true を後半へ継承。
//   e207 は悠太、元の後続 e208。「好きです。審査抜きで、」（11字）で分割。
//   e210 は悠太、元の jump=e216。「（ベルタさん、やっぱり」（11字）で分割。
//   e211 は悠太、元の後続 e212。「……寒くなってきましたね、」（13字）で分割。
//   e212 はセレナ、元の後続 e213。「……そう、ですわね。」（10字）で分割。face=sad・char=true を後半へ継承。
//   e214 は悠太、元の後続 e215。「（分かってる。」（7字）で分割。
//   e217 はグレゴリー、元の後続 e218。「明日、正午。」（6字）で分割。
// 方式は qa/edit_serena19_e140_e154_e162_e164_e168_e170_e175_e180.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e436〜e443（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena19_e188_e197_e207_e210_e211_e212_e214_e217.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e188', 'e436', 11, 'アラン、わたくしは……', '自分の気持ちが。'],
  ['serena', 'e197', 'e437', 13, '怖いの。判定する側なのに、', 'すごく怖い。'],
  ['serena', 'e207', 'e438', 11, '好きです。審査抜きで、', '心から好きです。'],
  ['serena', 'e210', 'e439', 11, '（ベルタさん、やっぱり', '聞いてたのか！）'],
  ['serena', 'e211', 'e440', 13, '……寒くなってきましたね、', 'セレナさん。'],
  ['serena', 'e212', 'e441', 10, '……そう、ですわね。', '風邪をひきますわ。'],
  ['serena', 'e214', 'e442', 7, '（分かってる。', '自分でもよく分かる……）'],
  ['serena', 'e217', 'e443', 6, '明日、正午。', '応接間に、お越しください。'],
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
console.log('OK: split e188->e436, e197->e437, e207->e438, e210->e439, e211->e440, e212->e441, e214->e442, e217->e443');
