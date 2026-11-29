// W2 セレナの19字行次8件（e79・e83・e86・e89・e90・e96・e97・e98）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena19_e79_e83_e86_e89_e90_e96_e97_e98.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は19字（49件：e79・e83・e86・e89・e90・e96・e97・e98・e105・e119・e126・e128・e131・e132・e134・e139・e140・e154・e162・e164・e168・e170・e175・e180・e188・e197・e207・e210・e211・e212・e214・e217・e224・e228・e229・e234・e237・e245・e250・e253・e256・e259・e264・e269・e271・e274・e276・e278・e281）。
//   桜の台詞最長は18字、美咲12字、優奈12字、凛の最長は18字。
//   e79 はセレナ、元の後続 e80。「つきますわ。」（6字）で分割。face=sad・char=true を後半へ継承。
//   e83 はベルタ、元の後続 e84。「判定、お二人の距離が近づいて」（13字）で分割。
//   e86 は悠太、元の後続 e87。「二階の鍵の部屋、」（8字）で分割。
//   e89 は悠太、元の後続 e90。「資格って、」（5字）で分割。
//   e90 はセレナ、元の後続 e91。「鍵はありますわ。」（8字）で分割。face=smile・char=true を後半へ継承。
//   e96 は悠太、元の後続 e97。「手、です。」（5字）で分割。
//   e97 はセレナ、元の後続 e98。「ふふ、覚えましたわ。」（10字）で分割。face=laugh・char=true を後半へ継承。
//   e98 は悠太、元の後続 e99。「（まただ。」（5字）で分割。
// 方式は qa/edit_serena19_e54_e58_e61_e62_e63_e65_e70_e71.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e412〜e419（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena19_e79_e83_e86_e89_e90_e96_e97_e98.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e79', 'e412', 6, 'つきますわ。', '優しい嘘も、意地悪な嘘も。'],
  ['serena', 'e83', 'e413', 14, '判定、お二人の距離が近づいて', 'おります。'],
  ['serena', 'e86', 'e414', 8, '二階の鍵の部屋、', 'やっぱり気になります。'],
  ['serena', 'e89', 'e415', 5, '資格って、', '鍵そのものじゃないんですか？'],
  ['serena', 'e90', 'e416', 8, '鍵はありますわ。', '資格こそが、本当の鍵。'],
  ['serena', 'e96', 'e417', 5, '手、です。', '喉から手が出る、が正解です。'],
  ['serena', 'e97', 'e418', 10, 'ふふ、覚えましたわ。', 'ありがとう、先生。'],
  ['serena', 'e98', 'e419', 5, '（まただ。', 'この間違い、絶対わざとだろ）'],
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
console.log('OK: split e79->e412, e83->e413, e86->e414, e89->e415, e90->e416, e96->e417, e97->e418, e98->e419');
