// W2 質的改善：優奈編 d1585 courage then 経路の回収台詞
// 「あの決断が、背中を押したの。祖母の言葉を届けられたの。
// 私の言葉も、今日、届けたいの。」への履行欠落解消。
// 「背中を押した」を、押してくれたから今日も届けなければ
// ならない恩返しにも、押されたまま歩かなければならない形にも
// せず、自分の足で今日の言葉を届ける選び直し d3468 以降を
// この経路だけに挿入し、d2533 へ接続。
// 診断（2026-12-28 06:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。全5作品の分岐経路を
// 合流点までの長さで再走査し、構造上の多段判定を除く最薄が
// 優奈編 d1585 courage の両経路（then 6ノード／else 6ノード）と
// セレナ編 e905／e1105（各6ノード）であることを確認、then 経路
// d1586-d1591 は優奈の回収台詞のみで合流点 d2533 へ直行していた。
// 分岐直前の d2494 は祖母の届いた結果で今日を決めない軸、
// 合流直後の d2533 以降は今日を今日の約束にしない軸であるのに
// 対し、ここでは「背中を押した」の扱い——押されたことが
// 今日も届けなければならない恩返しになるのではない——という
// 背中の帰属の軸が別であることを現行テキストで確認した
// （新規フレーズは優奈編に未使用）。
// 対応：d1591 の jump を d2533 から新規場面へ付け替え、この経路
// だけに挿入した（d1585 の branch 自体は不変。else 経路は
// d1597 から従来どおり d2533 へ合流）。新規場面では優奈が
// 「背中が、重いの」と小さく衝突し、押してくれたから今日も
// 届けなきゃと思うと認める。悠太は「届けるのは恩返しじゃ
// ありません」と受け、優奈は「今日は私の足で届けるの」と
// 選び直す。地の文で背中を押したことを恩返しにせず d2533 へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1591 へ到達する状態が
// courage>=3 のみ・d2533 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・d2533 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「あの決断が、背中を押したの。祖母の言葉を届けられたの。私の言葉も、今日、届けたいの。」——優奈さんはそう言った。押した決断と、押された背中と、今日の言葉が、並んでいた。'],
  ['優奈', '背中が、', 'sad'], ['優奈', '重いの', 'sad'],
  ['悠太', '押したのは'], ['悠太', '俺の決断です'],
  ['優奈', '押してくれたから', 'sad'], ['優奈', '今日も届けなきゃ', 'sad'],
  ['優奈', 'って、思うの', 'sad'],
  ['悠太', '届けるのは'], ['悠太', '恩返しじゃ'], ['悠太', 'ありません'],
];
const TAIL = [
  ['優奈', 'じゃあ、今日は', 'smile'], ['優奈', '私の足で', 'smile'],
  ['優奈', '届けるの', 'smile'],
  ['悠太', 'はい。背中は'], ['悠太', '押されたままで'], ['悠太', 'なくていいです'],
  ['優奈', 'うん、今日は', 'smile'], ['優奈', '今日の言葉なの', 'smile'],
];
const START = 3468;

const br = g.scenes.find(x => x.id === 'd1585');
if (!br || !br.branch || br.branch.flag !== 'courage' || br.branch.min !== 3 ||
    br.branch.then !== 'd1586' || br.branch.else !== 'd1592') {
  throw new Error(`d1585 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'd1591');
if (!tail || tail.name !== '優奈' || tail.text !== '今日、届けたいの。' || tail.jump !== 'd2533') {
  throw new Error(`d1591 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('d2533').slice().sort();
if (predsBefore.join(',') !== 'd1591,d1597') {
  throw new Error(`d2533 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
const checks = [
  ['d1586', 'あの決断が、'], ['d1587', '背中を押したの。'],
  ['d2494', '祖母の届いた結果で彼女の今日を決めない'],
  ['d2533', '「今日」を今日の約束として先取りすること'],
  ['d1597', 'まだ準備が要るの。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['背中が、重い', '重いの', '押してくれたから', '今日も届けなきゃ', '恩返しじゃ', '私の足で', '押されたままで', '今日の言葉なの']) {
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
  const hits = { ['d' + START]: new Set(), d1591: new Set(), d2533: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`courage=${f.courage || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 3;
const before = explore();
if (before.hits.d1591.size === 0 || ![...before.hits.d1591].every(isTarget)) {
  throw new Error(`d1591 states before mismatch: ${[...before.hits.d1591]}`);
}
if (![...before.hits.d2533].some(isTarget) || ![...before.hits.d2533].some(s => !isTarget(s))) {
  throw new Error(`d2533 states before mismatch: ${[...before.hits.d2533]}`);
}

g.scenes.find(x => x.id === 'd1591').jump = 'd' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの決断が背中を押したことも、祖母の言葉を届けられたことも、「私の言葉も、今日、届けたいの」を押してくれたから今日も届けなければならない恩返しにも、押されたまま歩かなければならない形にも、背中が重い日を届けられない理由にもせず、彼女が自分の言葉で「今日は私の足で届けるの」と言えるよう、自分の足で今日の言葉を届けるための手だった。優奈さんは小さく息を吐き、まっすぐ俺を見た。', jump: 'd2533' });
const after = explore();
const startHits = after.hits['d' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`d${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.d2533].some(isTarget) || ![...after.hits.d2533].some(s => !isTarget(s))) {
  throw new Error(`d2533 merge mismatch: ${[...after.hits.d2533]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('d2533').slice().sort();
const expected = predsBefore.filter(id => id !== 'd1591').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`d2533 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${ALL.length + 1} nodes), d1591->d${START}, merge d2533; d1591 states=${[...before.hits.d1591].join(' ')}; ends=${[...after.endsReached].join(',')}`);
