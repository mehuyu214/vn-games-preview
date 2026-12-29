// W2 質的改善：セレナ編 e1129 truth else 経路の回収台詞
// 「あの日は、教師の顔でした。でも、今日は違いますわ。
// 本音のあなたを認めましたわ」への履行欠落解消。本音を
// 認められたことを、教師の顔を捨ててこれからはいつも
// 本音でいなければならない条件にも、あの日の教師の顔を
// 偽物として切り捨てることにもせず、教師の顔も本音も
// 俺の顔のまま持っていく選び直し e3094 以降をこの経路
// だけに挿入し、共通場面 e238 へ接続。
// 診断（2026-12-29 11:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1129 truth else 経路
// e1139-e1144 は回収台詞6ノードのみで共通場面 e238 へ
// 直行していた。元の選択場面 e2314-e2332 は教師の顔の
// 後ろに謝罪を置き去りにしない軸、then 経路 e3074-e3093
// は願いと判定の帰属の軸、合流直後の e1957 以降は
// アランの記憶を証明にしない軸であるのに対し、ここでは
// 本音を認められたこと——教師の顔を捨てる条件にも、
// あの日の顔を偽物として切り捨てることにもならない——
// という顔の帰属の軸が別であることを現行テキストで
// 確認した（新規フレーズ「顔を捨て」「いつも本音」
// 「顔は顔」「どちらの顔」はセレナ編に未使用）。
// 対応：e1144 の jump を e238 から新規場面へ付け替え、この
// 経路だけに挿入した（e1129 の branch 自体は不変。then 経路
// は e3093 から従来どおり e238 へ合流）。本音を認められた
// から教師の顔はもう要らないと思っていた誘惑を退け、
// 教師の顔も本音も俺の顔のまま残すと選び直す。地の文で
// 顔を捨てずに e238 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1144 へ到達する状態が
// truth<1 のみ・e238 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e238 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日は、教師の顔でした。でも、今日は違いますわ。本音のあなたを認めましたわ」——そう言われた直後、俺は教師の顔を捨てようとした。本音を認められたのだから、これからはいつも本音でいなければならない。あの日の教師の顔は、偽物として置いていくのだと。'],
  ['悠太', '教師の顔は、'],
  ['悠太', 'もう要りませんね'],
  ['セレナ', '捨てるのですか、'],
  ['セレナ', 'あの日の顔を'],
  ['悠太', '本音を認めて'],
  ['悠太', 'もらえたなら、'],
  ['悠太', 'いつも本音で'],
  ['悠太', 'いなければと'],
  ['悠太', '思いました'],
  ['セレナ', '教師の顔も、'],
  ['セレナ', 'あなたの顔ですわ'],
  ['悠太', '本音も、教師の'],
  ['悠太', '顔も、俺の顔の'],
  ['悠太', 'まま残します'],
  ['セレナ', '顔は顔、'],
  ['セレナ', '本音は本音'],
  ['悠太', 'ですね。どちらの'],
  ['悠太', '顔も捨てません'],
];
const START = 3094;

const br = g.scenes.find(x => x.id === 'e1129');
if (!br || !br.branch || br.branch.flag !== 'truth' || br.branch.min !== 1 ||
    br.branch.then !== 'e1130' || br.branch.else !== 'e1139') {
  throw new Error(`e1129 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1144');
if (!tail || tail.name !== 'セレナ' || tail.text !== '認めましたわ。' || tail.jump !== 'e238') {
  throw new Error(`e1144 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e238').slice().sort();
if (predsBefore.join(',') !== 'e1144,e3093') {
  throw new Error(`e238 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e2332', '教師の顔の後ろに置き去りにされず'],
  ['e238', '妥当だ。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['顔を捨て', 'いつも本音', '顔は顔', 'どちらの顔']) {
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
  const hits = { ['e' + START]: new Set(), e1144: new Set(), e238: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`truth=${f.truth || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e1144.size === 0 || ![...before.hits.e1144].every(s => !isThen(s))) {
  throw new Error(`e1144 states before mismatch: ${[...before.hits.e1144]}`);
}
if (![...before.hits.e238].some(isThen) || ![...before.hits.e238].some(s => !isThen(s))) {
  throw new Error(`e238 states before mismatch: ${[...before.hits.e238]}`);
}

g.scenes.find(x => x.id === 'e1144').jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日「教師の顔で、済ませてました」と言ったことも、今日「本音のあなたを認めましたわ」と言われたことも、本音を認められたからと教師の顔を捨てていつも本音でいなければならない条件にする手にも、あの日の教師の顔を偽物として切り捨てる手にもせず、彼女が自分の言葉で「教師の顔も、あなたの顔ですわ」「顔は顔、本音は本音」と言えるよう、どちらの顔も俺の顔のまま持っていくための手だった。セレナは小さな鍵を握り直した。', jump: 'e238' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(s => !isThen(s))) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e238].some(isThen) || ![...after.hits.e238].some(s => !isThen(s))) {
  throw new Error(`e238 merge mismatch: ${[...after.hits.e238]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e238').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1144').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e238 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e1144->e${START}, merge e238; e1144 states=${[...before.hits.e1144].join(' ')}; ends=${[...after.endsReached].join(',')}`);
