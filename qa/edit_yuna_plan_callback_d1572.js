// W2 質的改善：優奈編の選択 d203 にフラグ plan と後段の回収を与える
// 診断（2026-12-12 05:46 ラン）：前ラン候補の続き。優奈編の courage は
// 代入仕様のため d203「明日、園田さんに渡そう／まず作戦を練ろう」
// （courage:3／setなし）は courage の終盤判定 d235 には効く一方、
// 作戦側の経験（自然に渡す段取り、榊の見守り）も、即決側の経験
// （明日渡すと決めた勢い）も、配達の日の場面 d209 へ接続して
// いなかった。両選択肢の合流点は d209 で、直前の末尾は即決側
// d1446「終わらせます」と作戦側 d899「悠真さん。本当に」。
// 対応：d203 に set {courage:3, plan:0} / {plan:1} を併設し
// （courage の終盤判定 d235 は不変、既存セーブ互換も維持）、
// d1446 と d899 の jump を branch d1572 へ付け替えて配達の日
// d209 の直前に回収分岐を挿入。plan>=1 なら「作戦を練ろうと
// 言ってくれたから、落ち着いて渡せる。自然に、いつもの席で」、
// else なら「明日渡そうと言ってくれたから、今日ここに立ててる。
// もう、逃げない」と、どちらの選択も配達の日の前段として回収
// する。GOOD/NORMAL 分岐 d235 より前の共通ルートのため両方に
// 効く。handed 回収（d1525、決断直前）・invite 回収（d1557、
// 配達前日）・ledger 回収（d1512、配達後）とは場面を分けた。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_plan_callback_d1572.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

// [id, name, text, jump]
const THEN = [
  ['d1573', '優奈', '作戦を練ろうと', 'd1574'],
  ['d1574', '優奈', '言ってくれた', 'd1575'],
  ['d1575', '優奈', 'から、落ち着いて', 'd1576'],
  ['d1576', '優奈', '渡せるの。', 'd1577'],
  ['d1577', '優奈', '自然に、', 'd1578'],
  ['d1578', '優奈', 'いつもの席で。', 'd209'],
];
const ELSE = [
  ['d1579', '優奈', '明日渡そうと', 'd1580'],
  ['d1580', '優奈', '言ってくれた', 'd1581'],
  ['d1581', '優奈', 'から、今日ここに', 'd1582'],
  ['d1582', '優奈', '立ててるの。', 'd1583'],
  ['d1583', '優奈', 'もう、', 'd1584'],
  ['d1584', '優奈', '逃げない。', 'd209'],
];

const choice = g.scenes.find(x => x.id === 'd203');
if (!choice || !choice.choice) throw new Error('choice not found: d203');
if (choice.choice[0].jump !== 'd204' || choice.choice[1].jump !== 'd205') {
  throw new Error(`d203 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"courage":3}' || choice.choice[1].set) {
  throw new Error(`d203 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchors = ['d1446', 'd899'].map(id => g.scenes.find(x => x.id === id));
for (const anchor of anchors) {
  if (!anchor) throw new Error('anchor not found');
  if (anchor.jump !== 'd209') throw new Error(`${anchor.id}.jump mismatch: ${anchor.jump}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1572')) throw new Error('id collision: d1572');

choice.choice[0].set = { courage: 3, plan: 0 };
choice.choice[1].set = { plan: 1 };
for (const anchor of anchors) anchor.jump = 'd1572';
g.scenes.push({ id: 'd1572', branch: { flag: 'plan', min: 1, then: 'd1573', else: 'd1579' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d203 set plan, d1446/d899 -> d1572(branch plan) -> d1573..d1578 / d1579..d1584 -> d209 (13 new nodes)');
