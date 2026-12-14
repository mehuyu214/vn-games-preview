// W2 質的改善：セレナ編 GOOD ルートに honest のエンディング回収分岐 e1088 を与える
// 診断（2026-12-14 09:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：セレナ honest/accept/serious/truth/confess のうち、エンディング
// 場面と接続できるものから」に対応。本ランは honest を実装する
// （promise は GOOD 回収 e982 済み。セレナの各フラグは love を段階代入
// するため、GOOD ルート（love>=4）での両値到達を状態探索で確認する）。
// セレナ編 honest（e50「正直に聞く『なぜ隠すんですか』（love:1,
// honest:1）／何も見なかったことにする（honest:0）」。honest=1 では
// セレナは「まっすぐな方ですわ」「良い先生ですわね、本当に」と答え、
// honest=0 では「あら、優しい嘘ですわね。ありがとう、先生」「嘘と配慮は
// 紙一重ですわ」と答える）の回収は判定前 e905（「あの正直さが、
// わたくしの嘘をほどいたの／あの優しい嘘が、わたくしを守ってくれたの」
// と約束の前置き）と NORMAL e1035（「嘘はほどけたのに。最後の言葉は、
// 正直に言えなかったの／守られたのに。最後まで、本当の言葉は
// 言えなかったの」）のみで、GOOD エンディングでは二度と回収され
// なかった。GOOD ルートでは恩師の手紙が「鍵は、嘘のない者の手に」
// 「嘘のない者であれ、という、たった一つの課題」（e246）と明かし、
// セレナは「運命ですわね。認めますわ」（e250-e450）と告げ、悠太の
// 「好きです、愛してます」（e251-e695）へ「わたしもですわ。審査抜きで、
// 心から。」（e252-e795）と応える。honest=1（正直に聞いてくれた型）は
// 「あの正直さが今日のわたくしを作った」、honest=0（優しい嘘で守って
// くれた型）は「守られた。でも今は嘘のない言葉で言える」として、
// どちらも NORMAL 回収の「言えなかった」を反転する形で、手紙の
// 「嘘のない者」と直後のベルタ「判定、館に春が来ました」（e253）へ
// 直接接続できる。
// 対応：セレナの「、心から。」e795 の直後・ベルタの「判定、館に春」
// e253 の直前に honest 回収を挿入する。honest>=1 なら「最初の日、
// なぜ隠すのかと聞いてくれた。あの正直さが、今日のわたくしを
// 作りましたわ。嘘のない言葉で、言えますわ。」、else なら「最初の日、
// 何も見なかったことにしてくれた。あの優しい嘘に、守られましたわ。
// でも今は、嘘のない言葉で言えますわ。」とセレナ自身の言葉で回収して
// e253 へ合流する。判定前の honest 回収 e905（約束の前置き）・NORMAL の
// honest 回収 e1035（「言えなかった」の場面）とは場面・時制を分けた
// （こちらは GOOD の手紙と告白の場面、嘘のない言葉で言えるという
// 前向きな回収）。
// 両分岐とも GOOD ルートで到達可能（honest の設定箇所は e50 のみ。
// love は e50/e115/e146/e173/e204/e226 の段階代入で、honest=0 でも
// 後段の e173/e204/e226 で love>=4 に到達できる。end ノードで止める
// フラグ付き状態探索で e795 への honest=0/1 両到達と全到達状態が
// GOOD（e236 通過済み・love>=4）であることを検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_serena_good_honest_callback_e1088.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1089', 'セレナ', '最初の日、', 'e1090'],
  ['e1090', 'セレナ', 'なぜ隠すのかと', 'e1091'],
  ['e1091', 'セレナ', '聞いてくれた。', 'e1092'],
  ['e1092', 'セレナ', 'あの正直さが、', 'e1093'],
  ['e1093', 'セレナ', '今日のわたくしを', 'e1094'],
  ['e1094', 'セレナ', '作りましたわ。', 'e1095'],
  ['e1095', 'セレナ', '嘘のない言葉で、', 'e1096'],
  ['e1096', 'セレナ', '言えますわ。', 'e253'],
];
const ELSE = [
  ['e1097', 'セレナ', '最初の日、何も', 'e1098'],
  ['e1098', 'セレナ', '見なかったことに', 'e1099'],
  ['e1099', 'セレナ', 'してくれた。', 'e1100'],
  ['e1100', 'セレナ', 'あの優しい嘘に、', 'e1101'],
  ['e1101', 'セレナ', '守られましたわ。', 'e1102'],
  ['e1102', 'セレナ', 'でも今は、', 'e1103'],
  ['e1103', 'セレナ', '嘘のない言葉で', 'e1104'],
  ['e1104', 'セレナ', '言えますわ。', 'e253'],
];

// 判定ゲート e235（love>=4 で GOOD e236、他は NORMAL e270）
const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 e795（セレナ「、心から。」、jump で e253 へ）
const anchor = g.scenes.find(x => x.id === 'e795');
if (!anchor || anchor.jump !== 'e253' || anchor.name !== 'セレナ' ||
    anchor.text !== '、心から。') {
  throw new Error(`e795 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 e501（セレナ「審査抜きで」→ e795）
const pred = g.scenes.find(x => x.id === 'e501');
if (!pred || pred.jump !== 'e795' || pred.name !== 'セレナ' || pred.text !== '審査抜きで') {
  throw new Error(`e501 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 e253（ベルタ「判定、館に春」→ e646）
const merge = g.scenes.find(x => x.id === 'e253');
if (!merge || merge.jump !== 'e646' || merge.name !== 'ベルタ' || merge.text !== '判定、館に春') {
  throw new Error(`e253 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の honest 回収 e905 と NORMAL の honest 回収 e1035（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'e905');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'honest' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'e906' || preCb.branch.else !== 'e912') {
  throw new Error(`e905 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'e1035');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'honest' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'e1036' || normalCb.branch.else !== 'e1044') {
  throw new Error(`e1035 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// honest の型前提を検証（e50 は両選択とも honest を明示代入、設定箇所は e50 のみ）
const e50 = g.scenes.find(x => x.id === 'e50');
if (!e50 || e50.choice[0].set.honest !== 1 || e50.choice[1].set.honest !== 0) {
  throw new Error(`e50 set mismatch: ${JSON.stringify(e50 && e50.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'honest' in c.set && n.id !== 'e50') throw new Error(`unexpected honest setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 e795 に honest=0/1 の
// 両状態で到達でき、全到達状態が GOOD（e236 通過済み・love>=4）であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}, false]];
const honestAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f, good] = q.shift();
  const isGood = good || id === 'e236';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'e795') {
    anchorStates++;
    honestAtAnchor.add(f.honest || 0);
    if (!isGood) {
      throw new Error(`e795 reached off GOOD route: ${JSON.stringify(f)}`);
    }
    if ((f.love || 0) < 4) {
      throw new Error(`e795 reached without GOOD love: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood]);
}
if (!anchorStates || !honestAtAnchor.has(0) || !honestAtAnchor.has(1)) {
  throw new Error(`honest reachability at e795: states=${anchorStates} values=${[...honestAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e1088')) throw new Error('id collision: e1088');

g.scenes.find(x => x.id === 'e795').jump = 'e1088';
g.scenes.push({ id: 'e1088', branch: { flag: 'honest', min: 1, then: 'e1089', else: 'e1097' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e795 -> e1088(branch honest>=1) -> e1089..e1096 / e1097..e1104 -> e253 (17 new nodes)');
