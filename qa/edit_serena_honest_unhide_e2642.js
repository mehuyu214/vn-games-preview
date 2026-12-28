// W2 質的改善：セレナ編 e905 honest then 経路の回収台詞
// 「最初の日、なぜ隠すのかと聞いてくれた。あの正直さが、
// わたくしの嘘をほどいたの。」への履行欠落解消。
// 「ほどいた」を、ほどけたからもう隠してはいけない条件にも、
// 聞いたことをいつも聞き出してよい許可にもせず、隠す日も
// 彼女のまま受け取る選び直し e2642 以降をこの経路だけに
// 挿入し、e1235 へ接続。
// 診断（2026-12-28 10:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。前ラン候補のセレナ編
// e905 honest then 経路 e906-e911 は回収台詞6ノードのみで
// 合流点 e1235 へ直行していた。分岐直前の e1731-e1754 は最初の日を
// 手柄・今夜の答えにしない軸、合流直後の e1235 以降は明日の判定への
// 怖さ・教師の言葉でなく自分の言葉で向き合う軸、e1035 honest 回収の
// 既存場面はほどけたことを言えたはずの証拠・言えなかったことの
// 取り消しにしない軸であるのに対し、ここでは「ほどいた」ことの
// 扱い——ほどけたことが今後隠してはならない条件になるのでも、
// 聞いたことが聞き出す許可になるのでもない——という隠すことの
// 帰属の軸が別であることを現行テキストで確認した
// （新規フレーズはセレナ編に未使用）。
// 対応：e911 の jump を e1235 から新規場面へ付け替え、この経路
// だけに挿入した（e905 の branch 自体は不変。else 経路は
// e917 から従来どおり e1235 へ合流）。新規場面では悠太が
// 「じゃあ、もう隠さないでください」と受け取り、セレナが
// 「ほどけたら、隠してはいけませんの？」と小さく衝突する。
// 悠太はほどいたから聞き出せると思ったと認め、セレナの
// 「隠す日も、わたくしですわ」へ「聞くことは許可じゃありません」
// と選び直し、セレナは「じゃあ、隠す日もわたくしのままですわね」
// と受ける。地の文でほどいたことを条件にも許可にもせず
// e1235 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e911 へ到達する状態が
// honest>=1 のみ・e1235 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1235 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「最初の日、なぜ隠すのかと聞いてくれた。あの正直さが、わたくしの嘘をほどいたの。」——セレナはそう言った。聞いた日と、ほどけた嘘が、並んでいた。'],
  ['悠太', 'じゃあ、もう'], ['悠太', '隠さないで'], ['悠太', 'ください'],
  ['セレナ', 'ほどけたら、', 'sad'], ['セレナ', '隠しては', 'sad'],
  ['セレナ', 'いけませんの？', 'sad'],
  ['悠太', 'ほどいたから、'], ['悠太', '聞き出せると'], ['悠太', '思いました'],
  ['セレナ', '隠す日も、', 'sad'], ['セレナ', 'わたくしですわ', 'sad'],
  ['悠太', '聞くことは'], ['悠太', '許可じゃ'], ['悠太', 'ありません'],
];
const TAIL = [
  ['セレナ', 'じゃあ、隠す日も', 'smile'], ['セレナ', 'わたくしのまま', 'smile'],
  ['セレナ', 'ですわね', 'smile'],
  ['悠太', 'はい。ほどけた'], ['悠太', 'ことも、'], ['悠太', 'そのままです'],
  ['セレナ', 'ええ、今夜は', 'smile'], ['セレナ', '隠しませんわ', 'smile'],
];
const START = 2642;

const br = g.scenes.find(x => x.id === 'e905');
if (!br || !br.branch || br.branch.flag !== 'honest' || br.branch.min !== 1 ||
    br.branch.then !== 'e906' || br.branch.else !== 'e912') {
  throw new Error(`e905 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e911');
if (!tail || tail.name !== 'セレナ' || tail.text !== '嘘をほどいたの。' || tail.jump !== 'e1235') {
  throw new Error(`e911 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'e911,e917') {
  throw new Error(`e1235 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e906', '最初の日、なぜ'], ['e909', 'あの正直さが、'],
  ['e1754', '最初の日を今夜の答えにしない'],
  ['e1235', '明日の判定が、頭の中で鳴り続けていた'],
  ['e2516', '言えたはずの証拠にも'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['隠さないで', 'いけませんの', '聞き出せると', '隠す日も', '許可じゃ', 'わたくしのまま', '隠しませんわ']) {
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
  const hits = { ['e' + START]: new Set(), e911: new Set(), e1235: new Set() };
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
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e911.size === 0 || ![...before.hits.e911].every(isTarget)) {
  throw new Error(`e911 states before mismatch: ${[...before.hits.e911]}`);
}
if (![...before.hits.e1235].some(isTarget) || ![...before.hits.e1235].some(s => !isTarget(s))) {
  throw new Error(`e1235 states before mismatch: ${[...before.hits.e1235]}`);
}

g.scenes.find(x => x.id === 'e911').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '最初の日に、なぜ隠すのかと聞いたことも、「あの正直さが、わたくしの嘘をほどいたの」をほどけたからもう隠してはいけない条件にも、聞いたことをいつも聞き出してよい許可にも、「じゃあ、もう隠さないでください」と今夜を閉じる手にもせず、彼女が自分の言葉で「隠す日も、わたくしですわ」と言えるよう、隠す日も彼女のまま受け取るための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e1235' });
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
const expected = predsBefore.filter(id => id !== 'e911').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1235 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e911->e${START}, merge e1235; e911 states=${[...before.hits.e911].join(' ')}; ends=${[...after.endsReached].join(',')}`);
