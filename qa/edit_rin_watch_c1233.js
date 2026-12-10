// W2 質的改善：凛編 GOOD ルートへ冒頭モチーフ「秒針つきの時計／
// 最終電車まであと47分」の回収場面を挿入
// 診断（本ラン着手前）：凛編冒頭 c01「白衣のポケットに秒針つきの
// 時計を入れ」、c02「最終電車まであと47分、と秒で言える女だ」。
// 「秒針」は c01/c231 の2件、「47分」は c02 の1件のみ。GOOD 結末
// c262「研究室の時計は、今日も正確に」→ c263「最終電車まであと
// ……ううん、もう数えなくていいか」と決め台詞の回収はあるが、
// 冒頭の具体的な提示（ポケットの秒針つき時計・47分）への言及が
// なかった。
// 対応：GOOD ルート c262 と c263 の間に新規14ノード c1233〜c1246
// を挿入。白衣のポケットの時計を見て悠太が「あと47分」を思い出し、
// 数えるための時計が思い出すための時計になった、と結んでから
// c263 の決め台詞へつなぐ。c262 へは GOOD ルートからのみ到達する
// ため NORMAL に影響なし。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_watch_c1233.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

// [id, name, text, jump]
const NODES = [
  ['c1233', '', '凛の白衣のポケットから、あの秒針つきの時計が少しだけ顔を出していた。正確さの象徴だった時計は、今も彼女と一緒に時を刻んでいる。', 'c1234'],
  ['c1234', '悠太', 'その時計、', 'c1235'],
  ['c1235', '悠太', 'まだ持ってるん', 'c1236'],
  ['c1236', '悠太', 'ですね。', 'c1237'],
  ['c1237', '凛', '当然よ。', 'c1238'],
  ['c1238', '凛', '私の相棒だもの', 'c1239'],
  ['c1239', '悠太', '最終電車まで', 'c1240'],
  ['c1240', '悠太', 'あと47分、', 'c1241'],
  ['c1241', '悠太', 'でしたね', 'c1242'],
  ['c1242', '凛', 'よく覚えてるわ', 'c1243'],
  ['c1243', '凛', 'あの夜のことも', 'c1244'],
  ['c1244', '悠太', '忘れませんよ', 'c1245'],
  ['c1245', '凛', 'ふふ、なら', 'c1246'],
  ['c1246', '', '凛は時計をポケットへ戻した。数えるための時計は、いつの間にか思い出すための時計になっていた。', 'c263'],
];

const c262 = g.scenes.find(n => n.id === 'c262');
if (!c262) throw new Error('anchor not found');
if (c262.jump) throw new Error(`c262.jump mismatch: ${c262.jump}`);
if (!g.scenes.some(n => n.id === 'c263')) throw new Error('c263 not found');
for (const [id, name, text] of NODES) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

c262.jump = 'c1233';
for (const [id, name, text, jump] of NODES) {
  const node = { id, name, text };
  if (id === 'c1237') { node.face = 'smile'; node.char = true; }
  node.jump = jump;
  g.scenes.push(node);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c262 -> c1233..c1246 -> c263 (14 new nodes)');
