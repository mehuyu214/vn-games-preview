// W2 セレナの19字行先頭8件（e15・e29・e30・e38・e42・e43・e46・e47）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena19_e15_e29_e30_e38_e42_e43_e46_e47.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は19字（65件：e15・e29・e30・e38・e42・e43・e46・e47・e54・e58・e61・e62・e63・e65・e70・e71・e79・e83・e86・e89・e90・e96・e97・e98・e105・e119・e126・e128・e131・e132・e134・e139・e140・e154・e162・e164・e168・e170・e175・e180・e188・e197・e207・e210・e211・e212・e214・e217・e224・e228・e229・e234・e237・e245・e250・e253・e256・e259・e264・e269・e271・e274・e276・e278・e281）。
//   桜の台詞最長は18字、美咲12字、優奈12字、凛の最長は18字。
//   e15 はセレナ、元の後続 e16。「ペラペラは失礼な言い方ですわね、」（16字）で分割。face=shy・char=true を後半へ継承。
//   e29 は悠太、元の後続 e30。「あの『判定』って、」（9字）で分割。
//   e30 はセレナ、元の後続 e31。「五十年、あの口調ですわ。」（12字）で分割。face=laugh・char=true を後半へ継承。
//   e38 は悠太、元の後続 e39。「漱石が、まぐれで読めるものですか」（16字）で分割。
//   e42 はセレナ、元の後続 e43。「……見てしまいましたわね、先生。」（16字）で分割。face=smile・char=true を後半へ継承。
//   e43 は悠太、元の後続 e44。「ええ、まあ。」（6字）で分割。
//   e46 は悠太、元の後続 e47。「（まるで、バレたかったみたいな」（15字）で分割。
//   e47 はベルタ、元の後続 e48。「判定、見て見ぬふりが」（10字）で分割。
// 方式は qa/edit_rin19_c415_c417_c423_c450_c452_c467_c482.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e396〜e403（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena19_e15_e29_e30_e38_e42_e43_e46_e47.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e15', 'e396', 16, 'ペラペラは失礼な言い方ですわね、', '先生？'],
  ['serena', 'e29', 'e397', 9, 'あの『判定』って、', '長年の癖なんですか？'],
  ['serena', 'e30', 'e398', 12, '五十年、あの口調ですわ。', '直りませんの。'],
  ['serena', 'e38', 'e399', 16, '漱石が、まぐれで読めるものですか', '……。'],
  ['serena', 'e42', 'e400', 16, '……見てしまいましたわね、先生。', '全部。'],
  ['serena', 'e43', 'e401', 6, 'ええ、まあ。', '全部、聞いてしまいました。'],
  ['serena', 'e46', 'e402', 15, '（まるで、バレたかったみたいな', '笑顔だ）'],
  ['serena', 'e47', 'e403', 10, '判定、見て見ぬふりが', '一番無難でしょう。'],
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
console.log('OK: split e15->e396, e29->e397, e30->e398, e38->e399, e42->e400, e43->e401, e46->e402, e47->e403');
