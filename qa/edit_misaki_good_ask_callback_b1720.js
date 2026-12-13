// W2 質的改善：美咲編 GOOD ルートに ask のエンディング回収分岐 b1720 を与える
// 診断（2026-12-14 07:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：美咲 ask/seek、セレナ honest/accept/serious/truth/confess/
// promise のうち、エンディング場面と接続できるものから」に対応。
// 本ランは美咲 ask を実装する（s1/s2/s3 は GOOD 回収 b1656 済み、
// seek は次回候補）。
// 美咲編 ask（b67「美咲に、傘のことを聞いてみる（ask:1）／何も聞かず、
// 夜勤を続ける（ask:0）」。雨の夜、傘のことを聞くか沈黙を守るかの
// 選択。ask=1 では美咲は「今は、まだ話せない」と答え、悠太は
// 「話せる時で、いいですよ」と待つ。ask=0 では悠太は心の中で
// 「先輩の沈黙を、守る夜だ」と決める）の回収は判定前 b1560
// （「聞いてくれたから、今言える／自分の言葉で言える」と相沢来訪の
// 前置き）と NORMAL b1684（「今日も、言えなかった。傘は、まだここに
// ある」）のみで、GOOD エンディングでは二度と回収されなかった。
// GOOD ルートの告白の場面、閉店の日の美咲の部屋では地の文が
// 「話し終える頃、二人の間の沈黙は、もう重くなかった」（b261）と
// 述べ、美咲は「悠太くんじゃなきゃ、だめなの」「何度も言わせないで」
// （b268-b824）と自分の言葉で選び切る。ask=1（聞いてくれ、話せる時
// まで待ってくれた型）は「今日は言えたよ。ありがとう」、ask=0
// （沈黙を守ってくれた型）は「今日は自分の言葉で言えたよ」として、
// どちらも NORMAL 回収の「言えなかった」を反転する形で、直後の
// 「ねえ。今夜は、帰さないよ」（b270）へ直接接続できる。締めの
// 「沈黙、もう重くないよ」は b261 の地の文と呼応する。
// 対応：悠太の内心「嬉しい）」b1404 の直後・美咲の「ねえ。今夜は」
// b270 の直前に ask 回収を挿入する。ask>=1 なら「あの雨の夜、傘の
// こと聞いてくれたね。あの時は話せなかったけど、今日は言えたよ。
// ありがとう。沈黙、もう重くないよ。」、else なら「あの雨の夜、何も
// 聞かずにいてくれたね。沈黙を守ってくれたから、今日は自分の言葉で
// 言えたよ。沈黙、もう重くないよ。」と美咲自身の言葉で回収して
// b270 へ合流する。判定前の ask 回収 b1560（決断の前置き）・NORMAL
// の ask 回収 b1684（「言えなかった」の場面）とは場面・時制を分けた
// （こちらは GOOD の告白直後、言えた直後の場面、言えた／重くない
// という前向きな回収）。
// 両分岐とも GOOD ルートで到達可能（ask の設定箇所は b67 のみ、
// 判定は s1/s2/s3 のうち2つ以上で GOOD（b213-b217）であり ask と
// 独立。end ノードで止めるフラグ付き状態探索で b1404 への ask=0/1
// 両到達と全到達状態が b218（GOOD）通過済みであることを検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_good_ask_callback_b1720.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const THEN = [
  ['b1721', '美咲', 'あの雨の夜、', 'b1722'],
  ['b1722', '美咲', '傘のこと', 'b1723'],
  ['b1723', '美咲', '聞いてくれたね。', 'b1724'],
  ['b1724', '美咲', 'あの時は', 'b1725'],
  ['b1725', '美咲', '話せなかったけど、', 'b1726'],
  ['b1726', '美咲', '今日は言えたよ。', 'b1727'],
  ['b1727', '美咲', 'ありがとう。', 'b1728'],
  ['b1728', '美咲', '沈黙、もう', 'b1729'],
  ['b1729', '美咲', '重くないよ。', 'b270'],
];
const ELSE = [
  ['b1730', '美咲', 'あの雨の夜、', 'b1731'],
  ['b1731', '美咲', '何も聞かずに', 'b1732'],
  ['b1732', '美咲', 'いてくれたね。', 'b1733'],
  ['b1733', '美咲', '沈黙を守って', 'b1734'],
  ['b1734', '美咲', 'くれたから、', 'b1735'],
  ['b1735', '美咲', '今日は自分の', 'b1736'],
  ['b1736', '美咲', '言葉で言えたよ。', 'b1737'],
  ['b1737', '美咲', '沈黙、もう', 'b1738'],
  ['b1738', '美咲', '重くないよ。', 'b270'],
];

// 判定ゲート b213-b217（s1/s2/s3 のうち2つ以上で GOOD b218、他は NORMAL b245）
const gateExpect = {
  b213: { flag: 's1', min: 1, then: 'b214', else: 'b216' },
  b214: { flag: 's2', min: 1, then: 'b218', else: 'b215' },
  b215: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
  b216: { flag: 's2', min: 1, then: 'b217', else: 'b245' },
  b217: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
};
for (const [id, exp] of Object.entries(gateExpect)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== exp.flag || n.branch.min !== exp.min ||
      n.branch.then !== exp.then || n.branch.else !== exp.else) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
// 挿入点 b1404（悠太「嬉しい）」、jump で b270 へ）
const anchor = g.scenes.find(x => x.id === 'b1404');
if (!anchor || anchor.jump !== 'b270' || anchor.name !== '悠太' ||
    anchor.text !== '嬉しい）') {
  throw new Error(`b1404 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 b470（悠太「……重くて、」→ b1404）
const pred = g.scenes.find(x => x.id === 'b470');
if (!pred || pred.jump !== 'b1404' || pred.name !== '悠太' || pred.text !== '……重くて、') {
  throw new Error(`b470 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 b270（美咲「ねえ。今夜は」→ b1069）
const merge = g.scenes.find(x => x.id === 'b270');
if (!merge || merge.jump !== 'b1069' || merge.name !== '美咲' || merge.text !== 'ねえ。今夜は') {
  throw new Error(`b270 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の ask 回収 b1560 と NORMAL の ask 回収 b1684（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'b1560');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'ask' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'b1561' || preCb.branch.else !== 'b1568') {
  throw new Error(`b1560 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'b1684');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'ask' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'b1685' || normalCb.branch.else !== 'b1694') {
  throw new Error(`b1684 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// ask の型前提を検証（b67 は両選択とも ask を明示代入、設定箇所は b67 のみ）
const b67 = g.scenes.find(x => x.id === 'b67');
if (!b67 || b67.choice[0].set.ask !== 1 || b67.choice[1].set.ask !== 0) {
  throw new Error(`b67 set mismatch: ${JSON.stringify(b67 && b67.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'ask' in c.set && n.id !== 'b67') throw new Error(`unexpected ask setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1404 に ask=0/1 の
// 両状態で到達でき、全到達状態が GOOD（b218 通過済み）であること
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
const askAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f, good] = q.shift();
  const isGood = good || id === 'b218';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b1404') {
    anchorStates++;
    askAtAnchor.add(f.ask || 0);
    if (!isGood) {
      throw new Error(`b1404 reached off GOOD route: ${JSON.stringify(f)}`);
    }
    const sCount = (f.s1 || 0) + (f.s2 || 0) + (f.s3 || 0);
    if (sCount < 2) {
      throw new Error(`b1404 reached without GOOD s-count: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood]);
}
if (!anchorStates || !askAtAnchor.has(0) || !askAtAnchor.has(1)) {
  throw new Error(`ask reachability at b1404: states=${anchorStates} values=${[...askAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'b1720')) throw new Error('id collision: b1720');

g.scenes.find(x => x.id === 'b1404').jump = 'b1720';
g.scenes.push({ id: 'b1720', branch: { flag: 'ask', min: 1, then: 'b1721', else: 'b1730' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b1404 -> b1720(branch ask>=1) -> b1721..b1729 / b1730..b1738 -> b270 (19 new nodes)');
