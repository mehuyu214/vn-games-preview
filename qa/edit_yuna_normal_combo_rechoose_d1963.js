// W2 質的改善：優奈編 NORMAL 後段（d273→d274→組合せ回収 d1598 の直前）に、
// 彼女の言葉を祖母の物語の続きにしたい励ましと本の修理の後ろに隠れる
// 見守りへのすれ違いと、言う／直すことの選び直し d1963-d1991 を挿入する
// 診断（2026-12-16 12:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後組合せ回収の直前場面を照合した。
// 美咲編 GOOD b1656（08:46）・凛編 NORMAL c1334（10:46）・美咲編
// NORMAL b1636（11:46）は対応済み。次に薄かったのは優奈編 NORMAL の
// 組合せ回収 d1598 だった。判定ゲート d235（courage 3未満）で NORMAL
// に入り、地の文 d271「祖母の手紙は届いた。けれど彼女自身の言葉は、
// 今日も喉の奥で、本の頁みたいに静かに閉じられたままだった」→d272
// 「俺は言えなかった言葉の重さを思った」→d273「何か決定的なもの
// だけが、今日も言われずに残った」→d274「帰り道、二人は別々の
// 方向へ歩いた」から組合せ回収 d1598 へ直行していた。回収は型により
// 「何度も、背中を押してくれたの。最後の一歩が、今日は届かなかった
// の。それでも、ありがとう。」（d1599-d1606、courage 2）／「急かさず、
// 見守ってくれたの。私の歩幅で、進めたの。自分の言葉は、まだ直して
// いるの。」（d1607-d1614、courage 2未満）であり、合流直後に d275
// 「悠太さん、今日はありがとう。助かりました。一人では、きっと届け
// られませんでした」が始まる。だが閉館後の現在場面で悠太は地の文で
// 思うだけで、背中を押すことも急かさず見守ることも彼女の言葉を祖母
// の続きにせず本の後ろに隠れず彼女が自分の言葉を自分の歩幅で直し
// 終えるための手だったと選び直した場面を経ていないため、「最後の
// 一歩が、今日は届かなかった」という帰属と「自分の言葉は、まだ直して
// いるの」の根拠が薄かった（「私の言葉を」「祖母の続きに」「続きに
// したい」「押すのは楽です」「あと一歩と」「言えば済むから」「言え
// ないのは」「直すのを」「やめたくないの」「押すなら」「せず言います」
// 「本の後ろに」「隠れず」「言うか、直すか」「私の言葉だね」「自分の
// 歩幅で」「直し終え」「修理台の前で」は現行テキストに 0 件）。あと
// 一歩ですよと励ますことが彼女の言葉を祖母の物語の続きにすることと
// 紙一重であることも、黙って見守ることが言えない自分の言葉を本の
// 修理の後ろに隠す楽さと表裏であることも描かれていなかった。
// 対応：d273 の直後・d274 の直前に同じ書庫の修理台の続きとして挿入
// した。悠太は「あと一歩ですよ、と言いたいです。でも、祖母の続きに
// したいだけかもしれません」と続きにしたい気持ちを口にするが、優奈
// は「私の言葉を、祖母の続きにしないで」と小さく衝突する。悠太は
// 「押すのは楽です。あと一歩と言えば済むから」と逃げの正体を認め、
// 優奈は「言えないのは私なの。でも、直すのをやめたくないの」と本音
// を口にする。悠太は「押すなら、祖母の続きにせず言います。待つなら、
// 本の後ろに隠れず、隣で待ちます」と向き合い方を選び直し、優奈は
// 「言うか、直すか。どちらも、私の言葉だね」と受けて、地の文「背中
// を押すことも、急かさず見守ることも、彼女の言葉を祖母の続きにせず
// 本の後ろに隠れず、彼女が自分の言葉を自分の歩幅で直し終えるための
// 手だった。修理台の前で、優奈さんは小さく息をついた。だが言葉は、
// まだ直し終えていなかった」で d274 へ接続した。言葉はまだ直し終えて
// いないため NORMAL の成立は変わらず、二つの回収型が祖母の続きに
// したい励ましと修理の後ろに隠れる見守りを引っ込めた後の具体的な
// 手として読めるようになり、合流後の感謝 d275 も NORMAL END「言え
// なかった言葉は、きっとまだ修理の途中」も彼女自身の言葉の修理と
// して地続きになった。edit スクリプトのフラグ付き状態探索で挿入点
// d273 への全到達状態が NORMAL 判定通過後（d271 通過・d236 未通過）
// のみであり、courage が NORMAL の範囲（2未満／2）のみで両回収型が
// 到達可能であることを検証済み。判定条件・既存セーブ互換は不変、
// 台詞は9字以内、ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d1963', '', '書庫の修理台で、優奈さんは直しかけの本の頁を、そっと閉じた。あと一歩ですよと言えば、彼女の言葉を祖母の物語の続きにしてしまう。黙って見守れば、言えない自分の言葉を本の修理の後ろに隠してしまう。どちらも、そのままでは隣に立つことにはならなかった。', 'd1964'],
  ['d1964', '悠太', 'あと一歩ですよ、と', 'd1965'],
  ['d1965', '悠太', '言いたいです', 'd1966'],
  ['d1966', '悠太', 'でも、祖母の', 'd1967'],
  ['d1967', '悠太', '続きにしたい', 'd1968'],
  ['d1968', '悠太', 'だけかも', 'd1969'],
  ['d1969', '悠太', 'しれません', 'd1970'],
  ['d1970', '優奈', '私の言葉を、', 'd1971', { face: 'serious', char: true }],
  ['d1971', '優奈', '祖母の続きに', 'd1972', { face: 'serious', char: true }],
  ['d1972', '優奈', 'しないで', 'd1973', { face: 'serious', char: true }],
  ['d1973', '悠太', '押すのは楽です', 'd1974'],
  ['d1974', '悠太', 'あと一歩と', 'd1975'],
  ['d1975', '悠太', '言えば済むから', 'd1976'],
  ['d1976', '優奈', '言えないのは', 'd1977', { face: 'sad', char: true }],
  ['d1977', '優奈', '私なの。でも、', 'd1978', { face: 'sad', char: true }],
  ['d1978', '優奈', '直すのを', 'd1979', { face: 'sad', char: true }],
  ['d1979', '優奈', 'やめたくないの', 'd1980', { face: 'sad', char: true }],
  ['d1980', '悠太', '押すなら、', 'd1981'],
  ['d1981', '悠太', '祖母の続きに', 'd1982'],
  ['d1982', '悠太', 'せず言います', 'd1983'],
  ['d1983', '悠太', '待つなら、', 'd1984'],
  ['d1984', '悠太', '本の後ろに隠れず', 'd1985'],
  ['d1985', '悠太', '隣で待ちます', 'd1986'],
  ['d1986', '優奈', '言うか、直すか', 'd1987', { face: 'sad', char: true }],
  ['d1987', '優奈', 'どちらも、', 'd1988', { face: 'sad', char: true }],
  ['d1988', '優奈', '私の言葉だね', 'd1989', { face: 'sad', char: true }],
  ['d1989', '悠太', 'うん。隣で', 'd1990'],
  ['d1990', '悠太', '待つよ', 'd1991'],
  ['d1991', '', '背中を押すことも、急かさず見守ることも、彼女の言葉を祖母の続きにせず本の後ろに隠れず、彼女が自分の言葉を自分の歩幅で直し終えるための手だった。修理台の前で、優奈さんは小さく息をついた。だが言葉は、まだ直し終えていなかった。', 'd274'],
];

// 判定ゲート：courage 3以上で GOOD d236、他は NORMAL d271
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'courage', min: 3, then: 'd236', else: 'd271' })) {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// 組合せ回収：d1598 courage 2以上で d1599、他は d1607、二型とも d275 へ合流
const combo = g.scenes.find(x => x.id === 'd1598');
if (!combo || JSON.stringify(combo.branch) !== JSON.stringify({ flag: 'courage', min: 2, then: 'd1599', else: 'd1607' })) {
  throw new Error(`d1598 branch mismatch: ${JSON.stringify(combo && combo.branch)}`);
}
for (const tail of ['d1606', 'd1614']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'd275') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：d273（地の文「言われずに残った」、fallthrough で d274 へ）、
// d274 の jump は d1598、d1598 の前任は d274 のみ、d274 の前任は d273 のみ
const anchor = g.scenes.find(x => x.id === 'd273');
if (!anchor || anchor.jump || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '' || !(anchor.text || '').includes('言われずに残った')) {
  throw new Error(`d273 mismatch: ${JSON.stringify(anchor)}`);
}
const idx = g.scenes.findIndex(x => x.id === 'd273');
if (!g.scenes[idx + 1] || g.scenes[idx + 1].id !== 'd274') {
  throw new Error(`d273 fallthrough mismatch: ${JSON.stringify(g.scenes[idx + 1] && g.scenes[idx + 1].id)}`);
}
const bridge = g.scenes.find(x => x.id === 'd274');
if (!bridge || bridge.jump !== 'd1598' || !(bridge.text || '').includes('別々の方向')) {
  throw new Error(`d274 mismatch: ${JSON.stringify(bridge)}`);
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
if (predsOf('d1598').join(',') !== 'd274') {
  throw new Error(`d1598 predecessors mismatch: ${JSON.stringify(predsOf('d1598'))}`);
}
if (predsOf('d274').join(',') !== 'd273') {
  throw new Error(`d274 predecessors mismatch: ${JSON.stringify(predsOf('d274'))}`);
}
// 前提：回収二型 d1599/d1607、合流後の感謝 d275、NORMAL END d282、
// NORMAL 前段 d271/d272
const checks = [
  ['d1599', '何度も、'], ['d1600', '背中を'], ['d1602', '最後の一歩が、'],
  ['d1604', '届かなかったの。'], ['d1606', 'ありがとう。'],
  ['d1607', '急かさず、'], ['d1610', '私の歩幅で、'],
  ['d1612', '自分の言葉は、'], ['d1614', '直しているの。'],
  ['d275', '悠太さん、'], ['d1025', '今日はありがとう。'],
  ['d282', '修理の途中'],
  ['d271', '祖母の手紙は届いた'], ['d271', '本の頁みたいに'],
  ['d272', '言えなかった言葉の重さ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：courage の設定箇所は d29/d60/d158/d203 のみ（代入仕様）
for (const [id, val] of [['d29', 1], ['d60', 2], ['d158', 2], ['d203', 3]]) {
  const c = g.scenes.find(x => x.id === id);
  if (!c || !c.choice || c.choice[0].set.courage !== val) {
    throw new Error(`${id} set mismatch: ${JSON.stringify(c && c.choice)}`);
  }
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'courage' in c.set && !['d29', 'd60', 'd158', 'd203'].includes(n.id)) {
      throw new Error(`unexpected courage setter: ${n.id}`);
    }
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の言葉を', '祖母の続きに', '続きにしたい', '押すのは楽です', 'あと一歩と', '言えば済むから', '言えないのは', '直すのを', 'やめたくないの', '押すなら', 'せず言います', '本の後ろに', '隠れず', '言うか、直すか', '私の言葉だね', '自分の歩幅で', '直し終え', '修理台の前で']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 d273 への全到達状態が
// NORMAL 判定通過後（d271 通過・d236 未通過）のみであり、courage が
// NORMAL の範囲のみで両回収型（2／2未満）が到達可能であること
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
const courageAtAnchor = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd273') {
    hits++;
    if (!isNormal || isGood) throw new Error(`d273 reached off NORMAL route: ${JSON.stringify(f)}`);
    courageAtAnchor.add(f.courage || 0);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: d273');
const vals = [...courageAtAnchor].sort((a, b) => a - b);
if (vals.some(v => v >= 3)) throw new Error(`courage at d273 off NORMAL range: ${JSON.stringify(vals)}`);
if (!vals.includes(2) || !vals.some(v => v < 2)) {
  throw new Error(`both combo types not reachable at d273: ${JSON.stringify(vals)}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd273').jump = 'd1963';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d273 -> d1963..d1991 -> d274 -> d1598 (${SCENE.length} new nodes, anchor hits ${hits}, courage ${vals.join('/')})`);
