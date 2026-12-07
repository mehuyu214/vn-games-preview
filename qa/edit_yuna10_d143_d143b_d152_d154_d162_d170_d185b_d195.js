// W2 優奈の10字行（d143・d143b・d152・d154・d162・d170・d185b・d195）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（104件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は96件になる。
//   d143 は優奈（face=serious・char=true）、元の後続は jump=d770。
//   d143b は優奈（face=serious・char=true）、元の後続は jump=d771。
//   d152 は優奈（face=surprise・char=true）、元の後続は jump=d859。
//   d154 は悠太（face/char なし）、元の後続は jump=d631。
//   d162 は悠太（face/char なし）、元の後続は jump=d861。
//   d170 は優奈（face=sad・char=true）、元の後続は jump=d542。
//   d185b は悠太（face/char なし）、元の後続は jump=d729。
//   d195 は悠太（face/char なし）、元の後続は jump=d611。
// 方式は qa/edit_yuna10_d04_d13_d27_d34_d44_d54_d64_d114.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d143:5「この本は、」／d143b:5「未返却で、」／d152:3「館長、」／d154:8「（『閉館ですよ』」／
// d162:3「三人で」／d170:4「わたしも」／d185b:5「（匂いだけ」／d195:4「榊さん、」。
// 新規ノード d1371〜d1378（優奈、既存の d 番号の最大値は 1370）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d143_d143b_d152_d154_d162_d170_d185b_d195.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd143', 'd1371', 5, 'この本は、', '祖母が除籍'],
  ['yuna', 'd143b', 'd1372', 5, '未返却で、', '本当は処分'],
  ['yuna', 'd152', 'd1373', 3, '館長、', '閉館後ですよ。'],
  ['yuna', 'd154', 'd1374', 8, '（『閉館ですよ』', 'が、'],
  ['yuna', 'd162', 'd1375', 3, '三人で', '届けましょう。'],
  ['yuna', 'd170', 'd1376', 4, 'わたしも', '同じでした。'],
  ['yuna', 'd185b', 'd1377', 5, '（匂いだけ', 'じゃない。'],
  ['yuna', 'd195', 'd1378', 4, '榊さん、', '落ち着いて。'],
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
console.log('OK: split d143/d143b/d152/d154/d162/d170/d185b/d195 -> d1371..d1378');
