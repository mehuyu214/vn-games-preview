// W2 質的改善：美咲編の選択肢 b155 にフラグ seek と後段の回収を与える
// 診断（2026-12-11 22:46 ラン）：set を一切持たない選択肢が3件あった
// （美咲 b67・b155、優奈 d122）。b67 は前ランで対応済み。
// b155「店長に、相沢の連絡先を聞く／店長を信じて、雨を待つ」は
// 直後の場面差分だけで終わり、相沢来店後に回収されない。
// 対応：b155 に set {seek:1/0} を追加し、傘の返却直後
// （b1321 相沢「ありがとう」→ b213 GOOD/NORMAL 分岐）の間に
// branch b1575 を挿入。seek>=1 なら連絡先を聞こうとしても知らず、
// 待つしかなかったから今会えたと、else なら雨を待つと決め店長と
// 五年を信じた答えが今ここにいると、どちらの選択も来店の意味として
// 回収して b213 へ合流する。分岐前の共通ルートのため両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_seek_callback_b1575.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

// [id, name, text, jump]
const THEN = [
  ['b1576', '美咲', 'あの時、連絡先を', 'b1577'],
  ['b1577', '美咲', '聞こうとしたけど', 'b1578'],
  ['b1578', '美咲', '店長も知らなくて', 'b1579'],
  ['b1579', '美咲', '待つしかなかった', 'b1580'],
  ['b1580', '美咲', 'から、今ここで', 'b1581'],
  ['b1581', '美咲', '会えたんだね。', 'b213'],
];
const ELSE = [
  ['b1582', '美咲', 'あの時、雨を', 'b1583'],
  ['b1583', '美咲', '待つって決めた。', 'b1584'],
  ['b1584', '美咲', '店長を信じて、', 'b1585'],
  ['b1585', '美咲', '五年を信じて。', 'b1586'],
  ['b1586', '美咲', 'その答えが、', 'b1587'],
  ['b1587', '美咲', '今、ここにいる。', 'b213'],
];

const choice = g.scenes.find(x => x.id === 'b155');
if (!choice || !choice.choice) throw new Error('choice not found: b155');
if (choice.choice.some(o => o.set)) throw new Error('b155 already has set');
if (choice.choice[0].jump !== 'b156' || choice.choice[1].jump !== 'b158') {
  throw new Error(`b155 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'b1321');
if (!anchor) throw new Error('anchor not found: b1321');
if (anchor.jump !== 'b213') throw new Error(`b1321.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'b1575')) throw new Error('id collision: b1575');

choice.choice[0].set = { seek: 1 };
choice.choice[1].set = { seek: 0 };
anchor.jump = 'b1575';
g.scenes.push({ id: 'b1575', branch: { flag: 'seek', min: 1, then: 'b1576', else: 'b1582' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b155 set seek, b1321 -> b1575(branch seek) -> b1576..b1581 / b1582..b1587 -> b213 (13 new nodes)');
