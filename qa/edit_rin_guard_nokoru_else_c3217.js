// W2 質的改善：凛編 c1261 guard else 経路の回収台詞
// 「あの日、研究室に残ってくれた。コーヒーの湯気、
// 作業、支えてた。だから今も、隣にいてほしいの」への履行欠落解消。
// 研究室に残って支えたことをいてくれた恩にせず、残れなかった・
// 支えられなかった日を見捨てたことにもせず、残る日も残れない日も
// 彼女の「隣にいてほしい」のまま受け取る選び直し c3217 以降を
// この経路だけに挿入し、c1659 へ接続。
// 診断（2026-12-27 19:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補 c1261 else 経路
// c1269-c1275 が回収台詞を言い切ったまま合流点 c1659 へ直行していた。
// 分岐直前の c2126-c2163 は守った・支えたことを勝ちの証拠／手柄の
// 分け前にしない軸、合流直後の c1659-c1685 は謝罪を奪わず英雄にも
// 正しさの後ろにも隠れない軸、then 経路 c3196-c3216 は守る側を
// 隣にいる資格にしない軸であるのに対し、ここでは「残って支えた」
// ことの扱い——残ったことがいてくれた恩になり、残れなかった日が
// 見捨てたことになるのではない——という恩と見捨ての軸が別である
// ことを現行テキストで確認した（新規フレーズは凛編に未使用）。
// 対応：c1275 の jump を c1659 から新規場面へ付け替え、この経路
// だけに挿入した（c1261 の branch 自体は不変。then 経路は c3216
// から従来どおり c1659 へ合流）。新規場面では悠太が「残って
// くれたんですね」と受け取り、凛が「残ったから隣にいていいの？」
// と小さく衝突する。悠太は残ったことがいてくれた恩だと思ったと
// 認め、凛の「残れなかったら見捨てたの？」へ「残る日も残れない
// 日も、恩にも見捨てにもしません。ほしい言葉はそのままです」と
// 選び直し、凛は「うん、支えても支えられなくても、隣にいて
// ほしいの」と受ける。地の文で恩・見捨てにせず c1659 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1275 へ到達する状態が
// guard=0 のみ・c1659 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1659 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの日、研究室に残ってくれた。コーヒーの湯気、作業、支えてた。だから今も、隣にいてほしいの」——凛さんはそう言った。湯気と、作業と、隣が、並んでいた。'],
  ['悠太', '残って'], ['悠太', 'くれたんですね'],
  ['凛', '残ったから', 'serious'], ['凛', '隣にいて', 'serious'],
  ['凛', 'いいの？', 'serious'],
  ['悠太', '残ったことが'], ['悠太', 'いてくれた'],
  ['悠太', '恩だと'], ['悠太', '思いました'],
  ['凛', '残れなかったら', 'sad'], ['凛', '見捨てたの？', 'sad'],
  ['悠太', '残る日も'], ['悠太', '残れない日も'],
  ['悠太', '恩にも'], ['悠太', '見捨てにも'],
  ['悠太', 'しません'],
  ['悠太', 'ほしい言葉は'], ['悠太', 'そのままです'],
];
const TAIL = [
  ['凛', 'うん、支えても', 'smile'], ['凛', '支えられなくても', 'smile'],
  ['凛', '隣にいて', 'smile'], ['凛', 'ほしいの', 'smile'],
];
const START = 3217;

const br = g.scenes.find(x => x.id === 'c1261');
if (!br || !br.branch || br.branch.flag !== 'guard' || br.branch.min !== 1 ||
    br.branch.then !== 'c1262' || br.branch.else !== 'c1269') {
  throw new Error(`c1261 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1275');
if (!tail || tail.name !== '凛' || tail.text !== 'ほしいの' || tail.jump !== 'c1659') {
  throw new Error(`c1275 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c1659').slice().sort();
if (predsBefore.join(',') !== 'c1275,c3216') {
  throw new Error(`c1659 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1269', '研究室に'], ['c1272', '支えてた'],
  ['c1659', '謝罪を俺の見せ場'],
  ['c2163', '勝ちの証拠にせず'],
  ['c3216', '資格にも'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['くれたんですね', '残ったから', '残ったことが', 'いてくれた', '恩だと', '残れなかったら', '見捨てたの', '残る日も', '残れない日も', '恩にも', '見捨てにも', 'ほしい言葉は', '支えても', '支えられなくても']) {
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
  const hits = { ['c' + START]: new Set(), c1275: new Set(), c1659: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`guard=${f.guard || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) < 1;
const before = explore();
if (before.hits.c1275.size === 0 || ![...before.hits.c1275].every(isTarget)) {
  throw new Error(`c1275 states before mismatch: ${[...before.hits.c1275]}`);
}
if (![...before.hits.c1659].some(isTarget) || ![...before.hits.c1659].some(s => !isTarget(s))) {
  throw new Error(`c1659 states before mismatch: ${[...before.hits.c1659]}`);
}

g.scenes.find(x => x.id === 'c1275').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '研究室に残ってコーヒーの湯気の中で作業を支えたことを、いてくれた恩にも、残れなかった日を見捨てたことにもせず、彼女が自分の言葉で「支えても支えられなくても、隣にいてほしいの」と言えるよう、残る日も残れない日も彼女の「ほしい」のまま受け取るための手だった。凛さんは静かに息を吐いた。', jump: 'c1659' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c1659].some(isTarget) || ![...after.hits.c1659].some(s => !isTarget(s))) {
  throw new Error(`c1659 merge mismatch: ${[...after.hits.c1659]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c1659').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1275').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1659 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1275->c${START}, merge c1659; c1275 states=${[...before.hits.c1275].join(' ')}; ends=${[...after.endsReached].join(',')}`);
