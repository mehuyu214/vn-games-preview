// W2 セレナの10字行先頭8件（e66・e72・e78・e94・e95・e97・e100・e109）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（73件）。他作品は前ラン（07:46）時点の実測から変化なし
//   （桜・美咲・凛・優奈の台詞最長9字）。11字超は全作品で0件。
//   e66 は悠太（face/char なし）、元の後続は jump=e328。
//   e72 はセレナ（face=serious・char=true を後半へ継承）、元の後続は jump=e466。
//   e78 は悠太（face/char なし）、元の後続は jump=e507。
//   e94 はセレナ（face=laugh・char=true を後半へ継承）、元の後続は jump=e357。
//   e95 はセレナ（face=confused・char=true を後半へ継承）、元の後続は jump=e358。
//   e97 はセレナ（face=laugh・char=true を後半へ継承）、元の後続は jump=e418。
//   e100 はアラン（face/char なし）、元の後続は jump=e469。
//   e109 はセレナ（face=serious・char=true を後半へ継承）、元の後続は jump=e335。
// 方式は qa/edit_serena10_e05_e07_e09_e12_e25_e47_e58_e62.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e66:5「最終確認っ」／e72:4「分かって」／e78:3「人は、」／e94:3「あら、」／
// e95:5「喉から足が」／e97:3「ふふ、」／e100:3「やあ、」／e109:4「お願いが」。
// 新規ノード e729〜e736（セレナ、既存の e 番号の最大値は 728）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e66_e72_e78_e94_e95_e97_e100_e109.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e66', 'e729', 5, '最終確認っ', 'て、いった'],
  ['serena', 'e72', 'e730', 4, '分かって', 'おりますわ。'],
  ['serena', 'e78', 'e731', 3, '人は、', 'つくんですか。'],
  ['serena', 'e94', 'e732', 3, 'あら、', '失言ですわね。'],
  ['serena', 'e95', 'e733', 5, '喉から足が', '出るほど、'],
  ['serena', 'e97', 'e734', 3, 'ふふ、', '覚えましたわ。'],
  ['serena', 'e100', 'e735', 3, 'やあ、', '家庭教師くん。'],
  ['serena', 'e109', 'e736', 4, 'お願いが', 'ありますの。'],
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
console.log('OK: split e66/e72/e78/e94/e95/e97/e100/e109 -> e729..e736');
