// W2 質的改善：セレナ編 e936 serious else 経路の回収台詞
// 「あの日、演技ですよと笑って流されました。あの笑顔が、
// ずっと胸に残って。だから今、本当のことを」への履行欠落解消。
// 笑って流した日を謝って消して今夜を楽にすることにも、彼女の
// 胸に残った笑顔への返済として「本当のこと」を言うことにも
// せず、笑った日も今の言葉もそのまま受け取る選び直し
// e2827 以降をこの経路だけに挿入し、共通場面 e1377 へ接続。
// 診断（2026-12-28 20:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e936 serious else 経路
// e944-e950 は回収台詞7ノードのみで共通場面 e1377 へ直行
// していた。分岐直前の e1755-e1798 は本物を宣言の成果・
// 笑顔を本物の証拠にしない軸、then 経路 e2795-e2826 は
// あの日の本気を今夜の代わりにも聞かせてを催促にもしない軸、
// 共通場面 e1377 以降は告げることを合格の餌にせず黙ることを
// 寒さに隠れない軸であるのに対し、ここでは「あの笑顔が、
// ずっと胸に残って。だから今、本当のことを」の扱い——
// 笑った日を謝罪で消して今夜を楽にするのでも、胸に残った
// 笑顔への返済として本当のことを言うのでもない——という軸が
// 別であることを現行テキストで確認した（新規フレーズ
// 「返済」「清算」「今の本当」はセレナ編に未使用）。
// 対応：e950 の jump を e1377 から新規場面へ付け替え、この
// 経路だけに挿入した（e936 の branch 自体は不変。then 経路
// は e2826 から従来どおり e1377 へ合流）。新規場面では悠太が
// 「あの日、笑って流しました」と受け取り、セレナが「笑った
// 日を、なかったことにしたいの？」と小さく衝突する。悠太は
// 謝って消せば今夜は楽だと思い、胸に残った笑顔への返済に
// 本当のことを言おうとしていたと認め、セレナの「笑顔は、
// 借りじゃありませんわ」「本当のことは、返済じゃありませんわ」
// へ「笑った日を消す謝罪にもしません」「胸に残った笑顔への
// 返済にもせず、今の言葉で言います」と選び直し、セレナは
// 「じゃあ、今の本当を聞かせて」「だから今、聞かせてください」
// と受ける（e1377 の「聞かせてください、と言われて」とも接続）。
// 地の文で笑った日を消す謝罪にも胸に残った笑顔への返済にも
// せず e1377 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e950 へ到達する状態が
// serious=0 のみ・e1377 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1377 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、演技ですよと笑って流されました。あの笑顔が、ずっと胸に残って。だから今、本当のことを」——セレナはそう言った。笑った日のことが、今夜の前に立っていた。'],
  ['悠太', 'あの日、笑って'], ['悠太', '流しました'],
  ['セレナ', '笑った日を、', 'sad'], ['セレナ', 'なかったことに', 'sad'],
  ['セレナ', 'したいの？', 'sad'],
  ['悠太', '謝って消せば'], ['悠太', '今夜は楽だと'],
  ['悠太', '思っていました'],
  ['悠太', '胸に残った'], ['悠太', '笑顔への返済に'],
  ['悠太', '本当のことを'], ['悠太', '言おうとして'],
  ['セレナ', '笑顔は、', 'sad'], ['セレナ', '借りじゃ', 'sad'],
  ['セレナ', 'ありませんわ', 'sad'],
  ['セレナ', '本当のことは、', 'sad'], ['セレナ', '返済じゃ', 'sad'],
  ['セレナ', 'ありませんわ', 'sad'],
  ['悠太', '笑った日を'], ['悠太', '消す謝罪にも'],
  ['悠太', 'しません'],
  ['悠太', '胸に残った'], ['悠太', '笑顔への返済にも'],
  ['悠太', 'せず、今の'], ['悠太', '言葉で言います'],
];
const TAIL = [
  ['セレナ', 'じゃあ、今の', 'smile'], ['セレナ', '本当を聞かせて', 'smile'],
  ['悠太', 'はい。今の'], ['悠太', '言葉で'],
  ['悠太', '向き合います'],
  ['セレナ', 'だから今、', 'smile'], ['セレナ', '聞かせて', 'smile'],
  ['セレナ', 'ください', 'smile'],
];
const START = 2827;

const br = g.scenes.find(x => x.id === 'e936');
if (!br || !br.branch || br.branch.flag !== 'serious' || br.branch.min !== 1 ||
    br.branch.then !== 'e937' || br.branch.else !== 'e944') {
  throw new Error(`e936 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e950');
if (!tail || tail.name !== 'セレナ' || tail.text !== '本当のことを。' || tail.jump !== 'e1377') {
  throw new Error(`e950 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'e2826,e950') {
  throw new Error(`e1377 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e950', '本当のことを'],
  ['e1798', '本物を宣言の成果にしない'],
  ['e1377', '言葉が喉で止まった'],
  ['e2826', '聞かせてを催促にもせず'],
  ['e943', '聞かせてください'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['返済', '清算', '今の本当', '謝って消']) {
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
  const hits = { ['e' + START]: new Set(), e950: new Set(), e1377: new Set() };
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
const isElse = s => parseInt(s.split('=')[1], 10) < 1;
const before = explore();
if (before.hits.e950.size === 0 || ![...before.hits.e950].every(isElse)) {
  throw new Error(`e950 states before mismatch: ${[...before.hits.e950]}`);
}
if (![...before.hits.e1377].some(s => !isElse(s)) || ![...before.hits.e1377].some(isElse)) {
  throw new Error(`e1377 states before mismatch: ${[...before.hits.e1377]}`);
}

g.scenes.find(x => x.id === 'e950').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日「演技ですよ」と笑って流したことも、彼女が自分の言葉で「あの笑顔が、ずっと胸に残って。だから今、本当のことを」と言えることも、「あの日、笑って流しました」と謝って消して今夜を楽にする手にも、胸に残った笑顔への返済として本当のことを言う手にもせず、彼女が自分の言葉で「じゃあ、今の本当を聞かせて」「だから今、聞かせてください」と言えるよう、笑った日を消す謝罪にも、胸に残った笑顔への返済にもせず、笑った日も今の言葉もそのまま受け取るための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e1377' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isElse)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1377].some(s => !isElse(s)) || ![...after.hits.e1377].some(isElse)) {
  throw new Error(`e1377 merge mismatch: ${[...after.hits.e1377]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1377').slice().sort();
const expected = predsBefore.filter(id => id !== 'e950').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1377 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e950->e${START}, merge e1377; e950 states=${[...before.hits.e950].join(' ')}; ends=${[...after.endsReached].join(',')}`);
