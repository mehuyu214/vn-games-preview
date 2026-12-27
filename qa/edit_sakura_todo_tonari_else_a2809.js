// W2 質的改善：桜編 a1069 todo else 経路の回収台詞
// 「あの日、側に残ってくれた。隣が俺の場所だって言ってくれた。
// だから、今日も隣にいられるの」への履行欠落解消。隣にいられることを
// 隣にいなければならない義務にも、隣にいられない日を居場所の否定にも
// せず、隣にいられる今日は今日の彼女のまま受け取る選び直し a2809 以降を
// この経路だけに挿入し、a226 へ接続。
// 診断（2026-12-27 11:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の a1069 else 経路
// a1078-a1083 は回収台詞を言い切ったまま合流点 a226 へ直行していた。
// 分岐直前の a1511 は個展・謝罪をあの日が正しかった証明にせず
// 「よかった」の安心で今日を閉じない軸、then 経路 a2787-a2808 は
// 迎えられた今日を明日への約束にしない軸であるのに対し、ここでは
// 「今日も隣にいられるの」の扱い——隣にいられることを隣にいなければ
// ならない義務にも、隣にいられない日を居場所の否定にもしない——
// という軸が別であることを現行テキストで確認した
// （「隣にいられるなら」「ずっと隣に」「隣にいなきゃ」
// 「隣にいられない日」「隣にいるのは」「義務にしません」
// 「隣にいられる日も」「居場所の否定」は桜編に未使用）。
// 対応：a1083 の jump を a226 から新規場面へ付け替え、この経路だけに
// 挿入した（a1069 の branch 自体は不変。then 経路は従来どおり
// a2808 から a226 へ合流）。新規場面では悠太が「隣にいられるなら
// ずっと隣にいます」と受け取り、さくらが「隣にいなきゃいけないの？」
// と小さく衝突する。悠太は隣にいられるならずっといなければと
// 思ったのは俺だと認め、さくらの「隣にいるのは今日の私なの」へ
// 「隣にいられる日も、いられない日も、義務にしません。居場所は
// そのままです」と選び直し、さくらは「うん、それでいいの」と受ける。
// 地の文で隣にいられることを義務にも、いられない日を居場所の否定にも
// せず a226 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a1083 へ到達する状態が
// todo=0 のみ・a226 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・a226 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの日、側に残ってくれた。隣が俺の場所だって言ってくれた。だから、今日も隣にいられるの」——さくらはそう言った。側に残った日と、隣にいられる今日が、並んでいた。'],
  ['悠太', '隣にいられるなら'], ['悠太', 'ずっと隣に'],
  ['悠太', 'います'],
  ['さくら', '隣にいなきゃ', 'serious'], ['さくら', 'いけないの？', 'serious'],
  ['悠太', 'いられるなら'], ['悠太', 'ずっといなければと'],
  ['悠太', '思ったのは'], ['悠太', '俺です'],
  ['さくら', '隣にいるのは', 'sad'], ['さくら', '今日の私', 'sad'],
  ['さくら', 'なの', 'sad'],
  ['悠太', '隣にいられる日も'], ['悠太', 'いられない日も'],
  ['悠太', '義務にしません'], ['悠太', '居場所は'],
  ['悠太', 'そのままです'],
];
const TAIL = [
  ['さくら', 'うん、それで', 'smile'], ['さくら', 'いいの', 'smile'],
];
const START = 2809;

const br = g.scenes.find(x => x.id === 'a1069');
if (!br || !br.branch || br.branch.flag !== 'todo' || br.branch.min !== 1 ||
    br.branch.then !== 'a1070' || br.branch.else !== 'a1078') {
  throw new Error(`a1069 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'a1083');
if (!tail || tail.name !== 'さくら' || tail.text !== '隣にいられるの。' || tail.jump !== 'a226') {
  throw new Error(`a1083 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('a226').slice().sort();
if (predsBefore.join(',') !== 'a1083,a2808') {
  throw new Error(`a226 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a1078', '側に'], ['a1082', 'だから、今日も'],
  ['a226', 'よかった'], ['a1511', '正しかった証明にせず'],
  ['a2808', '約束にも'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['隣にいられるなら', 'ずっと隣に', '隣にいなきゃ', '隣にいられない日', '隣にいるのは', '義務にしません', '隣にいられる日も', '居場所の否定']) {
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
  const hits = { ['a' + START]: new Set(), a1083: new Set(), a226: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`todo=${f.todo || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) === 0;
const before = explore();
if (before.hits.a1083.size === 0 || ![...before.hits.a1083].every(isTarget)) {
  throw new Error(`a1083 states before mismatch: ${[...before.hits.a1083]}`);
}
if (![...before.hits.a226].some(isTarget) || ![...before.hits.a226].some(s => !isTarget(s))) {
  throw new Error(`a226 states before mismatch: ${[...before.hits.a226]}`);
}

g.scenes.find(x => x.id === 'a1083').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '今日も隣にいられることを隣にいなければならない義務にも、隣にいられない日を居場所の否定にも、側に残った日を隣にいられることの証明にもせず、彼女が自分の言葉で「それでいいの」と言えるよう、隣にいられる今日は今日の彼女のまま受け取るための手だった。さくらは静かに息を吐いた。', jump: 'a226' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a226].some(isTarget) || ![...after.hits.a226].some(s => !isTarget(s))) {
  throw new Error(`a226 merge mismatch: ${[...after.hits.a226]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a226').slice().sort();
const expected = predsBefore.filter(id => id !== 'a1083').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a226 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a1083->a${START}, merge a226; a1083 states=${[...before.hits.a1083].join(' ')}; ends=${[...after.endsReached].join(',')}`);
