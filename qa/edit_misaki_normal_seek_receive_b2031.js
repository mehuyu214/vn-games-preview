// W2 質的改善：美咲編 NORMAL seek回収直前（b995→seek回収 b1703 の直前）に、
// 店長の「なんとかなる」を会える約束（保証）にしたい気持ちと店長の言葉に
// 乗って自分で言わずに済ませる慰めへのすれ違いと、言う／隣にいるの
// 選び直し b2031-b2057 を挿入する
// 診断（2026-12-16 22:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後回収の直前場面を照合した。
// 美咲編 GOOD b1656・凛編 NORMAL c1334・美咲編 NORMAL b1636・
// 優奈編 NORMAL d1598・桜編 a931・セレナ編 GOOD e1129・
// セレナ編 NORMAL e1053・優奈編 GOOD d1702・凛編 GOOD c234・
// 桜編 NORMAL a1007・美咲編 NORMAL b1684・セレナ編 GOOD e1145・
// 桜編 GOOD a901 は対応済み。次に薄かったのは美咲編 NORMAL の
// seek 回収 b1703 だった。判定ゲート b213-b217（s1/s2/s3 のうち
// 2つ未満）で NORMAL に入り、判定直後の ask 回収直前には選び直し
// b2002-b2030 が、傘の預かりを終わらせようとする衝突 b1776-b1800 が
// あるが、美咲が「傘、バックヤードに戻して。いつもの場所に、お願い。
// ……また、預かるから」（b254-b1396）と頼み、店長が「……まあ、
// なんとかなる、かな。……なるといいね。おれには、それしか
// 言えなくて」（b255-b995）と口にした直後に seek 回収 b1703 へ
// 直行していた。回収は型により「連絡先を、聞いたよね。店長も、
// 知らなかった。待って、会えたのに。言葉は、出なかった。」
// （b1704-b1711、seek=1）／「雨を待つって、決めたよね。店長を
// 信じて、五年を信じて。待つ強さは、あったのに。言葉は、
// 出なかった。」（b1712-b1719、seek=0）であり、合流直後に悠太の
// 内心「（店長の口癖が、初めて慰めに聞こえた夜だった。不思議と、
// 救われた）」（b256-b1408）と三か月後の地の文 b257 が続く。だが
// 現在場面で悠太は店長の言葉を聞くだけで、きっと会えると言うことも
// 店長の言葉に乗って慰めることも彼女の五年を会える約束にせず
// 他人の言葉を自分の慰めの代わりにもせず彼女が自分の言葉で
// 「出なかった」と言えるよう隣で受けるための手だったと選び直した
// 場面を経ていないため、「店長を信じて、五年を信じて」という
// 帰属と、合流後の「慰めに聞こえた」「救われた」の根拠が薄かった。
// 判定直後の選び直し（b2002-b2030、代わりに言って埋めたい気持ちと
// 「見つからない」に隠れる黙りの軸）、傘の衝突（b1776-b1800、
// 預かりを終わらせて楽になりたい気持ちの軸）、三か月後の選び直し
// （b1972-b2001、慰めにしたい励ましと供養に隠れる黙りの軸）とは
// 別に、ここでは店長の言葉を受け取る側が約束の保証にも他人の
// 言葉の代用にも逃げない姿勢そのものを軸にした。
// 対応：b995 の直後・seek 回収 b1703 の直前に同じ入口の続きとして
// 挿入した。悠太は「保証にしたいです。でも、会える約束にしたい
// だけかもしれません」と保証にしたい気持ちを口にするが、美咲は
// 「私の五年を、会える約束にしないでね」と小さく衝突する。悠太は
// 「店長の言葉に乗るのは楽です。自分で言わずに済みます」と逃げの
// 正体を認め、美咲は「出なかったのは私の、言葉なの。でも、約束にされたら
// 待てなくなるの」と本音を口にする。悠太は「言うなら、約束にせず
// 言います。慰めるなら、店長の言葉でなく隣にいます」と向き合い方を
// 選び直し、美咲は「言うか、黙るか。どちらも、私の五年だね」と
// 受けて、地の文「きっと会えると言うことも、店長の言葉に乗って
// 慰めることも、彼女の五年を会える約束にせず、他人の言葉を自分の
// 慰めの代わりにもせず、彼女が自分の言葉で「出なかった」と言える
// よう隣で受けるための手だった。美咲は傘を抱えたまま、店長の言葉を
// 聞いていた」で seek 回収 b1703 へ接続した。言葉はまだ出ていない
// ため NORMAL の成立は変わらず、二つの回収型が会える約束にしたい
// 気持ちと店長の言葉に乗る慰めを引っ込めた後の彼女自身の言葉として
// 読めるようになり、合流後の「店長の口癖が、初めて慰めに聞こえた」
// も約束の保証ではなく言えなかった者同士の言葉として受け取った
// 慰めとして地続きになった。edit スクリプトのフラグ付き状態探索で
// 挿入点 b995 への全到達状態が NORMAL 判定通過後（b245 通過・
// b218 未通過）のみであり、seek が 0／1 の両型とも到達可能である
// ことを検証済み。判定条件・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2031', '', '店長の「なんとかなる」は、約束の言葉ではなかった。きっと会えると言い換えれば、彼女の五年の待ちを保証の話にしてしまう。店長の言葉に乗って慰めれば、俺自身が隣に立つ代わりに、他人の言葉で済ませてしまう。どちらも、そのままでは彼女の言葉を受けることにはならなかった。', 'b2032'],
  ['b2032', '悠太', '保証にしたいです', 'b2033'],
  ['b2033', '悠太', 'でも、会える約束に', 'b2034'],
  ['b2034', '悠太', 'したいだけかも', 'b2035'],
  ['b2035', '悠太', 'しれません', 'b2036'],
  ['b2036', '美咲', '私の五年を、', 'b2037', { face: 'serious', char: true }],
  ['b2037', '美咲', '会える約束に', 'b2038', { face: 'serious', char: true }],
  ['b2038', '美咲', 'しないでね', 'b2039', { face: 'serious', char: true }],
  ['b2039', '悠太', '店長の言葉に', 'b2040'],
  ['b2040', '悠太', '乗るのは楽です', 'b2041'],
  ['b2041', '悠太', '自分で言わずに', 'b2042'],
  ['b2042', '悠太', '済みます', 'b2043'],
  ['b2043', '美咲', '出なかったのは', 'b2044', { face: 'sad', char: true }],
  ['b2044', '美咲', '私の、言葉なの', 'b2045', { face: 'sad', char: true }],
  ['b2045', '美咲', '約束にされたら', 'b2046', { face: 'sad', char: true }],
  ['b2046', '美咲', '待てなくなるの', 'b2047', { face: 'sad', char: true }],
  ['b2047', '悠太', '言うなら、約束に', 'b2048'],
  ['b2048', '悠太', 'せず言います', 'b2049'],
  ['b2049', '悠太', '慰めるなら、', 'b2050'],
  ['b2050', '悠太', '店長の言葉でなく', 'b2051'],
  ['b2051', '悠太', '隣にいます', 'b2052'],
  ['b2052', '美咲', '言うか、黙るか', 'b2053', { face: 'shy', char: true }],
  ['b2053', '美咲', 'どちらも、', 'b2054', { face: 'shy', char: true }],
  ['b2054', '美咲', '私の五年だね', 'b2055', { face: 'shy', char: true }],
  ['b2055', '悠太', 'はい。約束にせず', 'b2056'],
  ['b2056', '悠太', '隣にいます', 'b2057'],
  ['b2057', '', 'きっと会えると言うことも、店長の言葉に乗って慰めることも、彼女の五年を会える約束にせず、他人の言葉を自分の慰めの代わりにもせず、彼女が自分の言葉で「出なかった」と言えるよう隣で受けるための手だった。美咲は傘を抱えたまま、店長の言葉を聞いていた。', 'b1703'],
];

// 判定ゲート：s1/s2/s3 のうち2つ以上で GOOD b218、他は NORMAL b245
const gateChecks = [
  ['b213', { flag: 's1', min: 1, then: 'b214', else: 'b216' }],
  ['b214', { flag: 's2', min: 1, then: 'b218', else: 'b215' }],
  ['b215', { flag: 's3', min: 1, then: 'b218', else: 'b245' }],
  ['b216', { flag: 's2', min: 1, then: 'b217', else: 'b245' }],
  ['b217', { flag: 's3', min: 1, then: 'b218', else: 'b245' }],
];
for (const [id, br] of gateChecks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(br)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
// seek 回収ゲート：b1703 seek 1以上で b1704、他は b1712、二型とも b256 へ合流
const sg = g.scenes.find(x => x.id === 'b1703');
if (!sg || JSON.stringify(sg.branch) !== JSON.stringify({ flag: 'seek', min: 1, then: 'b1704', else: 'b1712' })) {
  throw new Error(`b1703 branch mismatch: ${JSON.stringify(sg && sg.branch)}`);
}
for (const tail of ['b1711', 'b1719']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'b256') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：b995（店長「それしか言えなくて」→b1703）、b1703 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'b995');
if (!anchor || anchor.jump !== 'b1703' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '店長' || anchor.text !== 'それしか言えなくて') {
  throw new Error(`b995 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('b1703').join(',') !== 'b995') {
  throw new Error(`b1703 predecessors mismatch: ${JSON.stringify(predsOf('b1703'))}`);
}
// 前提：前後の台詞、回収二型、合流後の内心
const checks = [
  ['b254', '傘、バックヤー'], ['b1396', '預かるから'],
  ['b255', '……まあ、'], ['b932', 'なんとかなる'],
  ['b644', '……なるといいね。'], ['b322', 'おれには、'],
  ['b1704', '連絡先を、'], ['b1707', '知らなかった。'],
  ['b1711', '出なかった。'], ['b1712', '雨を待つって、'],
  ['b1715', '五年を信じて。'], ['b1719', '出なかった。'],
  ['b256', '（店長の口癖が、'], ['b965', '聞こえた夜だった。'],
  ['b1408', '救われた）'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：seek の設定箇所は b155 のみで肯定=1／否定=0
const b155 = g.scenes.find(x => x.id === 'b155');
if (!b155 || !b155.choice || b155.choice[0].set.seek !== 1 || b155.choice[1].set.seek !== 0) {
  throw new Error(`b155 set mismatch: ${JSON.stringify(b155 && b155.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'seek' in c.set && n.id !== 'b155') throw new Error(`unexpected seek setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['約束の言葉ではなかった', '保証の話にしてしまう', '他人の言葉で済ませてしまう', '保証にしたいです', '会える約束に', '私の五年を、', '店長の言葉に', '乗るのは楽です', '自分で言わずに', '出なかったのは', '私の、言葉なの', '約束にされたら', '待てなくなるの', '言うなら、約束に', 'せず言います', '慰めるなら、', '店長の言葉でなく', '私の五年だね', 'はい。約束にせず', 'きっと会えると言うことも', '自分の慰めの代わりにもせず', '傘を抱えたまま、店長の言葉を']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b995 への
// 全到達状態が NORMAL 判定通過後（b245 通過・b218 未通過）のみであり、
// seek が 0／1 の両型とも到達可能であること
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
const seekSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'b218';
  const isNormal = normal || id === 'b245';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b995') {
    hits++;
    seekSeen.add(f.seek || 0);
    if (!isNormal || isGood) throw new Error(`b995 reached off NORMAL route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: b995');
if (!seekSeen.has(0) || !seekSeen.has(1)) throw new Error(`seek variants unreachable at b995: ${[...seekSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b995').jump = 'b2031';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b995 -> b2031..b2057 -> b1703 (${SCENE.length} new nodes, anchor hits ${hits}, seek ${[...seekSeen].sort().join('/')})`);
