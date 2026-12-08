// W2 優奈の10字行（d882・d884・d897・d903・d911・d924・d930・d950）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（24件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は16件になる。
//   d882 は園田（face/char なし）、元の後続は jump=d341。
//   d884 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d213b。
//   d897 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d434。
//   d903 は優奈（face=sad・char=true を後半へ継承）、元の後続は jump=d618。
//   d911 は優奈（face=serious・char=true を後半へ継承）、元の後続は jump=d87。
//   d924 は優奈（face=smile・char=true を後半へ継承）、元の後続は jump=d420。
//   d930 は優奈（face=shy・char=true を後半へ継承）、元の後続は jump=d332。
//   d950 は優奈（face=smile・char=true を後半へ継承）、元の後続は jump=d550。
// 方式は qa/edit_yuna10_d804_d808_d810_d833_d836_d851_d872_d876.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d882:5「もう辞めて」／d884:5「お届け物が」／d897:5「もう終わり」／d903:5「自分で規則」／
// d911:5「放ってお」／d924:6「この本はもう」／d930:3「本当に」／d950:5「誰かの心に」。
// 新規ノード d1451〜d1458（優奈、既存の d 番号の最大値は 1450）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d882_d884_d897_d903_d911_d924_d930_d950.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd882', 'd1451', 5, 'もう辞めて', 'いたんだ。'],
  ['yuna', 'd884', 'd1452', 5, 'お届け物が', 'あります。'],
  ['yuna', 'd897', 'd1453', 5, 'もう終わり', 'にします。'],
  ['yuna', 'd903', 'd1454', 5, '自分で規則', 'を破った。'],
  ['yuna', 'd911', 'd1455', 5, '放っておけ', 'ませんから'],
  ['yuna', 'd924', 'd1456', 6, 'この本はもう', '大丈夫。'],
  ['yuna', 'd930', 'd1457', 3, '本当に', '優しいですね。'],
  ['yuna', 'd950', 'd1458', 5, '誰かの心に', '住むの』。'],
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
console.log('OK: split d882/d884/d897/d903/d911/d924/d930/d950 -> d1451..d1458');
