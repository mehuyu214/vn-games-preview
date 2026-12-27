// W2 質的改善：優奈編 d1525 handed then 経路の回収台詞
// 「最初の日、理由も聞かずに本を渡してくれた。あの信頼が、
// わたしをここまで連れてきたの。」への履行欠落解消。
// あの信頼を、明日渡さなければならない約束にも、彼女が
// 返さなければならない借りにもせず、ここまで連れてきたのは
// 彼女が歩いた道であり、渡す日は彼女が決めるまま受け取る
// 選び直し d3362 以降をこの経路だけに挿入し、d1809 へ接続。
// 診断（2026-12-28 00:46 ラン）：残る未完了は A3b（Android SDK待ち）
// と W2 のみで、U 項目はすべて完了済みのため W2 を選択。
// 全5作品の分岐経路を再走査し、d1525 then 経路 d1526-d1533 が
// 回収台詞を言い切ったまま合流点 d1809（榊さんの頷き、明日渡す
// 急ぎの衝突）へ直行していた。分岐直前の d2407 は渡したことも
// 食い下がったことも彼女の言葉の手柄にせず、ここまでを彼女が
// 歩いた道のままにする軸、合流直後の d1809 以降は半世紀の手紙を
// 見せ物みたいに急がないという軸であるのに対し、ここでは
// 「あの信頼が連れてきた」ことの扱い——信頼を明日の約束や
// 返すべき借りにせず、渡す日を決めるのは彼女である——という
// 信頼の帰属の軸が別であることを現行テキストで確認した
// （新規フレーズは優奈編に未使用であることを機械確認。
// 「ここまで連れてきたの」は d1533・d2407 の意図的な回収として再使用）。
// 対応：d1533 の jump を d1809 から新規場面へ付け替え、この経路
// だけに挿入した（d1525 の branch 自体は不変。else 経路は d1541
// から従来どおり d1809 へ合流）。新規場面では悠太が「連れてきた
// なら、明日渡せますね」と受け取り、優奈が「信頼を、明日の
// 約束にしないで」と小さく衝突する。悠太は信頼に応えてほしいと
// 急がせたかったと認め、優奈の「連れてきたのは私。渡す日も私が
// 決めるの」へ「信頼を借りにしません。渡す日は優奈さんが
// 決めてください」と選び直し、優奈は「うん、ここまでは私の道。
// 明日は明日で決めるの」と受ける。地の文で信頼を約束にも借りにも
// せず d1809 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1533 へ到達する状態が
// handed>=1 のみ・d1809 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・d1809 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「最初の日、理由も聞かずに本を渡してくれた。あの信頼が、わたしをここまで連れてきたの。」——優奈さんはそう言った。あの信頼と、ここまでと、明日が、並んでいた。'],
  ['悠太', '連れてきたなら、'], ['悠太', '明日渡せますね'],
  ['優奈', '信頼を、', 'serious'], ['優奈', '明日の', 'serious'],
  ['優奈', '約束に', 'serious'], ['優奈', 'しないで', 'serious'],
  ['悠太', '信頼に'], ['悠太', '応えてほしいと'],
  ['悠太', '急がせたかった'], ['悠太', 'んです'],
  ['優奈', '連れてきたのは', 'sad'], ['優奈', '私。', 'sad'],
  ['優奈', '渡す日も', 'sad'], ['優奈', '私が決めるの', 'sad'],
  ['悠太', '信頼を'], ['悠太', '借りにしません'],
  ['悠太', '渡す日は'], ['悠太', '優奈さんが'],
  ['悠太', '決めてください'],
];
const TAIL = [
  ['優奈', 'うん、ここまでは', 'smile'], ['優奈', '私の道。', 'smile'],
  ['優奈', '明日は明日で', 'smile'], ['優奈', '決めるの', 'smile'],
];
const START = 3362;

const br = g.scenes.find(x => x.id === 'd1525');
if (!br || !br.branch || br.branch.flag !== 'handed' || br.branch.min !== 1 ||
    br.branch.then !== 'd1526' || br.branch.else !== 'd1534') {
  throw new Error(`d1525 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'd1533');
if (!tail || tail.name !== '優奈' || tail.text !== '連れてきたの。' || tail.jump !== 'd1809') {
  throw new Error(`d1533 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('d1809').slice().sort();
if (predsBefore.join(',') !== 'd1533,d1541') {
  throw new Error(`d1809 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
const checks = [
  ['d1526', '最初の日、'], ['d1530', 'あの信頼が、'],
  ['d1809', '身を乗り出した'],
  ['d2407', 'ここまでを彼女が歩いた道のままに'],
  ['d1816', '急がないで'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['明日の約束にしないで', '応えてほしい', '急がせたかった', '連れてきたのは私', '渡す日も', '借りにしません', '私の道', '明日は明日で', '連れてきたなら']) {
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
  const hits = { ['d' + START]: new Set(), d1533: new Set(), d1809: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`handed=${f.handed || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.d1533.size === 0 || ![...before.hits.d1533].every(isTarget)) {
  throw new Error(`d1533 states before mismatch: ${[...before.hits.d1533]}`);
}
if (![...before.hits.d1809].some(isTarget) || ![...before.hits.d1809].some(s => !isTarget(s))) {
  throw new Error(`d1809 states before mismatch: ${[...before.hits.d1809]}`);
}

g.scenes.find(x => x.id === 'd1533').jump = 'd' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '最初の日に理由も聞かずに本を渡したあの信頼を、明日渡さなければならない約束にも、彼女が返さなければならない借りにもせず、彼女が自分の言葉で「ここまでは私の道。明日は明日で決めるの」と言えるよう、ここまで連れてきたのは彼女が歩いた道であり、渡す日は彼女が決めるまま受け取るための手だった。優奈さんはカウンターの向こうで、小さく息を吐いた。', jump: 'd1809' });
const after = explore();
const startHits = after.hits['d' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`d${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.d1809].some(isTarget) || ![...after.hits.d1809].some(s => !isTarget(s))) {
  throw new Error(`d1809 merge mismatch: ${[...after.hits.d1809]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('d1809').slice().sort();
const expected = predsBefore.filter(id => id !== 'd1533').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`d1809 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${ALL.length + 1} nodes), d1533->d${START}, merge d1809; d1533 states=${[...before.hits.d1533].join(' ')}; ends=${[...after.endsReached].join(',')}`);
