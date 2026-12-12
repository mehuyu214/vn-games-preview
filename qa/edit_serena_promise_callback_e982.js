// W2 質的改善：セレナ編の選択 e226 にフラグ promise と両ルートの回収を与える
// 診断（2026-12-12 10:46 ラン）：前ラン候補の続き。セレナ編の選択肢は
// e50 honest・e115 accept・e146 serious・e173 truth・e204 confess まで
// 回収済みで、残る e226「約束する『嘘なしで向き合います』／無難に返す
// 『よろしくお願いします』」（love:6／setなし）だけが未回収だった。
// 約束した／無難に返した経験が、満了日の判定と鍵の受け渡しへ接続して
// いなかった。
// 対応：e226 に set {love:6, promise:1} / {promise:0} を併設し
// （love の終盤判定 e235 は不変、既存セーブ互換も維持）、
// GOOD ルートでは鍵の受け渡し直前（e500 -> e240）に branch e982 を
// 挿入。promise>=1 なら「昨夜、嘘なしで向き合うと約束して
// くださいました。その約束が、今日の判定を支えましたわ」、else なら
// 「昨夜は、よろしくお願いします、でしたわね。でも今日の先生の目は、
// 嘘がありません。信じられますわ」と回収する。GOOD は約束しなくても
// love>=4 で到達できるため両分岐とも到達可能。
// NORMAL ルートは promise=1 だと love:6 で必ず GOOD になるため、
// 到達時は必ず無難に返した場合に限られる。よって分岐なしの線形ノード
// e999-e1005 を悠太の自責（e530）の直後に挿入し「（昨夜、よろしく
// お願いしますと無難に返した。あの一言が、今日の保留を決めたんだ）」
// と回収する（到達不能な分岐を作らない）。
// confess 回収（e966、前夜来訪直前）・truth 回収（e951、判定直前）とは
// 場面を分けた。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_promise_callback_e982.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

// [id, name, text, jump]
const THEN = [
  ['e983', 'セレナ', '昨夜、', 'e984'],
  ['e984', 'セレナ', '嘘なしで', 'e985'],
  ['e985', 'セレナ', '向き合うと', 'e986'],
  ['e986', 'セレナ', '約束して', 'e987'],
  ['e987', 'セレナ', 'くださいました。', 'e988'],
  ['e988', 'セレナ', 'その約束が、', 'e989'],
  ['e989', 'セレナ', '今日の判定を', 'e990'],
  ['e990', 'セレナ', '支えましたわ。', 'e240'],
];
const ELSE = [
  ['e991', 'セレナ', '昨夜は、', 'e992'],
  ['e992', 'セレナ', 'よろしく', 'e993'],
  ['e993', 'セレナ', 'お願いします、', 'e994'],
  ['e994', 'セレナ', 'でしたわね。', 'e995'],
  ['e995', 'セレナ', 'でも今日の', 'e996'],
  ['e996', 'セレナ', '先生の目は、', 'e997'],
  ['e997', 'セレナ', '嘘がありません。', 'e998'],
  ['e998', 'セレナ', '信じられますわ。', 'e240'],
];
const NORMAL = [
  ['e999', '悠太', '（昨夜、', 'e1000'],
  ['e1000', '悠太', 'よろしく', 'e1001'],
  ['e1001', '悠太', 'お願いしますと', 'e1002'],
  ['e1002', '悠太', '無難に返した。', 'e1003'],
  ['e1003', '悠太', 'あの一言が、', 'e1004'],
  ['e1004', '悠太', '今日の保留を', 'e1005'],
  ['e1005', '悠太', '決めたんだ）', 'e276'],
];

const choice = g.scenes.find(x => x.id === 'e226');
if (!choice || !choice.choice) throw new Error('choice not found: e226');
if (choice.choice[0].jump !== 'e227' || choice.choice[1].jump !== 'e231') {
  throw new Error(`e226 jumps mismatch: ${JSON.stringify(choice.choice)}`);
}
if (JSON.stringify(choice.choice[0].set) !== '{"love":6}' || choice.choice[1].set) {
  throw new Error(`e226 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const anchorGood = g.scenes.find(x => x.id === 'e500');
if (!anchorGood || anchorGood.jump !== 'e240') throw new Error(`e500.jump mismatch: ${anchorGood && anchorGood.jump}`);
const anchorNormal = g.scenes.find(x => x.id === 'e530');
if (!anchorNormal || anchorNormal.jump !== 'e276') throw new Error(`e530.jump mismatch: ${anchorNormal && anchorNormal.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE, ...NORMAL]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e982')) throw new Error('id collision: e982');

choice.choice[0].set = { love: 6, promise: 1 };
choice.choice[1].set = { promise: 0 };
anchorGood.jump = 'e982';
anchorNormal.jump = 'e999';
g.scenes.push({ id: 'e982', branch: { flag: 'promise', min: 1, then: 'e983', else: 'e991' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE, ...NORMAL]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e226 set promise, e500 -> e982(branch promise) -> e983..e990 / e991..e998 -> e240, e530 -> e999..e1005 -> e276 (24 new nodes)');
