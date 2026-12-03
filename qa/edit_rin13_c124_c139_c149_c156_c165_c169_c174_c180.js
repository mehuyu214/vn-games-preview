// W2 凛の13字行つづき8件（c124・c139・c149・c156・c165・c169・c174・c180）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin13.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は13字（47件）。
//   桜の最長は12字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   c124 は悠太（face/char なし）、元の後続は jump=c403。
//   c139 は小野寺（face/char なし）、元の後続は jump=c333。
//   c149 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c492。
//   c156 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c410。
//   c165 は真壁（face/char なし）、元の後続は jump=c335。
//   c169 は悠太（face/char なし）、元の後続は jump=c459。
//   c174 は真壁（face/char なし）、元の後続は jump=c460。
//   c180 は悠太（face/char なし）、元の後続は jump=c495。
// 方式は qa/edit_sakura13_a342_a352_a360_a366_a370_a378_a403_a409.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c863〜c870（凛、既存の c 番号の最大値は 862）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin13_c124_c139_c149_c156_c165_c169_c174_c180.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c124', 'c863', 7, '凛さん、少し寝', 'てください。'],
  ['rin', 'c139', 'c864', 7, 'しょ、照合……', '生データの、'],
  ['rin', 'c149', 'c865', 7, '故意じゃない証', '拠になるわ。'],
  ['rin', 'c156', 'c866', 7, '教授、ご報告が', '遅れました。'],
  ['rin', 'c165', 'c867', 7, 'ふうん。……健', '闘を祈るよ、'],
  ['rin', 'c169', 'c868', 7, '最終電車じゃな', 'いんですね、'],
  ['rin', 'c174', 'c869', 7, '見事だね。数値', 'が生きてる。'],
  ['rin', 'c180', 'c870', 7, '（来た。一番痛', 'いところを、'],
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
console.log('OK: split c124/c139/c149/c156/c165/c169/c174/c180 -> c863..c870');
