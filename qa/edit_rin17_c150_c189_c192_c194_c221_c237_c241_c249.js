// W2 凛の17字行（c150・c189・c192・c194・c221・c237・c241・c249）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin17.js 再利用、台詞＝name ありのみ）：
// - 凛の台詞の最長は17字（29件：c150・c189・c192・c194・c221・c237・c241・c249・c253・c275・c296・c297・c324・c330・c338・c347・c358・c363・c388・c400・c401・c420・c424・c431・c446・c459・c460・c461・c496）。
//   桜16字、美咲12字、優奈12字、セレナの最長は17字（27件）。
//   c150 は悠太、元の後続は jump=c369。c189 は真壁、元の後続は jump=c375。
//   c192 は高峰、元の後続は jump=c462。c194 は高峰、元の後続は jump=c300。
//   c221 は悠太、元の後続は jump=c421。c237 は凛（face=love・char）、元の後続は jump=c427。
//   c241 は凛（face=pleasure・char・r18）、元の後続は jump=c381。c249 は凛（face=pleasure・char・r18）、元の後続は jump=c473。
// 方式は qa/edit_rin17_c12_c24_c28_c42_c90_c95_c97_c143.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c685〜c692（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin17_c150_c189_c192_c194_c221_c237_c241_c249.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c150', 'c685', 9, '訂正文書、俺も一緒', 'に書きましょう、'],
  ['rin', 'c189', 'c686', 8, '参ったな。隠せば', '終わりだったのに、'],
  ['rin', 'c192', 'c687', 9, '生データの余白の字', '、私の字だろう、'],
  ['rin', 'c194', 'c688', 9, '気づかないふりが、', '一番の指導だよ。'],
  ['rin', 'c221', 'c689', 10, '真壁先生、ありがとう', 'ございました。'],
  ['rin', 'c237', 'c690', 9, '私もよ、悠太。私も', '、あなたが好き。'],
  ['rin', 'c241', 'c691', 9, 'んっ……悠太、近い', '……顔が熱い……'],
  ['rin', 'c249', 'c692', 11, '悠太、悠太……わたし、', '初めてなの、'],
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
console.log('OK: split c150/c189/c192/c194/c221/c237/c241/c249 -> c685..c692');
