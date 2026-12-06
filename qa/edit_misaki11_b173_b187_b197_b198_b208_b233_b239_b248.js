// W2 美咲の11字行（b173・b187・b197・b198・b208・b233・b239・b248）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（100件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b173 は美咲（face=sad・char=true）、元の後続は jump=b670。
//   b187 は美咲（face=sad）、元の後続は jump=b641。
//   b197 は悠太（face/char なし）、元の後続は jump=b713。
//   b198 は美咲（face=serious・char=true）、元の後続は jump=b672。
//   b208 は悠太（face/char なし）、元の後続は jump=b930。
//   b233 は美咲（face=surprise）、元の後続は jump=b741。
//   b239 は藤井（face/char なし）、元の後続は jump=b434。
//   b248 は相沢（face/char なし）、元の後続は jump=b589。
// 方式は qa/edit_misaki11_b96_b100_b103_b116_b141_b150_b156_b161.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b173:5「返す前に、」／b187:6「相沢さんは、」／b197:5「（五年分の」／b198:4「そのまま」／
// b208:5「礼は、傘を」／b233:4「……え。」／b239:7「紳士、空港まで」／b248:6「ええ。また、」。
// 新規ノード b1250〜b1257（美咲、既存の b 番号の最大値は 1249）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b173_b187_b197_b198_b208_b233_b239_b248.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b173', 'b1250', 5, '返す前に、', '一度だけ……'],
  ['misaki', 'b187', 'b1251', 6, '相沢さんは、', '事故の時、'],
  ['misaki', 'b197', 'b1252', 5, '（五年分の', '埃と一緒に、'],
  ['misaki', 'b198', 'b1253', 4, 'そのまま', '……そうだね。'],
  ['misaki', 'b208', 'b1254', 5, '礼は、傘を', '返せてから、'],
  ['misaki', 'b233', 'b1255', 4, '……え。', '私に、ですか。'],
  ['misaki', 'b239', 'b1256', 7, '紳士、空港まで', '送るよ。'],
  ['misaki', 'b248', 'b1257', 6, 'ええ。また、', '雨の日に。'],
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
console.log('OK: split b173/b187/b197/b198/b208/b233/b239/b248 -> b1250..b1257');
