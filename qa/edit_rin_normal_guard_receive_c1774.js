// W2 質的改善：凛編 NORMAL guard回収直前（c1047→guard回収 c1354 の直前）に、
// 守った／支えたことを言葉を引き出す請求にしたい気持ちと「最後まで」の
// 諦めで閉じる逃げへのすれ違いと、守る／支えるの選び直し c1774-c1802 を挿入する
// 診断（2026-12-17 02:46 ラン、現行テキスト照合）：前ラン候補
// 「凛編 NORMAL c1354（guard）、優奈編 NORMAL d1615／d1628、桜編 GOOD
// a1024／a1054」に対応し、凛編 NORMAL の guard 回収 c1354 を照合した。
// 判定ゲート c228-c229（stand 1以上かつ join 1以上でない）で NORMAL に入り、
// 判定直後の選び直し c1686-c1715 と stand/join 回収 c1334 を経て、凛が
// 「悠太、報告がある」（c272）と他大学への移籍を告げ、record 回収 c1396 の後、
// 凛の「でも私たち、全部は話せなかったわ、結局」（c384-c1199）に悠太が
// 「……そうですね。言えないことが、多すぎました、俺たちには、最後まで」
// （c279-c1047）と返した直後に guard 回収 c1354 へ直行していた。回収は型により
// 「あの日、廊下で真壁先生を追ってくれた。守る側に、回ってくれた。守られたのに、
// 全部は話せなかった」（c1355-c1362、guard=1）／「あの日、研究室に残ってくれた。
// 作業を、支えてくれた。支えられたのに、全部は話せなかった」（c1363-c1369、
// guard=0）であり、合流直後に小野寺の見送り c280 が続く。だが現在場面で悠太は
// 「多すぎました」と諦めで相づちを打つだけで、守ることも支えることも彼女の言葉を
// 引き出す請求にせず「最後まで」の諦めで閉じもせず彼女が自分の言葉で「全部は
// 話せなかった」と言えるよう言えなかったことも含めて受け取るための手だったと
// 選び直した場面を経ていないため、「守られたのに」「支えられたのに」という
// 彼女自身の言葉の帰属が薄かった。判定直後の選び直し（c1686-c1715、引き止めたい
// 気持ちと受け止めるふりの軸）や駅ホームの選び直し（c1512-c1530、誤差ゼロで
// きれいに終わらせたい気持ちの軸）とは別に、ここでは守る／支える側が沈黙を
// 借りにしない姿勢そのものを軸にした。
// 対応：c1047 の直後・guard 回収 c1354 の直前に同じ並木道の続きとして挿入した。
// 悠太は「守ったのに、と言いたいです。でも、それは話してほしい請求かもしれません」
// と請求にしたい気持ちを口にするが、凛は「私の沈黙を、借りにしないで」と小さく
// 衝突する。悠太は「最後まで、と言えば楽です。諦めで済みます」と逃げの正体を認め、
// 凛は「守られたのも、支えられたのも私なの。でも話せなかったことも私なの。
// 借りにされたら言えなくなるの」と本音を口にする。悠太は「守るなら、請求にせず
// 守ります。支えるなら、返事を求めず受け取ります」と向き合い方を選び直し、凛は
// 「守るか、支えるか。どちらも、あの日ね」と受けて、地の文「廊下で守ることも、
// 研究室で支えることも、彼女の言葉を引き出す請求にせず、「最後まで」の諦めで
// 閉じもせず、彼女が自分の言葉で「全部は話せなかった」と言えるよう、言えなかった
// ことも含めて受け取るための手だった。凛は街灯の下で、まっすぐ俺を見た」で
// guard 回収 c1354 へ接続した。言葉はまだ全部話せていないため NORMAL の成立は
// 変わらず、二つの回収型が請求にしたい気持ちと諦めで閉じる逃げを引っ込めた後の
// 彼女自身の言葉として読めるようになった。edit スクリプトのフラグ付き状態探索で
// 挿入点 c1047 への全到達状態が NORMAL 判定通過後（c270 通過・c230 未通過）のみ
// であり、guard が 0／1 の両型とも到達可能であることを検証済み。判定条件・既存
// セーブ互換は不変、台詞は9字以内、ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1774', '', '「最後まで」と言えば、言えなかったことは二人の結論になる。だが守ることも支えることも、彼女の言葉を引き出す請求にはならない。諦めの言葉で閉じれば、彼女が自分の言葉で言えなかったと言う場は消えてしまう。', 'c1775'],
  ['c1775', '悠太', '守ったのに、と', 'c1776'],
  ['c1776', '悠太', '言いたいです', 'c1777'],
  ['c1777', '悠太', 'でも、それは', 'c1778'],
  ['c1778', '悠太', '話してほしい', 'c1779'],
  ['c1779', '悠太', '請求かも', 'c1780'],
  ['c1780', '悠太', 'しれません', 'c1781'],
  ['c1781', '凛', '私の沈黙を、', 'c1782', { face: 'serious', char: true }],
  ['c1782', '凛', '借りにしないで', 'c1783', { face: 'serious', char: true }],
  ['c1783', '悠太', '最後まで、と', 'c1784'],
  ['c1784', '悠太', '言えば楽です', 'c1785'],
  ['c1785', '悠太', '諦めで済みます', 'c1786'],
  ['c1786', '凛', '守られたのも、', 'c1787', { face: 'sad', char: true }],
  ['c1787', '凛', '支えられたのも', 'c1788', { face: 'sad', char: true }],
  ['c1788', '凛', '私なの。でも', 'c1789', { face: 'sad', char: true }],
  ['c1789', '凛', '話せなかった', 'c1790', { face: 'sad', char: true }],
  ['c1790', '凛', 'ことも私なの', 'c1791', { face: 'sad', char: true }],
  ['c1791', '凛', '借りにされたら', 'c1792', { face: 'sad', char: true }],
  ['c1792', '凛', '言えなくなるの', 'c1793', { face: 'sad', char: true }],
  ['c1793', '悠太', '守るなら、請求に', 'c1794'],
  ['c1794', '悠太', 'せず守ります', 'c1795'],
  ['c1795', '悠太', '支えるなら、', 'c1796'],
  ['c1796', '悠太', '返事を求めず', 'c1797'],
  ['c1797', '悠太', '受け取ります', 'c1798'],
  ['c1798', '凛', '守るか、支えるか', 'c1799', { face: 'shy', char: true }],
  ['c1799', '凛', 'どちらも、', 'c1800', { face: 'shy', char: true }],
  ['c1800', '凛', 'あの日ね', 'c1801', { face: 'shy', char: true }],
  ['c1801', '悠太', 'はい。請求にせず', 'c1802'],
  ['c1802', '', '廊下で守ることも、研究室で支えることも、彼女の言葉を引き出す請求にせず、「最後まで」の諦めで閉じもせず、彼女が自分の言葉で「全部は話せなかった」と言えるよう、言えなかったことも含めて受け取るための手だった。凛は街灯の下で、まっすぐ俺を見た。', 'c1354'],
];

// 判定ゲート：stand 1以上→c229、join 1以上→GOOD c230、他は NORMAL c270
const gateChecks = [
  ['c228', { flag: 'stand', min: 1, then: 'c229', else: 'c270' }],
  ['c229', { flag: 'join', min: 1, then: 'c230', else: 'c270' }],
];
for (const [id, br] of gateChecks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(br)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
// guard 回収ゲート：c1354 guard 1以上で c1355、他は c1363、二型とも c280 へ合流
const sg = g.scenes.find(x => x.id === 'c1354');
if (!sg || JSON.stringify(sg.branch) !== JSON.stringify({ flag: 'guard', min: 1, then: 'c1355', else: 'c1363' })) {
  throw new Error(`c1354 branch mismatch: ${JSON.stringify(sg && sg.branch)}`);
}
for (const tail of ['c1362', 'c1369']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'c280') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：c1047（悠太「最後まで。」→c1354）、c1354 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'c1047');
if (!anchor || anchor.jump !== 'c1354' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '悠太' || anchor.text !== '最後まで。') {
  throw new Error(`c1047 mismatch: ${JSON.stringify(anchor)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
if (predsOf('c1354').join(',') !== 'c1047') {
  throw new Error(`c1354 predecessors mismatch: ${JSON.stringify(predsOf('c1354'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['c272', '悠太、報告がある。'], ['c384', 'でも私たち、'],
  ['c1149', '全部は話'], ['c1199', 'わ、結局。'],
  ['c279', 'そうですね。'], ['c318', '言えないことが、'],
  ['c767', '多すぎました、'], ['c523', '俺たちには、'],
  ['c1047', '最後まで。'],
  ['c1355', 'あの日、廊下で'], ['c1359', '回ってくれた。'],
  ['c1360', '守られたのに、'], ['c1362', 'せなかった。'],
  ['c1363', 'あの日、研究室に'], ['c1366', '支えてくれた。'],
  ['c1367', '支えられたのに、'], ['c1369', 'せなかった。'],
  ['c280', 'せ、先輩！'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：guard の設定箇所は c91 のみで肯定=1／否定=0
const c91 = g.scenes.find(x => x.id === 'c91');
if (!c91 || !c91.choice || c91.choice[0].set.guard !== 1 || c91.choice[1].set.guard !== 0) {
  throw new Error(`c91 set mismatch: ${JSON.stringify(c91 && c91.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'guard' in c.set && n.id !== 'c91') throw new Error(`unexpected guard setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['二人の結論になる', '請求にはならない', '場は消えてしまう', '守ったのに、と', '話してほしい', '私の沈黙を、', '借りにしないで', '最後まで、と', '言えば楽です', '諦めで済みます', '守られたのも、', '支えられたのも', '私なの。でも', 'ことも私なの', '借りにされたら', '言えなくなるの', '守るなら、請求に', 'せず守ります', '支えるなら、', '返事を求めず', '守るか、支えるか', 'あの日ね', 'はい。請求にせず', '言えなかったことも含めて', '街灯の下で、まっすぐ俺を見た']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c1047 への
// 全到達状態が NORMAL 判定通過後（c270 通過・c230 未通過）のみであり、
// guard が 0／1 の両型とも到達可能であること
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
let hits = 0;
const guardSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1047') {
    hits++;
    guardSeen.add(f.guard || 0);
    if (!isNormal || isGood) throw new Error(`c1047 reached off NORMAL route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: c1047');
if (!guardSeen.has(0) || !guardSeen.has(1)) throw new Error(`guard variants unreachable at c1047: ${[...guardSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1047').jump = 'c1774';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c1047 -> c1774..c1802 -> c1354 (${SCENE.length} new nodes, anchor hits ${hits}, guard ${[...guardSeen].sort().join('/')})`);
