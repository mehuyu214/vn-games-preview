// W2 質的改善：優奈編 d1512 ledger else 経路の回収台詞
// 「あの時、園田さんに直接聞きたいって言ってくれた。人の声が、
// 祖母の気持ちを届けてくれたの。」への履行欠落解消。
// 園田さんが覚えていたことを、園田さんが覚え続けなければならない
// 務めにも、優奈が聞き直して確かめ続けなければならない務めにも
// せず、覚えていることも忘れることも園田さんのまま、届けてくれた
// 声をそのまま受け取る選び直し d3441 以降をこの経路だけに挿入し、
// d2451 へ接続。
// 診断（2026-12-28 03:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ランの次回候補 d1512
// else 経路 d1519-d1524 は回収台詞6ノードのみで合流点 d2451 へ
// 直行していた。分岐直前の d2287 は祖母の気持ちを調べ方や聞き方の
// 成果にしない軸、then 経路 d3412-d3440 は記録に祖母の代わりに
// 語らせない軸、合流直後の d2451 以降は祖母の届いた結果で彼女の
// 今日を決めない軸、下流 d2932／d3220 は人の声を祖母の気持ち
// そのものにせず届いた日で声を閉じない／届いていないことを欠如に
// しない軸であるのに対し、ここでは「覚えていた」ことの扱い——
// 覚えていることが園田さんの務めになり、忘れることが困ることになる
// のではない——という記憶の帰属の軸が別であることを現行テキストで
// 確認した（新規フレーズは優奈編に未使用であることを機械確認）。
// 対応：d1524 の jump を d2451 から新規場面へ付け替え、この経路
// だけに挿入した（d1512 の branch 自体は不変。then 経路は d3440
// から従来どおり d2451 へ合流）。新規場面では悠太が「園田さんが
// 覚えていてくれたんですね」と受け取り、優奈が「覚えていることを
// 務めにしないで」と小さく衝突する。悠太は忘れたら困ると思って
// 聞き直したくなったと認め、優奈の「忘れる日も園田さんなの」へ
// 「覚えていることも忘れることも園田さんのまま、声をそのまま
// 受け取ります」と選び直し、優奈は「うん、声は届いたまま、
// 園田さんは園田さんなの」と受ける。
// 地の文で覚えていることを務めにせず d2451 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1524 へ到達する状態が
// ledger=0 のみ・d2451 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・d2451 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「あの時、園田さんに直接聞きたいって言ってくれた。人の声が、祖母の気持ちを届けてくれたの。」——優奈さんはそう言った。園田さんの声と、祖母と、優奈さんが、並んでいた。'],
  ['悠太', '園田さんが'], ['悠太', '覚えていて'],
  ['悠太', 'くれたんですね'],
  ['優奈', '覚えていることを', 'serious'], ['優奈', '務めに', 'serious'],
  ['優奈', 'しないで', 'serious'],
  ['悠太', '忘れたら'], ['悠太', '困ると'],
  ['悠太', '思って、'], ['悠太', '聞き直したく'],
  ['悠太', 'なりました'],
  ['優奈', '忘れる日も', 'sad'], ['優奈', '園田さん', 'sad'],
  ['優奈', 'なの', 'sad'],
  ['悠太', '覚えていることも'], ['悠太', '忘れることも'],
  ['悠太', '園田さんの'], ['悠太', 'まま、声を'],
  ['悠太', 'そのまま'], ['悠太', '受け取ります'],
];
const TAIL = [
  ['優奈', 'うん、', 'smile'], ['優奈', '声は', 'smile'],
  ['優奈', '届いたまま、', 'smile'], ['優奈', '園田さんは', 'smile'],
  ['優奈', '園田さんなの', 'smile'],
];
const START = 3441;

const br = g.scenes.find(x => x.id === 'd1512');
if (!br || !br.branch || br.branch.flag !== 'ledger' || br.branch.min !== 1 ||
    br.branch.then !== 'd1513' || br.branch.else !== 'd1519') {
  throw new Error(`d1512 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'd1524');
if (!tail || tail.name !== '優奈' || tail.text !== '届けてくれたの。' || tail.jump !== 'd2451') {
  throw new Error(`d1524 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('d2451').slice().sort();
if (predsBefore.join(',') !== 'd1524,d3440') {
  throw new Error(`d2451 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
const checks = [
  ['d1519', '園田さんに'], ['d1522', '人の声が、'],
  ['d2287', '調べ方や聞き方の成果にしない'],
  ['d2451', '祖母の届いた結果で今日を決めれば'],
  ['d3440', '記録が祖母の代わりに語った'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['務めに', '聞き直', '忘れることも', '忘れる日', '届いたまま', '園田さんは園田さん', '覚え続け']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
function explore() {
  const byId = {};
  g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
  function nxts(n, flags) {
    if (n.end) return [];
    const f2 = n.set ? { ...flags, ...n.set } : flags;
    if (n.choice) return n.choice.map(c => [c.jump, { ...f2, ...(c.set || {}) }]);
    if (n.branch) return [[(f2[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, f2]];
    if (n.jump) return [[n.jump, f2]];
    const i = byId[n.id].i;
    return g.scenes[i + 1] ? [[g.scenes[i + 1].id, f2]] : [];
  }
  const seen = new Set();
  const q = [[g.scenes[0].id, {}]];
  const hits = { ['d' + START]: new Set(), d1524: new Set(), d2451: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`ledger=${f.ledger || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) === 0;
const before = explore();
if (before.hits.d1524.size === 0 || ![...before.hits.d1524].every(isTarget)) {
  throw new Error(`d1524 states before mismatch: ${[...before.hits.d1524]}`);
}
if (![...before.hits.d2451].some(isTarget) || ![...before.hits.d2451].some(s => !isTarget(s))) {
  throw new Error(`d2451 states before mismatch: ${[...before.hits.d2451]}`);
}

g.scenes.find(x => x.id === 'd1524').jump = 'd' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '園田さんに直接聞きたいと言ったあの時も、人の声が祖母の気持ちを届けてくれた今日も、園田さんが覚えていたことを覚え続けなければならない務めにも、忘れることを困ることにもせず、彼女が自分の言葉で「声は届いたまま、園田さんは園田さんなの」と言えるよう、覚えていることも忘れることも園田さんのまま、届けてくれた声をそのまま受け取るための手だった。優奈さんはカウンターの向こうで、小さく息を吐いた。', jump: 'd2451' });
const after = explore();
const startHits = after.hits['d' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`d${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.d2451].some(isTarget) || ![...after.hits.d2451].some(s => !isTarget(s))) {
  throw new Error(`d2451 merge mismatch: ${[...after.hits.d2451]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('d2451').slice().sort();
const expected = predsBefore.filter(id => id !== 'd1524').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`d2451 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${ALL.length + 1} nodes), d1524->d${START}, merge d2451; d1524 states=${[...before.hits.d1524].join(' ')}; ends=${[...after.endsReached].join(',')}`);
