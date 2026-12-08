// W2 美咲の10字行先頭8件（b222・b228・b244・b265・b267・b268・b271・b276）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長9字（88件）、美咲は最長10字（114件）、
//   凛は最長10字（122件）、優奈は最長9字（148件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで美咲の10字行は106件になる。
//   b222 は美咲（face=sad を後半へ継承）、元の後続は jump=b740。
//   b228 は相沢（face/char なし）、元の後続は jump=b588。
//   b244 は美咲（face=shy を後半へ継承）、元の後続は jump=b742。
//   b265 は悠太（face/char なし）、元の後続は jump=b743。
//   b267 は悠太（face/char なし）、元の後続は jump=b694。
//   b268 は美咲（face=love を後半へ継承）、元の後続は jump=b933。
//   b271 は悠太（r18=true を後半へ継承）、元の後続は jump=b854。
//   b276 は美咲（face=ecstasy・r18=true を後半へ継承）、元の後続は jump=b695。
// 方式は qa/edit_misaki10_b107_b111_b136_b142_b151_b165_b204_b220.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b222:4「あの傘が」／b228:5「彼は言って」／b244:3「うん。」／b265:4「終わりに」／
// b267:3「俺で、」／b268:4「悠太くん」／b271:6「美咲さん……」／b276:5「ああっ……」。
// 新規ノード b1369〜b1376（美咲、既存の b 番号の最大値は 1368）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki10_b222_b228_b244_b265_b267_b268_b271_b276.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b222', 'b1369', 4, 'あの傘が', '、お父さんの'],
  ['misaki', 'b228', 'b1370', 5, '彼は言って', 'いました。'],
  ['misaki', 'b244', 'b1371', 3, 'うん。', '聞かせて。……'],
  ['misaki', 'b265', 'b1372', 4, '終わりに', '、って。……'],
  ['misaki', 'b267', 'b1373', 3, '俺で、', 'いいんですか。'],
  ['misaki', 'b268', 'b1374', 4, '悠太くん', 'じゃなきゃ、'],
  ['misaki', 'b271', 'b1375', 6, '美咲さん……', '本当に、'],
  ['misaki', 'b276', 'b1376', 5, 'ああっ……', '悠太くん、'],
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
console.log('OK: split b222/b228/b244/b265/b267/b268/b271/b276 -> b1369..b1376');
