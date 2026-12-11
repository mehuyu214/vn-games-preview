// W2 質的改善：優奈編の選択 d158 にフラグ invite と後段の回収を与える
// 診断（2026-12-12 04:46 ラン）：前ラン候補の続き。優奈編の courage は
// 代入仕様のため d158「明日、届けに行きましょう／榊さんも誘いましょう」
// （courage:2／setなし）は d203 の選択に上書きされ、回収分岐もなかった。
// 配達前日の夕方、全員が館長室に集まる場面 d178 では榊が同席しているが、
// それが「誘ったから三人で届けられる」経験とも「明日届けると決めたから
// 榊にも向き合える」経験とも接続していなかった。
// 対応：d158 に set {courage:2, invite:0} / {invite:1} を併設し
// （courage の終盤判定 d235 は不変、既存セーブ互換も維持）、書庫の場面
// 末尾（d1092 → d178）の間に branch d1557 を挿入。invite>=1 なら
// 「榊さんも誘ってくれたから、明日は三人で届けられる。一人じゃ言え
// なかった」、else なら「明日届けようと言ってくれたから決められた。
// 榊さんにも向き合える」と、どちらの選択も d178 の全員集合の前段として
// 回収する。GOOD/NORMAL 分岐 d235 より前の共通ルートのため両方に効く。
// together 回収（d1542、栞の場面直後）とは場面を分けた。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_invite_callback_d1557.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

// [id, name, text, jump]
const THEN = [
  ['d1558', '優奈', 'あの日、', 'd1559'],
  ['d1559', '優奈', '榊さんも誘って', 'd1560'],
  ['d1560', '優奈', 'くれたから、', 'd1561'],
  ['d1561', '優奈', '明日は三人で', 'd1562'],
  ['d1562', '優奈', '届けられるの。', 'd1563'],
  ['d1563', '優奈', '一人じゃ、', 'd1564'],
  ['d1564', '優奈', '言えなかった。', 'd178'],
];
const ELSE = [
  ['d1565', '優奈', 'あの日、', 'd1566'],
  ['d1566', '優奈', '明日届けようと', 'd1567'],
  ['d1567', '優奈', '言ってくれた', 'd1568'],
  ['d1568', '優奈', 'から、わたし、', 'd1569'],
  ['d1569', '優奈', '決められたの。', 'd1570'],
  ['d1570', '優奈', '榊さんにも、', 'd1571'],
  ['d1571', '優奈', '向き合えるの。', 'd178'],
];

const choice = g.scenes.find(x => x.id === 'd158');
if (!choice || !choice.choice) throw new Error('choice not found: d158');
if (choice.choice[0].jump !== 'd159' || choice.choice[1].jump !== 'd161') {
  throw new Error(`d158 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"courage":2}' || choice.choice[1].set) {
  throw new Error(`d158 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'd1092');
if (!anchor) throw new Error('anchor not found: d1092');
if (anchor.jump !== 'd178') throw new Error(`d1092.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1557')) throw new Error('id collision: d1557');

choice.choice[0].set = { courage: 2, invite: 0 };
choice.choice[1].set = { invite: 1 };
anchor.jump = 'd1557';
g.scenes.push({ id: 'd1557', branch: { flag: 'invite', min: 1, then: 'd1558', else: 'd1565' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d158 set invite, d1092 -> d1557(branch invite) -> d1558..d1564 / d1565..d1571 -> d178 (15 new nodes)');
