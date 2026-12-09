// W2 凛の10字行先頭8件（c166・c168・c175・c182・c190・c191・c201・c215）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（100件）、桜は最長9字（88件）、
//   美咲は最長9字（10字行は前ランで0件化済み）、優奈は最長9字（148件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c166 は悠太（face/char なし）、元の後続は jump=c809。
//   c168 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c373。
//   c175 は小野寺（face/char なし）、元の後続は jump=c601。
//   c182 は凛（face=angry・char=true を後半へ継承）、元の後続は jump=c336。
//   c190 は高峰（face/char なし）、元の後続は jump=c720。
//   c191 は凛（face=surprise・char=true を後半へ継承）、元の後続は jump=c377。
//   c201 は高峰（face/char なし）、元の後続は jump=c722。
//   c215 は小野寺（face/char なし）、元の後続は jump=c302。
// 方式は qa/edit_rin10_c87_c93_c105_c106_c110_c132_c133_c151.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c166:5「（今はまだ」／c168:6「提出まであと」／c175:5「せ、先輩、」／c182:4「小野寺、」／
// c190:4「凛くん、」／c191:4「教授……」／c201:3「うん。」／c215:5「き、緊張で」。
// 新規ノード c1110〜c1117（凛、既存の c 番号の最大値は 1109）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c166_c168_c175_c182_c190_c191_c201_c215.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c166', 'c1110', 5, '（今はまだ', '言えない。'],
  ['rin', 'c168', 'c1111', 6, '提出まであと', '31分。'],
  ['rin', 'c175', 'c1112', 5, 'せ、先輩、', 'すごい……'],
  ['rin', 'c182', 'c1113', 4, '小野寺、', 'やめなさい。'],
  ['rin', 'c190', 'c1114', 4, '凛くん、', '小野寺くん。'],
  ['rin', 'c191', 'c1115', 4, '教授……', 'もしかして、'],
  ['rin', 'c201', 'c1116', 3, 'うん。', 'いい研究室だよ'],
  ['rin', 'c215', 'c1117', 5, 'き、緊張で', 'お腹が……'],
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
console.log('OK: split c166/c168/c175/c182/c190/c191/c201/c215 -> c1110..c1117');
