// W2 質的改善：桜編 NORMAL ルートに saw の回収分岐 a1007 を与える
// 診断（2026-12-13 05:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収：桜 saw/film、美咲 ask/seek、凛 guard/close/open、優奈 handed/
// together/ledger/invite/plan、セレナ honest/accept/serious/truth/
// confess/promise のうち、エンディング場面と接続できるものから」に対応。
// 桜編 saw（a135「声をかける（saw:1）／見なかったことにして帰る
// （saw:0）」）の回収 a886 は判定前（a886→a188）で「だから、話せる」
// と前向きに回収するのみで、エンディングでは二度と回収されない。
// NORMAL ルートでは缶は開けられず藤堂へ返され（a282）、さくらは
// 「一番平らだ」（a635）と平らな笑顔のまま本当のことを言えない。
// saw=1（雨の夜、缶を持ったさくらへ声をかけ逃げなかった型）は缶の
// ことを聞いてくれたのに本当のことは言えない今と対比でき、saw=0
// （見なかったふりで裏口を離れたが、さくらは影に気づいていた型）は
// a894 で確定した「気づいてたよ」と接続できる。対応：悠太の独白
// a635 の jump を branch a1007（saw>=1）へ付け替え、缶を返す前夜・
// 翌日の地の文 a282 の直前に saw 回収を挿入する。saw>=1 なら「あの夜、
// 声をかけてくれたよね。缶のことも、聞いてくれた。明日、缶は返す。
// でも本当のことは、まだ言えないの。」、else なら「あの夜、裏口の影、
// 気づいてたよ。見なかったふりで、待ってくれた。明日、缶は返す。
// でも本当のことは、まだ言えないの。」とさくら自身の言葉で回収して
// a282 へ合流。判定前の saw 回収 a886（「だから、話せる」）とは場面
// を分けた。判定条件・既存セーブ互換は不変（saw は a197 と独立で
// NORMAL でも 0/1 両到達）。台詞ノードは9字以内（検証付き）。全員
// 成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_normal_saw_callback_a1007.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const THEN = [
  ['a1008', 'さくら', 'あの夜、', 'a1009'],
  ['a1009', 'さくら', '声をかけて', 'a1010'],
  ['a1010', 'さくら', 'くれたよね。', 'a1011'],
  ['a1011', 'さくら', '缶のことも、', 'a1012'],
  ['a1012', 'さくら', '聞いてくれた。', 'a1013'],
  ['a1013', 'さくら', '明日、缶は返す。', 'a1014'],
  ['a1014', 'さくら', 'でも本当のことは、', 'a1015'],
  ['a1015', 'さくら', 'まだ言えないの。', 'a282'],
];
const ELSE = [
  ['a1016', 'さくら', 'あの夜、', 'a1017'],
  ['a1017', 'さくら', '裏口の影、', 'a1018'],
  ['a1018', 'さくら', '気づいてたよ。', 'a1019'],
  ['a1019', 'さくら', '見なかったふりで、', 'a1020'],
  ['a1020', 'さくら', '待ってくれた。', 'a1021'],
  ['a1021', 'さくら', '明日、缶は返す。', 'a1022'],
  ['a1022', 'さくら', 'でも本当のことは、', 'a1023'],
  ['a1023', 'さくら', 'まだ言えないの。', 'a282'],
];

const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchor = g.scenes.find(x => x.id === 'a635');
if (!anchor || anchor.jump !== 'a282' || anchor.name !== '悠太') {
  throw new Error(`a635 mismatch: ${JSON.stringify(anchor)}`);
}
const sawCb = g.scenes.find(x => x.id === 'a886');
if (!sawCb || !sawCb.branch || sawCb.branch.flag !== 'saw' || sawCb.branch.min !== 1 ||
    sawCb.branch.then !== 'a887' || sawCb.branch.else !== 'a894') {
  throw new Error(`a886 branch mismatch: ${JSON.stringify(sawCb)}`);
}
// saw の型前提を検証（a135 は両選択とも saw を明示代入、a197 と独立）
const a135 = g.scenes.find(x => x.id === 'a135');
if (!a135 || a135.choice[0].set.saw !== 1 || a135.choice[1].set.saw !== 0) {
  throw new Error(`a135 set mismatch: ${JSON.stringify(a135 && a135.choice)}`);
}
const a197 = g.scenes.find(x => x.id === 'a197');
if (!a197 || a197.choice[0].set.trust !== 3 || a197.choice[1].set.trust !== 1 ||
    a197.choice[0].set.saw !== undefined || a197.choice[1].set.saw !== undefined) {
  throw new Error(`a197 set mismatch: ${JSON.stringify(a197 && a197.choice)}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a1007')) throw new Error('id collision: a1007');

g.scenes.find(x => x.id === 'a635').jump = 'a1007';
g.scenes.push({ id: 'a1007', branch: { flag: 'saw', min: 1, then: 'a1008', else: 'a1016' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a635 -> a1007(branch saw>=1) -> a1008..a1015 / a1016..a1023 -> a282 (17 new nodes)');
