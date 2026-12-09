// W2 美咲の10字行先頭8件（b807・b815・b818・b819・b845・b846・b851・b860）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（34件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は26件になる。
//   b807 は悠太（face/char なし）、元の後続は jump=b585。
//   b815 は美咲（face=surprise を後半へ継承）、元の後続は jump=b234。
//   b818 は店長（face/char なし）、元の後続は jump=b09。
//   b819 は美咲（face=surprise を後半へ継承）、元の後続は jump=b176。
//   b845 は藤井（face/char なし）、元の後続は jump=b583。
//   b846 は店長（face/char なし）、元の後続は jump=b459。
//   b851 は相沢（face/char なし）、元の後続は jump=b613。
//   b860 は美咲（face=smile を後半へ継承）、元の後続は jump=b267。
// 方式は qa/edit_misaki10_b747_b764_b776_b778_b780_b781_b790_b795.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b807:6「そっと返して」／b815:6「あなたこそ、」／b818:4「店の前、」／b819:4「……中、」／
// b845:5「海外に行く」／b846:5「月末に一回」／b851:5「傘だけでも」／b860:5「自分から、」。
// 新規ノード b1449〜b1456（美咲、既存の b 番号の最大値は 1448）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b807_b815_b818_b819_b845_b846_b851_b860.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b807', 'b1449', 6, 'そっと返して', 'くれた。'],
  ['misaki', 'b815', 'b1450', 6, 'あなたこそ、', '雨なのに'],
  ['misaki', 'b818', 'b1451', 4, '店の前、', '川みたいだよ'],
  ['misaki', 'b819', 'b1452', 4, '……中、', '何か入ってる'],
  ['misaki', 'b845', 'b1453', 5, '海外に行く', 'んだって。'],
  ['misaki', 'b846', 'b1454', 5, '月末に一回', 'だけだね。'],
  ['misaki', 'b851', 'b1455', 5, '傘だけでも', '返そう、と'],
  ['misaki', 'b860', 'b1456', 5, '自分から、', '歩いていく'],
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
console.log('OK: split b807/b815/b818/b819/b845/b846/b851/b860 -> b1449..b1456');
