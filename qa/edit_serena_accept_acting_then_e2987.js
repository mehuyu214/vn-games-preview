// W2 質的改善：セレナ編 e1053 accept then 経路の回収台詞
// 「あの日、やりましょうと言ってくださった。生徒のピンチ
// だからと。演技の婚約は、最後まで演技のままでしたわ」への
// 履行欠落解消。演技のままだったことを本当は本物だったはず
// と書き換える慰めにも、一年が何もなかったことにもせず、
// 演技は演技のまま、一年は一年のまま受け取る選び直し
// e2987 以降をこの経路だけに挿入し、共通場面 e275 へ接続。
// 診断（2026-12-29 04:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1053 accept then 経路
// e1054-e1062 は回収台詞9ノードのみで共通場面 e275 へ直行
// していた。分岐直前の e1437-e1470 は保留を俺のせいにも
// 誰のせいでもないにもしない軸、共通場面 e275 以降は
// 「俺のせいだ」と昨夜の無難な返事への自責、GOOD側の
// e1105 accept then の e2740-e2766 は演技が本物になった
// ことを演技の成功証明・演技の日の消去にしない軸であるのに
// 対し、ここでは本物にならなかった演技の扱い——演技のまま
// だったことを本物だったはずと書き換えるのでも、一年を
// 何もなかったことにするのでもない——という軸が別である
// ことを現行テキストで確認した（新規フレーズ「演技は演技」
// 「何もなかった」「一年は一年」はセレナ編に未使用）。
// 対応：e1062 の jump を e275 から新規場面へ付け替え、この
// 経路だけに挿入した（e1053 の branch 自体は不変。else 経路
// は e1073 から従来どおり e275 へ合流）。新規場面では悠太が
// 「本当は、少しは本物だったと」と言いかけて衝突し、セレナ
// が「演技は、演技のままでしたわ」と返す。悠太は本物だった
// はずと思えば一年を失わずに済むと思っていたと認め、セレナ
// の「でも、一年は、一年ですわ」「何もなかったとは、言い
// ませんわ」へ「演技を本物に書き換えません」「一年も、
// なかったことにしません」と選び直し、セレナは「それで、
// 結構ですわ」と受ける。地の文で演技と一年をそのままに
// e275 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1062 へ到達する状態が
// accept>=1 のみ・e275 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e275 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「演技の婚約は、最後まで演技のままでしたわ」——セレナはそう言った。演技のまま、という言葉が、一年の終わりに静かに置かれていた。'],
  ['悠太', '本当は、少しは'],
  ['悠太', '本物だったと'],
  ['悠太', '言いたいです'],
  ['セレナ', '演技は、', 'sad'],
  ['セレナ', '演技のままでしたわ', 'sad'],
  ['悠太', '本物だったはずと'],
  ['悠太', '思えば、一年を'],
  ['悠太', '失わずに済むと'],
  ['悠太', '思っていました'],
  ['セレナ', 'でも、一年は、', 'sad'],
  ['セレナ', '一年ですわ', 'sad'],
  ['セレナ', '何もなかったとは、', 'sad'],
  ['セレナ', '言いませんわ', 'sad'],
  ['悠太', '演技を本物に'],
  ['悠太', '書き換えません'],
  ['悠太', '一年も、なかった'],
  ['悠太', 'ことにしません'],
];
const TAIL = [
  ['セレナ', 'それで、', 'smile'],
  ['セレナ', '結構ですわ', 'smile'],
  ['悠太', 'はい。演技は演技、'],
  ['悠太', '一年は一年で'],
  ['悠太', '受けます'],
];
const START = 2987;

const br = g.scenes.find(x => x.id === 'e1053');
if (!br || !br.branch || br.branch.flag !== 'accept' || br.branch.min !== 1 ||
    br.branch.then !== 'e1054' || br.branch.else !== 'e1063') {
  throw new Error(`e1053 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1062');
if (!tail || tail.name !== 'セレナ' || tail.text !== 'でしたわ。' || tail.jump !== 'e275') {
  throw new Error(`e1062 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e275').slice().sort();
if (predsBefore.join(',') !== 'e1062,e1073') {
  throw new Error(`e275 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1470', '彼女が自分の言葉で一年を振り返れる'],
  ['e275', '違う。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['演技は演技', '何もなかった', '一年は一年']) {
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
  const hits = { ['e' + START]: new Set(), e1062: new Set(), e275: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`accept=${f.accept || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e1062.size === 0 || ![...before.hits.e1062].every(isThen)) {
  throw new Error(`e1062 states before mismatch: ${[...before.hits.e1062]}`);
}
if (![...before.hits.e275].some(isThen) || ![...before.hits.e275].some(s => !isThen(s))) {
  throw new Error(`e275 states before mismatch: ${[...before.hits.e275]}`);
}

g.scenes.find(x => x.id === 'e1062').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '演技の婚約が最後まで演技のままだったことも、彼女が自分の言葉で「演技の婚約は、最後まで演技のままでしたわ」と言えることも、「本当は、少しは本物だったと言いたいです」と演技を本物だったはずに書き換えて一年を失わずに済ませようとしもせず、演技のままだったことを一年が何もなかったことにもせず、彼女が自分の言葉で「演技は、演技のままでしたわ」「でも、一年は、一年ですわ」と言えるよう、演技は演技のまま、一年は一年のまま受けるための手だった。セレナは小さく息を吐き、鍵から目をそらさなかった。', jump: 'e275' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isThen)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e275].some(isThen) || ![...after.hits.e275].some(s => !isThen(s))) {
  throw new Error(`e275 merge mismatch: ${[...after.hits.e275]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e275').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1062').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e275 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1062->e${START}, merge e275; e1062 states=${[...before.hits.e1062].join(' ')}; ends=${[...after.endsReached].join(',')}`);
