// W2 質的改善：凛編 GOOD ルートに「妊娠後の研究者軸と予定のすれ違いと和解」
// c1482-c1506 を挿入する
// 診断（2026-12-14 20:46 ラン、現行テキスト照合）：前ラン候補「凛編の妊娠後の
// 研究者軸の回収」を現行テキストで再照合した。GOOD ルートでは一年後の研究室
// 継承 c261-c262 と時計の場面 c1233-c1246、stand/open 回収 c1475-c1462 を経て
// c265「三年後、二人は結婚した。……そして今、凛のお腹には小さな命がいる。
// 新しい研究の始まりだ」へ跳び、直後に命名 c266「悠太、この子の名前を
// 考えたの」へ直行する。妊娠の経過を測る時間指標（検診）は現行テキストに
// 0 件で、誤差を嫌い秒で数える研究者である凛が、予定通りに進まない妊娠と
// 次の実験をどう両立するかへの不安・二人のすれ違いは一度も描かれない。
// そのため c268「結論は幸せ」と c265 の「いい再現性だ」「新しい研究の始まり」
// が、不安を経ない結論として軽い。
// 対応：c265 の直後・c266 の直前に、結婚から数か月後の夜の研究室の場面を
// 挿入する。明日の検診を控え、凛は次の実験の予定表を一人で詰めようとする。
// 悠太は「実験は、俺が引き継ぎます。凛さんは、休んでください」と案じるが、
// 凛には研究室から外される言葉に聞こえ「休むって、決めたの？ 私を、外すの？」
// と小さく衝突し、「予定が、立たないの。この子は、秒で数えられない。怖いの、
// 少し」と不安を初めて口にする。悠太は謝って「分担です、二人の。計画は、
// 二人で立てましょう」と c1222 の分担の言葉で支え方を変え、凛は c1226 の
// 「じゃあ、右半分」を受けて「右半分は私。左は、悠太」と受け、二人は余白を
// 残した計画表を二人で書き直して命名 c266 へ接続する。名前を考える場面と
// 「結論は幸せ」c268 が、数えられないものを二人で受け止めた後の結論として
// 読めるようになる。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_rin_good_researcher_pregnancy_c1482.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const SCENE = [
  ['c1482', '', '結婚から数か月後、夜の高峰研究室。凛は明日の検診の手帳と、次の実験の予定表を並べ、まだ席を立とうとしなかった。', 'c1483', { bg: 'lab', loc: '高峰研究室', loctime: '数か月後・夜' }],
  ['c1483', '悠太', '凛さん、まだ', 'c1484'],
  ['c1484', '凛', 'もう少しだけ', 'c1485'],
  ['c1485', '悠太', '明日の検診、', 'c1486'],
  ['c1486', '悠太', '朝からですよ', 'c1487'],
  ['c1487', '凛', '分かってるわ', 'c1488'],
  ['c1488', '凛', '次の実験の、', 'c1489'],
  ['c1489', '凛', '予定も、ね', 'c1490'],
  ['c1490', '悠太', '実験は、俺が', 'c1491'],
  ['c1491', '悠太', '引き継ぎます', 'c1492'],
  ['c1492', '悠太', '凛さんは、', 'c1493'],
  ['c1493', '悠太', '休んでください', 'c1494'],
  ['c1494', '凛', '……休むって、', 'c1495'],
  ['c1495', '凛', '決めたの？', 'c1496'],
  ['c1496', '凛', '私を、外すの？', 'c1497'],
  ['c1497', '悠太', '外しません、', 'c1498'],
  ['c1498', '悠太', 'そんなつもりじゃ', 'c1499'],
  ['c1499', '凛', '予定が、', 'c1500'],
  ['c1500', '凛', '立たないの', 'c1501'],
  ['c1501', '凛', 'この子は、', 'c1502'],
  ['c1502', '凛', '秒で数えられない', 'c1503'],
  ['c1503', '凛', '怖いの、少し', 'c1504'],
  ['c1504', '悠太', 'ごめんなさい', 'c1505'],
  ['c1505', '悠太', '分担です、二人の', 'c1506'],
  ['c1506', '悠太', '計画は、二人で', 'c1507'],
  ['c1507', '悠太', '立てましょう', 'c1508'],
  ['c1508', '凛', '……じゃあ、', 'c1509'],
  ['c1509', '凛', '右半分は私', 'c1510'],
  ['c1510', '凛', '左は、悠太', 'c1511'],
  ['c1511', '', '二人は予定表の真ん中に線を引き、余白を残したまま二人で書き直した。凛はお腹にそっと手を当て、時計をポケットへ戻した。数えられない明日も、二人で迎えるために。', 'c266'],
];

// 判定ゲート：c228（stand>=1）→ c229（join>=1）→ c230（GOOD）、else は c270（NORMAL）
for (const [id, flag, then, els] of [
  ['c228', 'stand', 'c229', 'c270'],
  ['c229', 'join', 'c230', 'c270'],
]) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== flag || n.branch.min !== 1 ||
      n.branch.then !== then || n.branch.else !== els) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
// 挿入点 c265（三年後の結婚と妊娠、現行はジャンプなしで次ノード c266 へ）と合流点 c266（命名）
const idx = {};
g.scenes.forEach((n, i) => { idx[n.id] = i; });
const a1 = g.scenes.find(x => x.id === 'c265');
if (!a1 || a1.jump || a1.branch || a1.choice || a1.end ||
    !(a1.text || '').includes('凛のお腹には小さな命がいる。新しい研究の始まりだ') ||
    g.scenes[idx.c265 + 1].id !== 'c266') {
  throw new Error(`c265 mismatch: ${JSON.stringify(a1)}`);
}
const m1 = g.scenes.find(x => x.id === 'c266');
if (!m1 || m1.name !== '凛' || m1.text !== '悠太、この子の名前' || m1.jump !== 'c766') {
  throw new Error(`c266 mismatch: ${JSON.stringify(m1)}`);
}
// 前提：分担の言葉 c1222、右半分 c1226、誤差は認めない c1227、結論は幸せ c268
for (const [id, name, text] of [
  ['c1222', '悠太', '分担です、二人の。'],
  ['c1226', '凛', 'じゃあ、右半分。'],
  ['c1227', '凛', '誤差は認めないわ。'],
  ['c268', '凛', 'ふふ。結論は幸せ。'],
]) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || n.name !== name || n.text !== text) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに「検診」「計画」は 0 件（妊娠経過と実験計画の未対応確認）
for (const w of ['検診', '計画']) {
  if (g.scenes.some(n => (n.text || '').includes(w))) throw new Error(`unexpected existing text: ${w}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c265 への全到達状態が
// GOOD（c230 通過済み・c270 未通過）のみであること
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
const q = [[g.scenes[0].id, {}, false, false]];
let anchorHits = 0;
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c265') {
    anchorHits++;
    if (!isGood || isNormal) throw new Error(`c265 reached off GOOD route: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!anchorHits) throw new Error('anchor reachability: c265=0');
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c265').jump = 'c1482';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c265 -> c1482..c1511 -> c266 (${SCENE.length} new nodes, anchor hits ${anchorHits})`);
