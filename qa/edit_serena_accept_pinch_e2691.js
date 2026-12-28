// W2 質的改善：セレナ編 e918 accept then 経路の回収台詞
// 「あの日、やりましょうと言ってくださった。生徒のピンチ
// だからと。あの言葉が、わたくしをここまで連れて来たの
// ですわ。」への履行欠落解消。
// 「生徒のピンチだから」と言った言葉を、ピンチの間だけの
// 期限付きの言葉にも、ピンチだったから本物だった証明にも
// せず、ピンチが過ぎた後も彼女の言葉として聞く選び直し
// e2691 以降をこの経路だけに挿入し、e1347 へ接続。
// 診断（2026-12-28 12:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。全作品の回収分岐を再走査したところ、7ノード以下で
// 合流点へ直行する回収経路は残っておらず、全回収分岐に
// 選び直し場面が挿入済みだった。そこで回収台詞の直後に
// 共通場面へ直行し、経路固有の受け取りが無い経路を照合し、
// セレナ編 e918 accept then 経路 e919-e927（回収台詞9ノード
// のみで共通場面 e1347 へ直行）を対象にした。分岐直前の
// e1676-e1714 は引き受けをここまでの手柄・成果にしない軸、
// 合流直後の e1347 以降は謝罪を認めてもらう答案にも教師の
// 顔の後ろに隠れる逃げにもしない軸、元の選択場面の
// e2112-e2133 は「生徒のピンチですから」を義務・恩の借りに
// せず自分の意思で隣に立つ軸であるのに対し、ここでは
// 「ピンチだから」と言った言葉の期限——ピンチが過ぎれば
// 言葉も終わるのか、過ぎた今も連れて来たと言えるのは彼女
// 自身であること——という軸が別であることを現行テキストで
// 確認した（新規フレーズはセレナ編に未使用）。
// 対応：e927 の jump を e1347 から新規場面へ付け替え、この
// 経路だけに挿入した（e918 の branch 自体は不変。else 経路は
// e935 から従来どおり e1347 へ合流）。新規場面では悠太が
// 「ピンチは過ぎましたね」と受け取り、セレナが「過ぎたら、
// 言葉も終わりですの？」と小さく衝突する。悠太は過ぎたなら
// もう大丈夫だと言いたくなったと認め、セレナの「ピンチの
// 間だけですの？　連れて来たのはわたくしですわ」へ「期限に
// しません。過ぎた後も、聞きます」と選び直し、セレナは
// 「じゃあ、過ぎた後も、ここにいますわ」と受ける。地の文で
// ピンチだからと言った言葉を期限付きにも本物の証明にもせず
// e1347 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e927 へ到達する状態が
// accept=1 のみ・e1347 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1347 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、やりましょうと言ってくださった。生徒のピンチだからと。あの言葉が、わたくしをここまで連れて来たのですわ。」——セレナはそう言った。ピンチだった日と、ここまで来た今日が、並んでいた。'],
  ['悠太', 'ピンチは'], ['悠太', '過ぎましたね'],
  ['セレナ', '過ぎたら、', 'sad'], ['セレナ', '言葉も', 'sad'],
  ['セレナ', '終わりですの？', 'sad'],
  ['悠太', '過ぎたなら、'], ['悠太', 'もう大丈夫だと'],
  ['悠太', '言いたく'], ['悠太', 'なりました'],
  ['セレナ', 'ピンチの間だけ', 'sad'], ['セレナ', 'ですの？', 'sad'],
  ['セレナ', '連れて来たのは', 'sad'], ['セレナ', 'わたくしですわ', 'sad'],
  ['悠太', '期限にしません'], ['悠太', '過ぎた後も、'], ['悠太', '聞きます'],
];
const TAIL = [
  ['セレナ', 'じゃあ、過ぎた', 'smile'], ['セレナ', '後も、ここに', 'smile'],
  ['セレナ', 'いますわ', 'smile'],
  ['悠太', 'はい。ピンチじゃ'], ['悠太', 'なくても、'], ['悠太', 'ここです'],
  ['セレナ', 'ええ、ここですわ', 'smile'],
];
const START = 2691;

const br = g.scenes.find(x => x.id === 'e918');
if (!br || !br.branch || br.branch.flag !== 'accept' || br.branch.min !== 1 ||
    br.branch.then !== 'e919' || br.branch.else !== 'e928') {
  throw new Error(`e918 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e927');
if (!tail || tail.name !== 'セレナ' || tail.text !== '来たのですわ。' || tail.jump !== 'e1347') {
  throw new Error(`e927 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'e927,e935') {
  throw new Error(`e1347 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e922', '生徒のピンチ'], ['e924', 'あの言葉が、'],
  ['e1714', 'あの言葉が、わたくしをここまで連れて来たのですわ'],
  ['e1347', '彼女の謝罪が、まだ空気に残っていた'],
  ['e2133', '生徒のピンチだから受けることも'],
  ['e935', 'くださった。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['ピンチは過ぎ', '言葉も終わり', 'もう大丈夫だと', 'ピンチの間だけ', '連れて来たのは', '期限にしません', '過ぎた後も', 'ピンチじゃ']) {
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
  const hits = { ['e' + START]: new Set(), e927: new Set(), e1347: new Set() };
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
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e927.size === 0 || ![...before.hits.e927].every(isTarget)) {
  throw new Error(`e927 states before mismatch: ${[...before.hits.e927]}`);
}
if (![...before.hits.e1347].some(isTarget) || ![...before.hits.e1347].some(s => !isTarget(s))) {
  throw new Error(`e1347 states before mismatch: ${[...before.hits.e1347]}`);
}

g.scenes.find(x => x.id === 'e927').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日、「生徒のピンチだから」と言ってやりましょうと引き受けたことも、「あの言葉が、わたくしをここまで連れて来たのですわ」と彼女が言えることも、「ピンチは過ぎましたね」と過ぎたことで言葉まで終わりにする手にも、ピンチだったから本物だったという証明にもせず、彼女が自分の言葉で「連れて来たのはわたくしですわ」と言えるよう、ピンチだからと言った言葉を期限付きにもせず、過ぎた後も彼女の言葉として聞くための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e1347' });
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
const expected = predsBefore.filter(id => id !== 'e927').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1347 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e927->e${START}, merge e1347; e927 states=${[...before.hits.e927].join(' ')}; ends=${[...after.endsReached].join(',')}`);
