// W2 質的改善：セレナ編 e905 honest else 経路の回収台詞
// 「最初の日、何も見なかったことにしてくれた。あの優しい嘘が、
// わたくしを守ってくれたの。」への履行欠落解消。
// 守ってくれた嘘を、守れたから正解だったことにも、これからも
// 見ない約束にもせず、嘘は嘘のまま、守られた日もそのままに、
// 今夜は見て聞く選び直し e2666 以降をこの経路だけに挿入し、
// e1235 へ接続。
// 診断（2026-12-28 11:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ラン候補のセレナ編
// e905 honest else 経路 e912-e917 は回収台詞6ノードのみで
// 合流点 e1235 へ直行していた。分岐直前の e1731-e1754 は最初の日を
// 手柄・今夜の答えにしない軸、合流直後の e1235 以降は明日の判定への
// 怖さ・教師の言葉でなく自分の言葉で向き合う軸、then 経路
// e2642-e2665 はほどいたことを隠してはいけない条件・聞き出す許可に
// しない軸、既存の優しい嘘回収（e2460/e2487、e2517/e2540）は
// 守られた日を弱かった証拠・言えるはずだった条件・優しさの証明に
// しない軸であるのに対し、ここでは「守ってくれた」嘘の評価——
// 守れたことが嘘を正解に変えるのでも、見なかったことが今後も
// 見ない約束になるのでもない——という軸が別であることを現行
// テキストで確認した（新規フレーズはセレナ編に未使用）。
// 対応：e917 の jump を e1235 から新規場面へ付け替え、この経路
// だけに挿入した（e905 の branch 自体は不変。then 経路は
// e2665 から従来どおり e1235 へ合流）。新規場面では悠太が
// 「じゃあ、あの嘘は正解でしたね」と受け取り、セレナが
// 「守れたら、嘘は正解ですの？」と小さく衝突する。悠太は守れた
// から褒めたくなったと認め、セレナの「嘘は、嘘ですわ。守られた
// 日もありますわ」へ「嘘を正解にしません。見ない約束にもしません」
// と選び直し、セレナは「じゃあ、今夜は見て、聞いてくださいませ」
// と受ける。地の文で守ってくれた嘘を正解にも見ない約束にもせず
// e1235 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e917 へ到達する状態が
// honest=0 のみ・e1235 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1235 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「最初の日、何も見なかったことにしてくれた。あの優しい嘘が、わたくしを守ってくれたの。」——セレナはそう言った。見なかった日と、守ってくれた嘘が、並んでいた。'],
  ['悠太', 'じゃあ、あの嘘は'], ['悠太', '正解でしたね'],
  ['セレナ', '守れたら、', 'sad'], ['セレナ', '嘘は正解', 'sad'],
  ['セレナ', 'ですの？', 'sad'],
  ['悠太', '守れたから、'], ['悠太', '褒めたく'], ['悠太', 'なりました'],
  ['セレナ', '嘘は、嘘ですわ', 'sad'], ['セレナ', '守られた日も', 'sad'],
  ['セレナ', 'ありますわ', 'sad'],
  ['悠太', '嘘を正解に'], ['悠太', 'しません'],
  ['悠太', '見ない約束にも'], ['悠太', 'しません'],
];
const TAIL = [
  ['セレナ', 'じゃあ、今夜は', 'smile'], ['セレナ', '見て、聞いて', 'smile'],
  ['セレナ', 'くださいませ', 'smile'],
  ['悠太', 'はい。守られた'], ['悠太', '日も、そのまま'], ['悠太', 'です'],
  ['セレナ', 'ええ、今夜は', 'smile'], ['セレナ', '本当ですわ', 'smile'],
];
const START = 2666;

const br = g.scenes.find(x => x.id === 'e905');
if (!br || !br.branch || br.branch.flag !== 'honest' || br.branch.min !== 1 ||
    br.branch.then !== 'e906' || br.branch.else !== 'e912') {
  throw new Error(`e905 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e917');
if (!tail || tail.name !== 'セレナ' || tail.text !== '守ってくれたの。' || tail.jump !== 'e1235') {
  throw new Error(`e917 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e1235').slice().sort();
if (predsBefore.join(',') !== 'e2665,e917') {
  throw new Error(`e1235 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e912', '最初の日、何も'], ['e915', 'あの優しい嘘が、'],
  ['e1754', '最初の日を今夜の答えにしない'],
  ['e1235', '明日の判定が、頭の中で鳴り続けていた'],
  ['e2665', '隠す日も彼女のまま受け取る'],
  ['e2487', '守られた日を弱かった私の証拠にも'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['正解でしたね', '嘘は正解', '褒めたく', '嘘は、嘘ですわ', '見ない約束', '見て、聞いて', '今夜は本当ですわ']) {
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
  const hits = { ['e' + START]: new Set(), e917: new Set(), e1235: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`honest=${f.honest || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) === 0;
const before = explore();
if (before.hits.e917.size === 0 || ![...before.hits.e917].every(isTarget)) {
  throw new Error(`e917 states before mismatch: ${[...before.hits.e917]}`);
}
if (![...before.hits.e1235].some(isTarget) || ![...before.hits.e1235].some(s => !isTarget(s))) {
  throw new Error(`e1235 states before mismatch: ${[...before.hits.e1235]}`);
}

g.scenes.find(x => x.id === 'e917').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '最初の日に、何も見なかったことにしたことも、「あの優しい嘘が、わたくしを守ってくれたの」を守れたから正解だったことにも、「じゃあ、あの嘘は正解でしたね」と褒めて閉じる手にも、これからも見ない約束にもせず、彼女が自分の言葉で「嘘は、嘘ですわ。守られた日もありますわ」と言えるよう、嘘は嘘のまま、守られた日もそのままに、今夜は見て聞くための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e1235' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1235].some(isTarget) || ![...after.hits.e1235].some(s => !isTarget(s))) {
  throw new Error(`e1235 merge mismatch: ${[...after.hits.e1235]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1235').slice().sort();
const expected = predsBefore.filter(id => id !== 'e917').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1235 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e917->e${START}, merge e1235; e917 states=${[...before.hits.e917].join(' ')}; ends=${[...after.endsReached].join(',')}`);
