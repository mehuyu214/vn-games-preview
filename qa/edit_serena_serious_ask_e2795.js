// W2 質的改善：セレナ編 e936 serious then 経路の回収台詞
// 「あの日、本気ですと言ってくださった。演技のつもりが、
// 本物になりました。だから今、聞かせてください」への
// 履行欠落解消。
// あの日言った「本気です」を今夜の答えの代わり（言い済みの
// 答え）にも、彼女の「聞かせてください」を今夜すぐ答えを
// 出さなければならない催促にもせず、聞きたいと言えることも
// 答える日もそのまま受け取る選び直し e2795 以降をこの経路
// だけに挿入し、共通場面 e1377 へ接続。
// 診断（2026-12-28 19:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e936 serious 両経路は回収
// 台詞7ノードの後に共通場面 e1377 へ直行していた。分岐直前
// の e1755-e1798 は本物を宣言の成果・笑顔を本物の証拠に
// しない軸、共通場面 e1377 以降は告げることを合格の餌にせず
// 黙ることを寒さに隠れない軸、元の選択場面 e2263-e2278 は
// 宣言を拍手の判定・勝ちにしない軸であるのに対し、ここでは
// 「だから今、聞かせてください」の扱い——あの日言ったことが
// 今夜の答えの代わりになるのでも、聞かせてが催促になるのでも
// ない——という軸が別であることを現行テキストで確認した
// （新規フレーズはセレナ編に未使用）。
// 対応：e943 の jump を e1377 から新規場面へ付け替え、この
// 経路だけに挿入した（e936 の branch 自体は不変。else 経路
// は e950 から従来どおり e1377 へ合流）。新規場面では悠太が
// 「あの日、本気ですと言いました」と受け取り、セレナが
// 「言ったから、もう聞かなくていいの？」と小さく衝突する。
// 悠太は言ったことを今夜の代わりにし、「聞かせて」を催促
// みたいに受けて急いでいたと認め、セレナの「聞かせては、
// 催促じゃありませんわ」「答える日も、あなたのままですわ」
// へ「あの日の本気を今夜の代わりにしません」「聞かせて、を
// 催促にもせず今ここにいます」と選び直し、セレナは「じゃあ、
// 今夜の言葉を聞かせて」と受ける。地の文であの日の本気を
// 今夜の代わりにも聞かせてを催促にもせず e1377 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e943 へ到達する状態が
// serious=1 のみ・e1377 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1377 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、本気ですと言ってくださった。演技のつもりが、本物になりました。だから今、聞かせてください」——セレナはそう言った。あの日と、今が、同じ息の中にあった。'],
  ['悠太', 'あの日、'], ['悠太', '本気ですと'],
  ['悠太', '言いました'],
  ['セレナ', '言ったから、', 'sad'], ['セレナ', 'もう聞かなくて', 'sad'],
  ['セレナ', 'いいの？', 'sad'],
  ['悠太', '言ったことを'], ['悠太', '今夜の代わりに'],
  ['悠太', 'していました'],
  ['悠太', '聞かせて、を'], ['悠太', '催促みたいに'],
  ['悠太', '受けて、急いで'],
  ['セレナ', '聞かせては、', 'sad'], ['セレナ', '催促じゃ', 'sad'],
  ['セレナ', 'ありませんわ', 'sad'],
  ['セレナ', '答える日も、', 'sad'], ['セレナ', 'あなたのまま', 'sad'],
  ['セレナ', 'ですわ', 'sad'],
  ['悠太', 'あの日の本気を'], ['悠太', '今夜の代わりに'],
  ['悠太', 'しません'],
  ['悠太', '聞かせて、を'], ['悠太', '催促にもせず'],
  ['悠太', '今ここにいます'],
];
const TAIL = [
  ['セレナ', 'じゃあ、今夜の', 'smile'], ['セレナ', '言葉を聞かせて', 'smile'],
  ['悠太', 'はい。今夜の'], ['悠太', '言葉で'],
  ['悠太', '向き合います'],
  ['セレナ', 'ええ、聞かせてね', 'smile'],
];
const START = 2795;

const br = g.scenes.find(x => x.id === 'e936');
if (!br || !br.branch || br.branch.flag !== 'serious' || br.branch.min !== 1 ||
    br.branch.then !== 'e937' || br.branch.else !== 'e944') {
  throw new Error(`e936 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e943');
if (!tail || tail.name !== 'セレナ' || tail.text !== '聞かせてください。' || tail.jump !== 'e1377') {
  throw new Error(`e943 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e1377').slice().sort();
if (predsBefore.join(',') !== 'e943,e950') {
  throw new Error(`e1377 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e943', '聞かせてください'],
  ['e1798', '本物を宣言の成果にしない'],
  ['e1377', '言葉が喉で止まった'],
  ['e2278', '宣言で決められず'],
  ['e950', '本当のことを'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['催促', 'もう聞かなくて', '答える日', '聞かせてね', '今夜の代わり', '急いで']) {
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
  const hits = { ['e' + START]: new Set(), e943: new Set(), e1377: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`serious=${f.serious || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e943.size === 0 || ![...before.hits.e943].every(isTarget)) {
  throw new Error(`e943 states before mismatch: ${[...before.hits.e943]}`);
}
if (![...before.hits.e1377].some(isTarget) || ![...before.hits.e1377].some(s => !isTarget(s))) {
  throw new Error(`e1377 states before mismatch: ${[...before.hits.e1377]}`);
}

g.scenes.find(x => x.id === 'e943').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日「本気です」と言ったことも、彼女が自分の言葉で「だから今、聞かせてください」と言えることも、「あの日、本気ですと言いました」と言い済みの答えで今夜を閉じる手にも、「聞かせて」を催促みたいに受けて急いで答えを出す手にもせず、彼女が自分の言葉で「今夜の言葉を聞かせて」と言えるよう、あの日の本気を今夜の代わりにも、聞かせてを催促にもせず、聞きたいと言えることも答える日もそのまま受け取るための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e1377' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1377].some(isTarget) || ![...after.hits.e1377].some(s => !isTarget(s))) {
  throw new Error(`e1377 merge mismatch: ${[...after.hits.e1377]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1377').slice().sort();
const expected = predsBefore.filter(id => id !== 'e943').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1377 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e943->e${START}, merge e1377; e943 states=${[...before.hits.e943].join(' ')}; ends=${[...after.endsReached].join(',')}`);
