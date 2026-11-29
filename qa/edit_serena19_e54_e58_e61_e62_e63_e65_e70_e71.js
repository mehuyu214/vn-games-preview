// W2 セレナの19字行次8件（e54・e58・e61・e62・e63・e65・e70・e71）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena19_e54_e58_e61_e62_e63_e65_e70_e71.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は19字（57件：e54・e58・e61・e62・e63・e65・e70・e71・e79・e83・e86・e89・e90・e96・e97・e98・e105・e119・e126・e128・e131・e132・e134・e139・e140・e154・e162・e164・e168・e170・e175・e180・e188・e197・e207・e210・e211・e212・e214・e217・e224・e228・e229・e234・e237・e245・e250・e253・e256・e259・e264・e269・e271・e274・e276・e278・e281）。
//   桜の台詞最長は18字、美咲12字、優奈12字、凛の最長は18字。
//   e54 はセレナ、元の後続 e55。「理由はあります。」（8字）で分割。face=sad・char=true を後半へ継承。
//   e58 は悠太、元の後続 e59。「……何も見てません。」（10字）で分割。
//   e61 はセレナ、元の後続 e62。「嘘と配慮は紙一重ですわ。」（12字）で分割。face=wink・char=true を後半へ継承。
//   e62 はベルタ、元の後続 e63。「判定、今のは嘘です。」（10字）で分割。
//   e63 は悠太、元の jump=e64。「（判定、容赦ないな……。」（12字）で分割。
//   e65 はグレゴリー、元の後続 e66。「契約書、第七条をご確認ください、」（16字）で分割。
//   e70 は悠太、元の後続 e71。「（ベルタさん、誰にでも」（10字）で分割。
//   e71 はグレゴリー、元の後続 e72。「期限は一年。」（6字）で分割。
// 方式は qa/edit_serena19_e15_e29_e30_e38_e42_e43_e46_e47.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e404〜e411（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena19_e54_e58_e61_e62_e63_e65_e70_e71.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e54', 'e404', 8, '理由はあります。', 'でも今は言えませんの。'],
  ['serena', 'e58', 'e405', 10, '……何も見てません。', '聞いてもいません。'],
  ['serena', 'e61', 'e406', 12, '嘘と配慮は紙一重ですわ。', '覚えておいて。'],
  ['serena', 'e62', 'e407', 10, '判定、今のは嘘です。', '間違いありません。'],
  ['serena', 'e63', 'e408', 12, '（判定、容赦ないな……。', '少しは配慮を）'],
  ['serena', 'e65', 'e409', 16, '契約書、第七条をご確認ください、', '先生。'],
  ['serena', 'e70', 'e410', 11, '（ベルタさん、誰にでも', '判定するんだな）'],
  ['serena', 'e71', 'e411', 6, '期限は一年。', '例外は一切認められません。'],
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
console.log('OK: split e54->e404, e58->e405, e61->e406, e62->e407, e63->e408, e65->e409, e70->e410, e71->e411');
