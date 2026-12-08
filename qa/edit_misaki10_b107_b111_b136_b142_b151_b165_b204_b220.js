// W2 美咲の10字行先頭8件（b107・b111・b136・b142・b151・b165・b204・b220）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（122件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は114件になる。
//   b107 は悠太（face/char なし）、元の後続は jump=b631。
//   b111 は悠太（face/char なし）、元の後続は jump=b886。
//   b136 は店長（face/char なし）、元の後続は jump=b602。
//   b142 は美咲（face=surprise を後半へ継承）、元の後続は jump=b633。
//   b151 は店長（face/char なし）、元の後続は jump=b664。
//   b165 は美咲（face=surprise・char=true を後半へ継承）、元の後続は jump=b737。
//   b204 は藤井（face/char なし）、元の後続は jump=b608。
//   b220 は美咲（face=shy を後半へ継承）、元の後続は jump=b931。
// 方式は qa/edit_misaki10_b47_b53_b54_b63_b78_b80_b90_b105.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b107:5「忘れ物だよ」／b111:5「雨の日だけ」／b136:4「オーナー」／b142:4「『大島に」／
// b151:4「あの傘を」／b165:5「……海外。」／b204:6「帰りはあたし」／b220:4「五年間、」。
// 新規ノード b1361〜b1368（美咲、既存の b 番号の最大値は 1360）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b107_b111_b136_b142_b151_b165_b204_b220.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b107', 'b1361', 5, '忘れ物だよ', '、忘れ物。'],
  ['misaki', 'b111', 'b1362', 5, '雨の日だけ', 'に絞れば、'],
  ['misaki', 'b136', 'b1363', 4, 'オーナー', 'の都合でね。'],
  ['misaki', 'b142', 'b1364', 4, '『大島に', '引き継ぐ』。'],
  ['misaki', 'b151', 'b1365', 4, 'あの傘を', '預かった時、'],
  ['misaki', 'b165', 'b1366', 5, '……海外。', '……いつ、'],
  ['misaki', 'b204', 'b1367', 6, '帰りはあたし', 'が送る。'],
  ['misaki', 'b220', 'b1368', 4, '五年間、', '言えなかった'],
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
console.log('OK: split b107/b111/b136/b142/b151/b165/b204/b220 -> b1361..b1368');
