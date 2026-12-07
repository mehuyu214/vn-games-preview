// W2 凛の11字行（c288・c293・c305・c317・c319・c329・c342・c353）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（77件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c288 は凛（face=smile・char=true）、元の後続は jump=c387。
//   c293 は小野寺（face/char なし）、元の後続は jump=c658。
//   c305 は高峰（face/char なし）、元の後続は jump=c559。
//   c317 は凛（face=sad・char=true）、元の後続は jump=c580。
//   c319 は凛（face=smile・char=true）、元の後続は jump=c607。
//   c329 は小野寺（face/char なし）、元の後続は jump=c544。
//   c342 は凛（face=smile・char=true）、元の後続は jump=c531。
//   c353 は悠太（face/char なし）、元の後続は jump=c562。
// 方式は qa/edit_rin11_c130_c136_c140_c188_c202_c217_c249_c277.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c288:6「最終電車まで」／c293:6「何か大きな、」／c305:6「人がデータを」／c317:6「……本当に、」／
// c319:5「誤差ゼロで」／c329:6「余分に買って」／c342:5「これは誤差」／c353:6「凛さん、俺に」。
// 新規ノード c1011〜c1018（凛、既存の c 番号の最大値は 1010）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c288_c293_c305_c317_c319_c329_c342_c353.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c288', 'c1011', 6, '最終電車まで', 'あと3分。'],
  ['rin', 'c293', 'c1012', 6, '何か大きな、', '取り返しの'],
  ['rin', 'c305', 'c1013', 6, '人がデータを', '裏切るだけ'],
  ['rin', 'c317', 'c1014', 6, '……本当に、', '助かったわ'],
  ['rin', 'c319', 'c1015', 5, '誤差ゼロで', '終わらせて、'],
  ['rin', 'c329', 'c1016', 6, '余分に買って', 'きました、'],
  ['rin', 'c342', 'c1017', 5, 'これは誤差', 'じゃないわ、'],
  ['rin', 'c353', 'c1018', 6, '凛さん、俺に', '決めさせて'],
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
console.log('OK: split c288/c293/c305/c317/c319/c329/c342/c353 -> c1011..c1018');
