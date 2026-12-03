// W2 凛の13字行つづき8件（c364・c371・c377・c382・c393・c403・c418・c424）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin13.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は13字（23件）。
//   桜の最長は12字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   c364 は凛（face=smile・char=true）、元の後続は jump=c537。
//   c371 は悠太（face/char なし）、元の後続は jump=c614。
//   c377 は凛（face=surprise・char=true）、元の後続は jump=c570。
//   c382 は凛（face=pleasure・char=true・r18=true）、元の後続は jump=c244。
//   c393 は凛（face=serious・char=true）、元の後続は jump=c548。
//   c403 は悠太（face/char なし）、元の後続は jump=c665。
//   c418 は真壁（face/char なし）、元の後続は jump=c526。
//   c424 は凛（face=shy・char=true）、元の後続は jump=c707。
// 方式は qa/edit_rin13_c239_c264_c276_c302_c341_c343_c356_c359.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c887〜c894（凛、既存の c 番号の最大値は 886）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin13_c364_c371_c377_c382_c393_c403_c418_c424.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c364', 'c887', 6, 'じゃあ共犯、', '確定ね、悠太。'],
  ['rin', 'c371', 'c888', 7, 'うちは訂正版を', '提出します、'],
  ['rin', 'c377', 'c889', 7, '最初から知って', 'いたんですか'],
  ['rin', 'c382', 'c890', 7, '悠太、お願い、', '離れないで。'],
  ['rin', 'c393', 'c891', 7, '原因は小野寺の', '貼り間違いよ'],
  ['rin', 'c403', 'c892', 7, '顔色が、本当に', '悪いですよ、'],
  ['rin', 'c418', 'c893', 8, 'これは、予想外の', '展開だね、'],
  ['rin', 'c424', 'c894', 8, '今夜、私から言い', 'たいことが'],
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
console.log('OK: split c364/c371/c377/c382/c393/c403/c418/c424 -> c887..c894');
