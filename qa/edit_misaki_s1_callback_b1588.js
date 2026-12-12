// W2 質的改善：美咲編の選択 b35（s1）に判定直前の回収分岐 b1588 を与える
// 診断（2026-12-12 12:46 ラン）：前ラン（桜 trust 回収）の続きとして
// 判定フラグの台詞回収を他作品へ展開する。美咲編では ask/seek に
// 台詞回収分岐がある一方、最初の選択 b35「バックヤードへ、美咲の様子を
// 見に行く（s1:1）／レジを守って、客の相手をする（s1:0）」の s1 は
// GOOD/NORMAL 判定 b213 に使われるのみで、相沢へ言い出す直前に
// あの日の選択へ美咲が言及する台詞がなかった。
// 対応：seek 回収（b1575、b1581/b1587 で合流）の直後・判定 b213 の
// 直前に branch b1588 を挿入。s1>=1 なら「あの日、バックヤードへ
// 来てくれた。一人じゃ、なかった。だから今、言えるんだ」、else なら
// 「あの日、レジを守ってくれた。店を、私の帰る場所を。だから今、
// 言えるんだ」と回収して b213 へ合流する。判定前の共通ルートのため
// 両分岐とも到達可能で、s1 の判定条件・既存セーブ互換は不変。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_s1_callback_b1588.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

// [id, name, text, jump]
const THEN = [
  ['b1589', '美咲', 'あの日、', 'b1590'],
  ['b1590', '美咲', 'バックヤードへ', 'b1591'],
  ['b1591', '美咲', '来てくれた。', 'b1592'],
  ['b1592', '美咲', '一人じゃ、', 'b1593'],
  ['b1593', '美咲', 'なかった。', 'b1594'],
  ['b1594', '美咲', 'だから今、', 'b1595'],
  ['b1595', '美咲', '言えるんだ。', 'b213'],
];
const ELSE = [
  ['b1596', '美咲', 'あの日、レジを', 'b1597'],
  ['b1597', '美咲', '守ってくれた。', 'b1598'],
  ['b1598', '美咲', '店を、', 'b1599'],
  ['b1599', '美咲', '私の帰る場所を。', 'b1600'],
  ['b1600', '美咲', 'だから今、', 'b1601'],
  ['b1601', '美咲', '言えるんだ。', 'b213'],
];

const choice = g.scenes.find(x => x.id === 'b35');
if (!choice || !choice.choice) throw new Error('choice not found: b35');
if (JSON.stringify(choice.choice[0].set) !== '{"s1":1}' ||
    JSON.stringify(choice.choice[1].set) !== '{"s1":0}') {
  throw new Error(`b35 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const gate = g.scenes.find(x => x.id === 'b213');
if (!gate || !gate.branch || gate.branch.flag !== 's1' || gate.branch.min !== 1) {
  throw new Error(`b213 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchors = ['b1581', 'b1587'].map(id => g.scenes.find(x => x.id === id));
for (const a of anchors) {
  if (!a || a.jump !== 'b213') throw new Error(`${a && a.id}.jump mismatch: ${a && a.jump}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'b1588')) throw new Error('id collision: b1588');

for (const a of anchors) a.jump = 'b1588';
g.scenes.push({ id: 'b1588', branch: { flag: 's1', min: 1, then: 'b1589', else: 'b1596' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b1581/b1587 -> b1588(branch s1) -> b1589..b1595 / b1596..b1601 -> b213 (14 new nodes)');
