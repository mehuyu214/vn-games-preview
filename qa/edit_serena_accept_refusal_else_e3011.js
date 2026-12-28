// W2 質的改善：セレナ編 e1053 accept else 経路の回収台詞
// 「あの日、最初は断られましたわ。教師の立場では無理だと。
// 一回だけと、引き受けてくださった。その一回が、一年に
// なりました。最後の言葉は、ありませんでした」への履行
// 欠落解消。最初に断ったことを最初から引き受けたかった
// ことの前置きにも、引き受けたことを断ったことの取り消し
// にもせず、断ったまま・引き受けたまま受け取る選び直し
// e3011 以降をこの経路だけに挿入し、共通場面 e275 へ接続。
// 診断（2026-12-29 06:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1053 accept else 経路
// e1063-e1073 は回収台詞11ノードのみで共通場面 e275 へ
// 直行していた。分岐直前の e1437-e1470 は保留を俺のせいに
// も誰のせいでもないにもしない軸、共通場面 e275 以降は
// 「俺のせいだ」と昨夜の無難な返事への自責、then 経路
// e2987-e3010 は演技は演技のまま・一年は一年のままの軸、
// GOOD側 e1105 accept else の e2767 以降は一回が本物に
// なったことを約束破り・最初からの嘘にしない軸であるのに
// 対し、ここでは本物にならなかった一年の始まり——教師の
// 立場で断った日も、一回だけと引き受けた日も、どちらも
// 本当だった——という断りと引き受けの帰属の軸が別である
// ことを現行テキストで確認した（新規フレーズ「断ったまま」
// 「引き受けたまま」「一回は一回」「断った日も」はセレナ編
// に未使用）。
// 対応：e1073 の jump を e275 から新規場面へ付け替え、この
// 経路だけに挿入した（e1053 の branch 自体は不変。then 経路
// は e3010 から従来どおり e275 へ合流）。新規場面では悠太が
// 「最初から、引き受けたかったと言いたいです」と言いかけて
// 衝突し、セレナが「最初は、断りましたわ」と返す。悠太は
// 断った日を無かったことにすれば一年が綺麗に始まると思って
// いたと認め、セレナの「断った日も、一年ですわ」「引き受け
// た日も、一年ですわ」へ「断ったことを、取り消しません」
// 「引き受けたことも、そのままにします」と選び直し、セレナ
// は「じゃあ、断ったまま、引き受けたままですわね」と受ける。
// 地の文で断りと引き受けをそのままに e275 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1073 へ到達する状態が
// accept<1 のみ・e275 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e275 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、最初は断られましたわ。教師の立場では無理だと。一回だけと、引き受けてくださった。その一回が、一年になりました。最後の言葉は、ありませんでした」——セレナはそう言った。断られた、という言葉が、一年の始まりに静かに置かれていた。'],
  ['悠太', '最初から、'],
  ['悠太', '引き受けたかったと'],
  ['悠太', '言いたいです'],
  ['セレナ', '最初は、', 'sad'],
  ['セレナ', '断りましたわ', 'sad'],
  ['悠太', '断った日を'],
  ['悠太', '無かったことに'],
  ['悠太', 'すれば、一年が'],
  ['悠太', '綺麗に始まると'],
  ['悠太', '思っていました'],
  ['セレナ', '断った日も、', 'sad'],
  ['セレナ', '一年ですわ', 'sad'],
  ['セレナ', '引き受けた日も、', 'sad'],
  ['セレナ', '一年ですわ', 'sad'],
  ['悠太', '断ったことを、'],
  ['悠太', '取り消しません'],
  ['悠太', '引き受けたことも'],
  ['悠太', 'そのままにします'],
];
const TAIL = [
  ['セレナ', 'じゃあ、断ったまま', 'smile'],
  ['セレナ', '引き受けたまま', 'smile'],
  ['セレナ', 'ですわね', 'smile'],
  ['悠太', 'はい。一回は一回、'],
  ['悠太', 'そのまま受けます'],
];
const START = 3011;

const br = g.scenes.find(x => x.id === 'e1053');
if (!br || !br.branch || br.branch.flag !== 'accept' || br.branch.min !== 1 ||
    br.branch.then !== 'e1054' || br.branch.else !== 'e1063') {
  throw new Error(`e1053 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1073');
if (!tail || tail.name !== 'セレナ' || tail.text !== 'ありませんでした。' || tail.jump !== 'e275') {
  throw new Error(`e1073 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'e1073,e3010') {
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
for (const ph of ['断ったまま', '引き受けたまま', '一回は一回', '断った日も']) {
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
  const hits = { ['e' + START]: new Set(), e1073: new Set(), e275: new Set() };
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
const isElse = s => !isThen(s);
const before = explore();
if (before.hits.e1073.size === 0 || ![...before.hits.e1073].every(isElse)) {
  throw new Error(`e1073 states before mismatch: ${[...before.hits.e1073]}`);
}
if (![...before.hits.e275].some(isThen) || ![...before.hits.e275].some(s => !isThen(s))) {
  throw new Error(`e275 states before mismatch: ${[...before.hits.e275]}`);
}

g.scenes.find(x => x.id === 'e1073').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '教師の立場では無理だと最初に断ったことも、一回だけと引き受けたことも、その一回が一年になったことも、彼女が自分の言葉で「あの日、最初は断られましたわ」と言えることも、「最初から、引き受けたかったと言いたいです」と断った日を無かったことにして一年を綺麗に始まったことにしもせず、引き受けたことを断ったことの取り消しにもせず、彼女が自分の言葉で「断った日も、一年ですわ」「引き受けた日も、一年ですわ」と言えるよう、断ったまま、引き受けたまま受けるための手だった。セレナは小さく息を吐き、鍵から目をそらさなかった。', jump: 'e275' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isElse)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e275].some(isThen) || ![...after.hits.e275].some(s => !isThen(s))) {
  throw new Error(`e275 merge mismatch: ${[...after.hits.e275]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e275').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1073').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e275 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1073->e${START}, merge e275; e1073 states=${[...before.hits.e1073].join(' ')}; ends=${[...after.endsReached].join(',')}`);
