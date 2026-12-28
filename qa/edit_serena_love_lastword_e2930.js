// W2 質的改善：セレナ編 e1020 love then 経路の回収台詞
// 「先生の言葉は、届いておりました。途中までは。最後の
// 言葉が、聞きたかったですわ」への履行欠落解消。最後の
// 言葉を今夜言わせなければならない宿題にも、聞きたかった
// ことを聞く権利にもせず、言いたい日の言葉として受け取る
// 選び直し e2930 以降をこの経路だけに挿入し、共通場面
// e276 へ接続。
// 診断（2026-12-29 02:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1020 love then 経路
// e1021-e1027 は回収台詞7ノードのみで共通場面 e276 へ直行
// していた。分岐直前の e1534-e1565 は途中を合格・未完成に
// せず補いにも逃げにもしない軸、共通場面 e276 以降は
// 「言えなかった」の答えを最初の日にしない軸、else 経路
// e1028-e1034 は届かなかった分への感謝の軸であるのに対し、
// ここでは「最後の言葉が、聞きたかったですわ」の扱い——
// 聞きたかったことが今夜言わせる宿題や聞く権利になるので
// はない——という軸が別であることを現行テキストで確認した
// （新規フレーズ「宿題」「聞く権利」「言いたい日」はセレナ編
// に未使用）。
// 対応：e1027 の jump を e276 から新規場面へ付け替え、この
// 経路だけに挿入した（e1020 の branch 自体は不変。else 経路
// は e1034 から従来どおり e276 へ合流）。新規場面では悠太が
// 「最後の言葉を今夜聞かせてください」と受け取り、セレナが
// 「聞きたかったは、宿題じゃありませんわ」と小さく衝突する。
// 悠太は今夜言わせるのが役目だと思っていたと認め、セレナの
// 「最後の言葉は、私の言葉ですわ」「言いたい日に、言います
// わ」へ「聞きたかったを聞く権利にしません」「最後の言葉は
// 言いたい日の言葉で受けます」と選び直し、セレナは「じゃあ、
// 今夜はここまでですわ」と受ける。地の文で最後の言葉を宿題
// にも聞く権利にもせず e276 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1027 へ到達する状態が
// love>=1 のみ・e276 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e276 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「先生の言葉は、届いておりました。途中までは。最後の言葉が、聞きたかったですわ」——セレナはそう言った。聞きたかった、という言葉が今夜の前に立っていた。'],
  ['悠太', '最後の言葉を'], ['悠太', '今夜、聞かせて'],
  ['悠太', 'ください'],
  ['セレナ', '聞きたかったは、', 'sad'], ['セレナ', '宿題じゃ', 'sad'],
  ['セレナ', 'ありませんわ', 'sad'],
  ['悠太', '聞きたかったと'], ['悠太', '言われたら、'],
  ['悠太', '今夜言わなきゃと'], ['悠太', '思っていました'],
  ['悠太', '言わせるのが'], ['悠太', '役目だと'],
  ['セレナ', '最後の言葉は、', 'sad'], ['セレナ', '私の言葉ですわ', 'sad'],
  ['セレナ', '言いたい日に、', 'sad'], ['セレナ', '言いますわ', 'sad'],
  ['悠太', '聞きたかったを'], ['悠太', '聞く権利に'],
  ['悠太', 'しません'],
  ['悠太', '最後の言葉は'], ['悠太', '言いたい日の'],
  ['悠太', '言葉で受けます'],
];
const TAIL = [
  ['セレナ', 'じゃあ、今夜は', 'smile'], ['セレナ', 'ここまでですわ', 'smile'],
  ['悠太', 'はい。今夜の'], ['悠太', '言葉で'],
  ['悠太', '向き合います'],
];
const START = 2930;

const br = g.scenes.find(x => x.id === 'e1020');
if (!br || !br.branch || br.branch.flag !== 'love' || br.branch.min !== 1 ||
    br.branch.then !== 'e1021' || br.branch.else !== 'e1028') {
  throw new Error(`e1020 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1027');
if (!tail || tail.name !== 'セレナ' || tail.text !== 'ですわ。' || tail.jump !== 'e276') {
  throw new Error(`e1027 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e276').slice().sort();
if (predsBefore.join(',') !== 'e1027,e1034') {
  throw new Error(`e276 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1565', '途中を未完成にしない'],
  ['e1566', '最後の言葉が出なかったことの答えではない'],
  ['e1034', 'ございました'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['宿題', '聞く権利', '言いたい日']) {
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
  const hits = { ['e' + START]: new Set(), e1027: new Set(), e276: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`love=${f.love || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e1027.size === 0 || ![...before.hits.e1027].every(isThen)) {
  throw new Error(`e1027 states before mismatch: ${[...before.hits.e1027]}`);
}
if (![...before.hits.e276].some(isThen) || ![...before.hits.e276].some(s => !isThen(s))) {
  throw new Error(`e276 states before mismatch: ${[...before.hits.e276]}`);
}

g.scenes.find(x => x.id === 'e1027').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '言葉が途中まで届いたことも、彼女が自分の言葉で「最後の言葉が、聞きたかったですわ」と言えることも、「最後の言葉を今夜聞かせてください」と今夜言わせなければならない宿題にせず、聞きたかったことを聞く権利として受けもせず、彼女が自分の言葉で「最後の言葉は、私の言葉ですわ」「言いたい日に、言いますわ」と言えるよう、聞きたかったを聞く権利にせず、最後の言葉は言いたい日の言葉で受けるための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e276' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isThen)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e276].some(isThen) || ![...after.hits.e276].some(s => !isThen(s))) {
  throw new Error(`e276 merge mismatch: ${[...after.hits.e276]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e276').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1027').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e276 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1027->e${START}, merge e276; e1027 states=${[...before.hits.e1027].join(' ')}; ends=${[...after.endsReached].join(',')}`);
