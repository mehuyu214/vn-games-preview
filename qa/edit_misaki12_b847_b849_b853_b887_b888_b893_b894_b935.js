// W2 美咲の12字行残り8件（b847・b849・b853・b887・b888・b893・b894・b935）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は残り8件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b847 は美咲（face=surprise）、元の後続は jump=b421。
//   b849 は美咲（face=serious・char=true）、元の後続は jump=b563。
//   b853 は相沢（face/char なし）、元の後続は jump=b674。
//   b887 は店長（face/char なし）、元の後続は jump=b488。
//   b888 は美咲（face=surprise）、元の後続は jump=b414。
//   b893 は悠太（face/char なし）、元の後続は jump=b548。
//   b894 は悠太（face/char なし）、元の後続は jump=b533。
//   b935 は美咲（face=smile）、元の後続は jump=b507。
// 方式は qa/edit_misaki12_b760_b770_b802_b806_b814_b816_b832_b844.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b847:8「悠太くん、これ、」／b849:4「……傘、」／
// b853:7「誰かを待つため」／b887:4「来月末で」／b888:4「閉店……」／
// b893:5「キャップに」／b894:6「毎雨考えてた」／b935:9「なんとかなったね、」）。
// 新規ノード b1226〜b1233（美咲、既存の b 番号の最大値は 1225）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b847_b849_b853_b887_b888_b893_b894_b935.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b847', 'b1226', 8, '悠太くん、これ、', '回るよ。'],
  ['misaki', 'b849', 'b1227', 4, '……傘、', '持ってきました。'],
  ['misaki', 'b853', 'b1228', 7, '誰かを待つため', 'ではなく、'],
  ['misaki', 'b887', 'b1229', 4, '来月末で', '閉店が決まった。'],
  ['misaki', 'b888', 'b1230', 4, '閉店……', '来月末、ですか。'],
  ['misaki', 'b893', 'b1231', 5, 'キャップに', 'なってますね。'],
  ['misaki', 'b894', 'b1232', 6, '毎雨考えてた', '言葉ですよ。'],
  ['misaki', 'b935', 'b1233', 9, 'なんとかなったね、', '店長。'],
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
console.log('OK: split b847/b849/b853/b887/b888/b893/b894/b935 -> b1226..b1233');
