// W2 質的改善：優奈編 GOOD ルートに invite の回収分岐 d1720 を与える
// 診断（2026-12-14 03:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：桜 doubt/press/saw/todo、美咲 ask/seek、優奈 invite、セレナ
// honest/accept/serious/truth/confess/promise のうち、エンディング
// 場面と接続できるものから」に対応。本ランは優奈 invite を実装する。
// 優奈編 invite（d158「明日、届けに行きましょうと言う（courage:2,
// invite:0）／榊さんも誘いましょうと言う（invite:1）」）の回収は
// 判定前 d1557（「三人で届けられるの。一人じゃ、言えなかった。／
// 決められたの。榊さんにも、向き合えるの。」と配達前夜に回収）と
// NORMAL d1660（「私の言葉は、三人でも、届かないの。／私の言葉は、
// 明日を決められないの。」）のみで、GOOD エンディングでは二度と
// 回収されなかった。GOOD ルートの告白の夜、自宅で悠太は「届けたの
// は優奈さんです。俺は隣で、見ていただけ」（d252-d1294）と告げる。
// invite=1（榊さんを誘い三人で届けられた型）は「祖母の言葉は三人で
// 届けられた。私の言葉は、今夜は二人でいい」、invite=0（明日届け
// ようと言われ自分で決められた型）は「あの日は明日を決められた。
// 今夜は今日を決めた」として、どちらも NORMAL 回収の「届かない／
// 決められない」を反転する形でこの二人きりの場面へ直接接続できる。
// 対応：悠太の「見ていただけ」d1294 の直後・優奈の「ねえ、悠太
// さん。」d253 の直前に invite 回収を挿入する。invite>=1 なら
// 「あの日、榊さんも誘ってくれた。三人で、届けられたの。今夜は、
// 二人でいいの。」、else なら「あの日、明日届けようと言ってくれた。
// 決められたの。今夜は、今日を決めたの。」と優奈自身の言葉で回収
// して d253 へ合流する。判定前の invite 回収 d1557（配達前夜、館長
// 室集合の直前）・NORMAL の invite 回収 d1660（「一人では届けられ
// ませんでした」の直後）とは場面・時制を分けた（こちらは GOOD の
// 告白の夜、二人でいい／今日を決めたという前向きな回収）。両分岐
// とも GOOD ルートで到達可能（invite の設定箇所は d158 のみ、
// courage は d203 の代入で 3 に到達し invite と独立。フラグ付き
// 状態探索で d1294 への invite=0/1 両到達と courage>=3 を検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_yuna_good_invite_callback_d1720.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1721', '優奈', 'あの日、榊さんも', 'd1722'],
  ['d1722', '優奈', '誘ってくれた。', 'd1723'],
  ['d1723', '優奈', '三人で、届けられた', 'd1724'],
  ['d1724', '優奈', 'の。今夜は、', 'd1725'],
  ['d1725', '優奈', '二人でいいの。', 'd253'],
];
const ELSE = [
  ['d1726', '優奈', 'あの日、明日', 'd1727'],
  ['d1727', '優奈', '届けようと', 'd1728'],
  ['d1728', '優奈', '言ってくれた。', 'd1729'],
  ['d1729', '優奈', '決められたの。', 'd1730'],
  ['d1730', '優奈', '今夜は、今日を', 'd1731'],
  ['d1731', '優奈', '決めたの。', 'd253'],
];

// 判定ゲート d235（courage>=3 で GOOD d236、他は NORMAL d271）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 d1294（悠太「見ていただけ」、jump で d253 へ）
const anchor = g.scenes.find(x => x.id === 'd1294');
if (!anchor || anchor.jump !== 'd253' || anchor.name !== '悠太' ||
    anchor.text !== '見ていただけ') {
  throw new Error(`d1294 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 d511（悠太「俺は隣で、」→ d1294）
const pred = g.scenes.find(x => x.id === 'd511');
if (!pred || pred.jump !== 'd1294' || pred.name !== '悠太' || pred.text !== '俺は隣で、') {
  throw new Error(`d511 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 d253（優奈「ねえ、悠太さん。」→ d639）
const merge = g.scenes.find(x => x.id === 'd253');
if (!merge || merge.jump !== 'd639' || merge.name !== '優奈' || merge.text !== 'ねえ、悠太さん。') {
  throw new Error(`d253 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の invite 回収 d1557 と NORMAL の invite 回収 d1660（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'd1557');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'invite' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'd1558' || preCb.branch.else !== 'd1565') {
  throw new Error(`d1557 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'd1660');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'invite' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'd1661' || normalCb.branch.else !== 'd1670') {
  throw new Error(`d1660 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// invite の型前提を検証（d158 は両選択とも invite を明示代入、設定箇所は d158 のみ）
const d158 = g.scenes.find(x => x.id === 'd158');
if (!d158 || d158.choice[0].set.invite !== 0 || d158.choice[0].set.courage !== 2 ||
    d158.choice[1].set.invite !== 1 || 'courage' in d158.choice[1].set) {
  throw new Error(`d158 set mismatch: ${JSON.stringify(d158 && d158.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'invite' in c.set && n.id !== 'd158') throw new Error(`unexpected invite setter: ${n.id}`);
  }
}
// フラグ付き状態探索：挿入点 d1294 に invite=0/1 の両状態で到達でき、
// 全到達状態が GOOD（courage>=3）であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}]];
const inviteAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd1294') {
    anchorStates++;
    inviteAtAnchor.add(f.invite || 0);
    if ((f.courage || 0) < 3) {
      throw new Error(`d1294 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !inviteAtAnchor.has(0) || !inviteAtAnchor.has(1)) {
  throw new Error(`invite reachability at d1294: states=${anchorStates} values=${[...inviteAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1720')) throw new Error('id collision: d1720');

g.scenes.find(x => x.id === 'd1294').jump = 'd1720';
g.scenes.push({ id: 'd1720', branch: { flag: 'invite', min: 1, then: 'd1721', else: 'd1726' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d1294 -> d1720(branch invite>=1) -> d1721..d1725 / d1726..d1731 -> d253 (12 new nodes)');
