// W2 質的改善：美咲編の選択肢 b67 にフラグ ask と後段の回収を与える
// 診断（2026-12-11 22:46 ラン）：未参照フラグ解消後、新たな質的課題として
// 全5作品の選択肢28件を診断したところ、set を一切持たない選択肢が3件
// あった（美咲 b67「傘のことを聞く／聞かない」・b155「店長に連絡先を
// 聞く／雨を待つ」、優奈 d122「台帳を調べる／園田に直接聞く」）。
// これらは直後の場面差分だけで終わり、後段で回収する手段がない。
// 対応：まず b67 に set {ask:1/0} を追加し、相沢来店直前
// （b380「今夜、返しましょう」→ b209 来店）の間に branch b1560 を挿入。
// ask>=1 なら「あの雨の夜、傘のこと聞いてくれたよね」「あの時、
// 話せなくてごめんね。でも、聞いてくれたから、今言える」、else なら
// 「あの雨の夜、何も聞かずにいてくれたね」「沈黙を、守ってくれた
// から。だから今、自分の言葉で言える」と、どちらの選択も彼女が今夜
// 自分の言葉で言える理由として回収して b209 へ合流する。
// GOOD/NORMAL 分岐（b213）より前の共通ルートのため両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_ask_callback_b1560.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

// [id, name, text, jump]
const THEN = [
  ['b1561', '美咲', 'あの雨の夜、', 'b1562'],
  ['b1562', '美咲', '傘のこと聞いて', 'b1563'],
  ['b1563', '美咲', 'くれたよね。', 'b1564'],
  ['b1564', '美咲', 'あの時、話せなくて', 'b1565'],
  ['b1565', '美咲', 'ごめんね。', 'b1566'],
  ['b1566', '美咲', 'でも、聞いてくれた', 'b1567'],
  ['b1567', '美咲', 'から、今言える。', 'b209'],
];
const ELSE = [
  ['b1568', '美咲', 'あの雨の夜、', 'b1569'],
  ['b1569', '美咲', '何も聞かずに', 'b1570'],
  ['b1570', '美咲', 'いてくれたね。', 'b1571'],
  ['b1571', '美咲', '沈黙を、守って', 'b1572'],
  ['b1572', '美咲', 'くれたから。', 'b1573'],
  ['b1573', '美咲', 'だから今、自分の', 'b1574'],
  ['b1574', '美咲', '言葉で言える。', 'b209'],
];

const choice = g.scenes.find(x => x.id === 'b67');
if (!choice || !choice.choice) throw new Error('choice not found: b67');
if (choice.choice.some(o => o.set)) throw new Error('b67 already has set');
if (choice.choice[0].jump !== 'b68' || choice.choice[1].jump !== 'b70') {
  throw new Error(`b67 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'b380');
if (!anchor) throw new Error('anchor not found: b380');
if (anchor.jump !== 'b209') throw new Error(`b380.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'b1560')) throw new Error('id collision: b1560');

choice.choice[0].set = { ask: 1 };
choice.choice[1].set = { ask: 0 };
anchor.jump = 'b1560';
g.scenes.push({ id: 'b1560', branch: { flag: 'ask', min: 1, then: 'b1561', else: 'b1568' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b67 set ask, b380 -> b1560(branch ask) -> b1561..b1567 / b1568..b1574 -> b209 (15 new nodes)');
