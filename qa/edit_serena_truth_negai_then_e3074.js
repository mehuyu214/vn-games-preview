// W2 質的改善：セレナ編 e1129 truth then 経路の回収台詞
// 「あの日、認められたいと言ってくださいました。今日、
// 認めましたわ。その言葉が、今日の判定になりましたわ」
// への履行欠落解消。認められたことを願いが叶ったこと・
// もう認められたいと言わなくて済むことにして願いを
// 終わらせるのでも、願いが正しかった証明にするのでも
// なく、願いは願い・判定は判定のまま持っていく選び直し
// e3074 以降をこの経路だけに挿入し、共通場面 e238 へ接続。
// 診断（2026-12-29 10:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1129 truth then 経路
// e1130-e1138 は回収台詞9ノードのみで共通場面 e238 へ
// 直行していた。分岐直前の e1408-e1436 は判定を勝ち負け・
// 賞品にせず正面で受ける軸、元の選択場面 e2295-e2313 は
// 本音を合格の判定・試される資格にしない軸、e2862 以降は
// 支えるを務めにしない軸、合流直後の e1957 以降はアランの
// 記憶を証明にしない軸であるのに対し、ここでは認められた
// こと——願いが叶ったことにして願いを終わらせるのでも、
// 願いの正しさの証明にするのでもない——という願いと判定の
// 帰属の軸が別であることを現行テキストで確認した（新規
// フレーズ「叶ったこと」「願いは願い」「認められたいまま」
// 「言わなくて済」はセレナ編に未使用）。
// 対応：e1138 の jump を e238 から新規場面へ付け替え、この
// 経路だけに挿入した（e1129 の branch 自体は不変。else 経路
// は e1144 から従来どおり e238 へ合流）。認められたらもう
// 認められたいと言わなくて済むと思っていた誘惑を退け、
// 認めるのは彼女の言葉・認められたいは俺の言葉のまま残すと
// 選び直す。地の文で願いと判定をそのままに e238 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1138 へ到達する状態が
// truth>=1 のみ・e238 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e238 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、認められたいと言ってくださいました。今日、認めましたわ。その言葉が、今日の判定になりましたわ」——そう言われた直後、俺は願いが叶ったことにしようとした。認められたのだから、もう認められたいと言わなくて済む。願いは終わりで、今日はその終わりの日なのだと。'],
  ['悠太', '願いが叶ったと'],
  ['悠太', '言いたいです'],
  ['セレナ', '叶ったから、'],
  ['セレナ', '終わりですの？'],
  ['悠太', '認められたら、'],
  ['悠太', 'もう認められ'],
  ['悠太', 'たいと言わなく'],
  ['悠太', 'て済むと思って'],
  ['悠太', 'いました'],
  ['セレナ', '認めるのは、'],
  ['セレナ', '私の言葉ですわ'],
  ['悠太', '認められたいは'],
  ['悠太', '俺の言葉のまま'],
  ['悠太', '残します'],
  ['セレナ', '願いは願い、'],
  ['セレナ', '判定は判定'],
  ['悠太', 'ですね。叶った'],
  ['悠太', 'ことにしません'],
];
const START = 3074;

const br = g.scenes.find(x => x.id === 'e1129');
if (!br || !br.branch || br.branch.flag !== 'truth' || br.branch.min !== 1 ||
    br.branch.then !== 'e1130' || br.branch.else !== 'e1139') {
  throw new Error(`e1129 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1138');
if (!tail || tail.name !== 'セレナ' || tail.text !== 'なりましたわ。' || tail.jump !== 'e238') {
  throw new Error(`e1138 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'e1138,e1144') {
  throw new Error(`e238 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1436', '判定を勝ち負けにも賞品にもせず'],
  ['e238', '妥当だ。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['叶ったこと', '願いは願い', '認められたいまま', '言わなくて済']) {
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
  const hits = { ['e' + START]: new Set(), e1138: new Set(), e238: new Set() };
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
if (before.hits.e1138.size === 0 || ![...before.hits.e1138].every(isThen)) {
  throw new Error(`e1138 states before mismatch: ${[...before.hits.e1138]}`);
}
if (![...before.hits.e238].some(isThen) || ![...before.hits.e238].some(s => !isThen(s))) {
  throw new Error(`e238 states before mismatch: ${[...before.hits.e238]}`);
}

g.scenes.find(x => x.id === 'e1138').jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日「認められたいんです、俺は」と言ったことも、今日「認めましたわ。その言葉が、今日の判定になりましたわ」と言われたことも、認められたからと願いが叶ったことにして認められたいままの言葉を終わらせる手にも、願いが正しかった証明にする手にもせず、彼女が自分の言葉で「認めるのは、私の言葉ですわ」「願いは願い、判定は判定」と言えるよう、願いは願い・判定は判定のまま持っていくための手だった。セレナは小さな鍵を握り直した。', jump: 'e238' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isThen)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e238].some(isThen) || ![...after.hits.e238].some(s => !isThen(s))) {
  throw new Error(`e238 merge mismatch: ${[...after.hits.e238]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e238').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1138').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e238 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e1138->e${START}, merge e238; e1138 states=${[...before.hits.e1138].join(' ')}; ends=${[...after.endsReached].join(',')}`);
