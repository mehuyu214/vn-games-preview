// W2 質的改善：セレナ編 e918 accept else 経路の回収台詞
// 「あの日、最初は断られましたわ。教師の立場では、無理だと。
// それでも、一回だけと、手を差し伸べてくださった。」への
// 履行欠落解消。
// 「一回だけ」と手を差し伸べたことを、頼める回数の上限にも、
// 頼むたび減っていく貸しにもせず、また頼む日もそのまま
// 聞く選び直し e2716 以降をこの経路だけに挿入し、e1347 へ接続。
// 診断（2026-12-28 13:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e918 accept else 経路
// e928-e935 は回収台詞8ノードのみで共通場面 e1347 へ直行
// していた。分岐直前の e1676-e1714 は引き受けをここまでの
// 手柄・成果にしない軸、合流直後の e1347 以降は謝罪を認めて
// もらう答案にも教師の顔の後ろに隠れる逃げにもしない軸、
// 元の選択場面の e2191-e2216 は「一回だけ」を立場を守る
// 言い訳・盾にせず意思で隣に立つ軸、then 経路 e2691-e2715 は
// 「ピンチだから」と言った言葉を期限付きにしない軸であるの
// に対し、ここでは「一回だけ」という回数の扱い——一回と
// 言ったことが、これから頼める回数の上限や、頼むたび減る
// 貸しになるのではない——という軸が別であることを現行
// テキストで確認した（新規フレーズはセレナ編に未使用）。
// 対応：e935 の jump を e1347 から新規場面へ付け替え、この
// 経路だけに挿入した（e918 の branch 自体は不変。then 経路は
// e2715 から従来どおり e1347 へ合流）。新規場面では悠太が
// 「一回だけ、でしたね」と受け取り、セレナが「一回で、
// 終わりですの？　もう、手は出ませんの？」と小さく衝突する。
// 悠太は回数を数えて済むと思っていたと認め、セレナの
// 「数える手は怖いですわ。頼むたび減りますの？」へ「一回を
// 上限にしません。手は数えません」と選び直し、セレナは
// 「じゃあ、また頼んでもよいのですわね」と受ける。地の文で
// 一回だけと差し伸べた手を回数の上限にも貸しにもせず
// e1347 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e935 へ到達する状態が
// accept=0 のみ・e1347 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1347 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、最初は断られましたわ。教師の立場では、無理だと。それでも、一回だけと、手を差し伸べてくださった。」——セレナはそう言った。断った日と、手を差し伸べた日が、並んでいた。'],
  ['悠太', '一回だけ、'], ['悠太', 'でしたね'],
  ['セレナ', '一回で、', 'sad'], ['セレナ', '終わりですの？', 'sad'],
  ['セレナ', 'もう、手は', 'sad'], ['セレナ', '出ませんの？', 'sad'],
  ['悠太', '回数を数えて'], ['悠太', '済むと'],
  ['悠太', '思ってました'],
  ['セレナ', '数える手は', 'sad'], ['セレナ', '怖いですわ', 'sad'],
  ['セレナ', '頼むたび', 'sad'], ['セレナ', '減りますの？', 'sad'],
  ['悠太', '一回を上限に'], ['悠太', 'しません'],
  ['悠太', '手は数えません'],
];
const TAIL = [
  ['セレナ', 'じゃあ、また', 'smile'], ['セレナ', '頼んでも', 'smile'],
  ['セレナ', 'よいのですわね', 'smile'],
  ['悠太', 'はい。何回でも、'], ['悠太', '聞きます'],
  ['セレナ', 'ええ、聞いてね', 'smile'],
];
const START = 2716;

const br = g.scenes.find(x => x.id === 'e918');
if (!br || !br.branch || br.branch.flag !== 'accept' || br.branch.min !== 1 ||
    br.branch.then !== 'e919' || br.branch.else !== 'e928') {
  throw new Error(`e918 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e935');
if (!tail || tail.name !== 'セレナ' || tail.text !== 'くださった。' || tail.jump !== 'e1347') {
  throw new Error(`e935 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e1347').slice().sort();
if (predsBefore.join(',') !== 'e2715,e935') {
  throw new Error(`e1347 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e929', '断られましたわ。'], ['e933', '一回だけと、'],
  ['e1714', '一回だけと、手を差し伸べてくださった'],
  ['e1347', '彼女の謝罪が、まだ空気に残っていた'],
  ['e2191', '盾の向こうから手を出しただけだった'],
  ['e2715', '期限付きにもせず'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['一回で、終わり', '手は出ません', '回数を数えて', '数える手は', '頼むたび', '減りますの', '上限にしません', '手は数えません', '何回でも', 'また頼んでも']) {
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
  const hits = { ['e' + START]: new Set(), e935: new Set(), e1347: new Set() };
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
const isTarget = s => parseInt(s.split('=')[1], 10) === 0;
const before = explore();
if (before.hits.e935.size === 0 || ![...before.hits.e935].every(isTarget)) {
  throw new Error(`e935 states before mismatch: ${[...before.hits.e935]}`);
}
if (![...before.hits.e1347].some(isTarget) || ![...before.hits.e1347].some(s => !isTarget(s))) {
  throw new Error(`e1347 states before mismatch: ${[...before.hits.e1347]}`);
}

g.scenes.find(x => x.id === 'e935').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日、最初は断って「一回だけ」と手を差し伸べたことも、「一回だけと、手を差し伸べてくださった」と彼女が言えることも、「一回だけ、でしたね」と回数を数えて頼める日を減らす手にも、一回だったから特別だったという証明にもせず、彼女が自分の言葉で「また頼んでもよいのですわね」と言えるよう、一回だけと言ったことを回数の上限にも、頼むたび減る貸しにもせず、また頼む日もそのまま聞くための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e1347' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1347].some(isTarget) || ![...after.hits.e1347].some(s => !isTarget(s))) {
  throw new Error(`e1347 merge mismatch: ${[...after.hits.e1347]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1347').slice().sort();
const expected = predsBefore.filter(id => id !== 'e935').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1347 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e935->e${START}, merge e1347; e935 states=${[...before.hits.e935].join(' ')}; ends=${[...after.endsReached].join(',')}`);
