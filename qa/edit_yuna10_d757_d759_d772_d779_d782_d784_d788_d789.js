// W2 優奈の10字行（d757・d759・d772・d779・d782・d784・d788・d789）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（40件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は32件になる。
//   d757 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d534。
//   d759 は悠太（face/char なし）、元の後続は jump=d500。
//   d772 は優奈（face=sad・char=true を後半へ継承）、元の後続は jump=d419。
//   d779 は悠太（face/char なし）、元の後続は jump=d442。
//   d782 は悠太（face/char なし）、元の後続は jump=d516。
//   d784 は白鳥（face/char なし）、元の後続は jump=d121b。
//   d788 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d218。
//   d789 は悠太（face/char なし）、元の後続は jump=d129。
// 方式は qa/edit_yuna10_d678_d708_d712_d729_d736_d740_d748_d753.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d757:5「資料の所在」／d759:5「あんな顔を」／d772:5「中に残した」／d779:5「俺も絶対に」／
// d782:5「封は開けて」／d784:4「と何度も」／d788:5「たった一通」／d789:3「記録が」。
// 新規ノード d1435〜d1442（優奈、既存の d 番号の最大値は 1434）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d757_d759_d772_d779_d782_d784_d788_d789.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd757', 'd1435', 5, '資料の所在', 'については'],
  ['yuna', 'd759', 'd1436', 5, 'あんな顔を', 'されたら。'],
  ['yuna', 'd772', 'd1437', 5, '中に残した', 'ものです。'],
  ['yuna', 'd779', 'd1438', 5, '俺も絶対に', '逃げるな。'],
  ['yuna', 'd782', 'd1439', 5, '封は開けて', 'ませんよ。'],
  ['yuna', 'd784', 'd1440', 4, 'と何度も', '聞きました。'],
  ['yuna', 'd788', 'd1441', 5, 'たった一通', 'の手紙です'],
  ['yuna', 'd789', 'd1442', 3, '記録が', '終わってますね'],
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
console.log('OK: split d757/d759/d772/d779/d782/d784/d788/d789 -> d1435..d1442');
