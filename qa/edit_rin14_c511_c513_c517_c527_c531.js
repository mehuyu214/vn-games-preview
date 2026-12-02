// W2 凛の14字行残り5件（c511・c513・c517・c527・c531）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin14.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は14字（5件：c511,c513,c517,c527,c531）。これで凛の14字行は0件になる。
//   桜の最長は13字、セレナの最長は14字（27件）、美咲12字、優奈12字。15字超は全作品で0件。
//   c511 は悠太（face/char なし）、元の後続は jump=c34。
//   c513 は悠太（face/char なし）、元の後続は jump=c75。
//   c517 は真壁（face/char なし）、元の後続は jump=c180。
//   c527 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c299。
//   c531 は凛（face=smile・char=true を後半へ継承）、元の後続は jump=c282。
// 方式は qa/edit_rin14_c481_c485_c486_c489_c493_c500_c503_c506.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c850〜c854（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin14_c511_c513_c517_c527_c531.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c511', 'c850', 7, '覚悟して聞こう', '、何が来ても）'],
  ['rin', 'c513', 'c851', 6, 'なんだよな、', 'この子は本当に）'],
  ['rin', 'c517', 'c852', 8, 'んだけどね、私は', '、最初から。'],
  ['rin', 'c527', 'c853', 8, '私たちの正直さを', '証明します、'],
  ['rin', 'c531', 'c854', 8, '決定なのよ、もう', '決まったの。'],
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
console.log('OK: split c511/c513/c517/c527/c531 -> c850..c854');
