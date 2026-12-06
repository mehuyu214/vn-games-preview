// W2 美咲の11字行（b360・b362・b363・b369・b371・b377・b381・b383）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（84件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b360 は悠太（face/char なし）、元の後続は jump=b06。
//   b362 は相沢（face/char なし）、元の後続は jump=b700。
//   b363 は藤井（face/char なし）、元の後続は jump=b35。
//   b369 は悠太（face/char なし）、元の後続は jump=b105。
//   b371 は美咲（face=serious）、元の後続は jump=b120。
//   b377 は悠太（face/char なし）、元の後続は jump=b179。
//   b381 は美咲（face=shy）、元の後続は jump=b221。
//   b383 は店長（face/char なし）、元の後続は jump=b238。
// 方式は qa/edit_misaki11_b263_b280_b288_b330_b335_b339_b340_b356.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b360:6「黙祷は三秒で」／b362:5「急がなくて」／b363:6「ブラックで、」／b369:5「相沢さん、」／
// b371:5「五年前の、」／b377:4「……傘の」／b381:8「読んでください、」／b383:5「おれの代で」。
// 新規ノード b1266〜b1273（美咲、既存の b 番号の最大値は 1265）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b360_b362_b363_b369_b371_b377_b381_b383.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b360', 'b1266', 6, '黙祷は三秒で', '終わった）'],
  ['misaki', 'b362', 'b1267', 5, '急がなくて', '結構ですよ。'],
  ['misaki', 'b363', 'b1268', 6, 'ブラックで、', '熱々のやつ'],
  ['misaki', 'b369', 'b1269', 5, '相沢さん、', '詰めが甘い）'],
  ['misaki', 'b371', 'b1270', 5, '五年前の、', 'あの日の記録'],
  ['misaki', 'b377', 'b1271', 4, '……傘の', '持ち主、って誰'],
  ['misaki', 'b381', 'b1272', 8, '読んでください、', 'お願い'],
  ['misaki', 'b383', 'b1273', 5, 'おれの代で', '終わらなくて'],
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
console.log('OK: split b360/b362/b363/b369/b371/b377/b381/b383 -> b1266..b1273');
