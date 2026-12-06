// W2 美咲の11字行（b263・b280・b288・b330・b335・b339・b340・b356）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（92件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b263 は悠太（face/char なし）、元の後続は jump=b590。
//   b280 は美咲（face=sleepy・char=true）、元の後続は jump=b855。
//   b288 は美咲（face=surprise）、元の後続は jump=b676。
//   b330 は相沢（face/char なし）、元の後続は jump=b745。
//   b335 は店長（face/char なし）、元の後続は jump=b722。
//   b339 は美咲（face=serious、先頭に全角空白あり）、元の後続は jump=b115。
//   b340 は店長（face/char なし）、元の後続は jump=b140。
//   b356 は相沢（face/char なし）、元の後続は jump=b249。
// 方式は qa/edit_misaki11_b173_b187_b197_b198_b208_b233_b239_b248.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b263:5「好きです。」／b280:7「……悠太くんの」／b288:4「これ……」／b330:7「若い方なのに、」／
// b335:7「長かったねえ、」／b339:4「　なんで」／b340:5「おれの代で」／b356:5「雨は、また」。
// 新規ノード b1258〜b1265（美咲、既存の b 番号の最大値は 1257）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b263_b280_b288_b330_b335_b339_b340_b356.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b263', 'b1258', 5, '好きです。', '美咲さんが。'],
  ['misaki', 'b280', 'b1259', 7, '……悠太くんの', '腕の中、'],
  ['misaki', 'b288', 'b1260', 4, 'これ……', '相沢さんから。'],
  ['misaki', 'b330', 'b1261', 7, '若い方なのに、', '夜勤で。'],
  ['misaki', 'b335', 'b1262', 7, '長かったねえ、', '五年か。'],
  ['misaki', 'b339', 'b1263', 4, '　なんで', '人名なんですか'],
  ['misaki', 'b340', 'b1264', 5, 'おれの代で', '終わらせない'],
  ['misaki', 'b356', 'b1265', 5, '雨は、また', '降りますから'],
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
console.log('OK: split b263/b280/b288/b330/b335/b339/b340/b356 -> b1258..b1265');
