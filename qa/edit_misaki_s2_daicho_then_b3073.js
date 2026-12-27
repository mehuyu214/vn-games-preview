// W2 質的改善：美咲編 b1602 s2 then 経路の回収台詞
// 「あの日、台帳を一緒に調べてくれた。五年分の埃の中から、
// 答えが見つかった。だから今度は、傘を返す番だね」への
// 履行欠落解消。台帳を一緒に調べたことを傘を返す順番が
// 回ってきた根拠にも、答えが見つかったことを返す番の貸しにも、
// 答えが見つからなかった日を返せない理由にもせず、返すのは
// 順番ではなく今日の彼女が返したいからであるまま受け取る
// 選び直し b3073 以降をこの経路だけに挿入し、b1915 へ接続。
// 診断（2026-12-27 14:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補 b1602 then 経路
// b1603-b1611 は回収台詞を言い切ったまま合流点 b1915 へ直行していた。
// 分岐直前の b2221 は台帳を調べたことを手柄にせず答えを請求しない軸、
// 合流直後の b1915 は傘の返し方（磨く／手紙／そのまま）を隣に立つ手に
// しない軸、else 経路 b1612-b1620 は棚卸し先行の優しさが答えに繋がった
// 軸であるのに対し、ここでは「返す番」の扱い——答えが見つかったから
// 順番が回ってきたのではなく、答えがなくても返したかった彼女の
// 返したい気持ちそのもの——という順番・貸し借りの軸が別であることを
// 現行テキストで確認した（「返す番、ですか」「順番みたい」
// 「答えがなくても」「返したかった」「返す順番」「根拠にしません」
// 「番じゃなく」「返したいから」「貸し借り」は美咲編に未使用。
// 謝罪を貸しにしない b2605-b2612 とは対象が別）。
// 対応：b1611 の jump を b1915 から新規場面へ付け替え、この経路だけに
// 挿入した（b1602 の branch 自体は不変。else 経路は従来どおり
// b1620 から b1915 へ合流）。新規場面では悠太が「返す番、ですか」と
// 受け取り、美咲が「順番みたい？」と小さく衝突する。悠太は答えが
// 見つかったから返す番だと思ったと認め、美咲の「答えがなくても
// 返したかったよ」へ「調べた日も、見つかった答えも、返す順番の
// 根拠にしません。返すのは、今日の美咲が返したいからです」と
// 選び直し、美咲は「うん、番じゃなく返したいのままでいいの」と
// 受ける。地の文で順番・貸し借りにせず b1915 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1611 へ到達する状態が
// s2>=1 のみ・b1915 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・b1915 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの日、台帳を一緒に調べてくれた。五年分の埃の中から、答えが見つかった。だから今度は、傘を返す番だね」——美咲はそう言った。調べた日と、見つかった答えと、返す番が、並んでいた。'],
  ['悠太', '返す番、ですか'],
  ['美咲', '順番みたい？', 'serious'],
  ['悠太', '答えが'], ['悠太', '見つかったから'],
  ['悠太', '返す番だと'], ['悠太', '思いました'],
  ['美咲', '答えがなくても', 'sad'], ['美咲', '返したかったよ', 'sad'],
  ['悠太', '調べた日も'], ['悠太', '見つかった答えも'],
  ['悠太', '返す順番の'], ['悠太', '根拠にしません'],
  ['悠太', '返すのは'], ['悠太', '今日の美咲が'],
  ['悠太', '返したいからです'],
];
const TAIL = [
  ['美咲', 'うん、番じゃなく', 'smile'], ['美咲', '返したいの', 'smile'],
  ['美咲', 'ままでいいの', 'smile'],
];
const START = 3073;

const br = g.scenes.find(x => x.id === 'b1602');
if (!br || !br.branch || br.branch.flag !== 's2' || br.branch.min !== 1 ||
    br.branch.then !== 'b1603' || br.branch.else !== 'b1612') {
  throw new Error(`b1602 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'b1611');
if (!tail || tail.name !== '美咲' || tail.text !== '傘を返す番だね。' || tail.jump !== 'b1915') {
  throw new Error(`b1611 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b1915').slice().sort();
if (predsBefore.join(',') !== 'b1611,b1620') {
  throw new Error(`b1915 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1603', '台帳を'], ['b1606', '五年分の埃の'],
  ['b1915', '傘をどう返すかは決まっていなかった'],
  ['b2221', '答えを請求しない'],
  ['b1620', '繋がったんだね'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['返す番、ですか', '順番みたい', '答えがなくても', '返したかった', '返す順番', '根拠にしません', '番じゃなく', '返したいから', '貸し借り']) {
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
  const hits = { ['b' + START]: new Set(), b1611: new Set(), b1915: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s2=${f.s2 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.b1611.size === 0 || ![...before.hits.b1611].every(isTarget)) {
  throw new Error(`b1611 states before mismatch: ${[...before.hits.b1611]}`);
}
if (![...before.hits.b1915].some(isTarget) || ![...before.hits.b1915].some(s => !isTarget(s))) {
  throw new Error(`b1915 states before mismatch: ${[...before.hits.b1915]}`);
}

g.scenes.find(x => x.id === 'b1611').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '台帳を一緒に調べたことを傘を返す順番が回ってきた根拠にも、答えが見つかったことを返す番の貸しにも、答えが見つからなかった日を返せない理由にもせず、彼女が自分の言葉で「番じゃなく、返したいのままでいいの」と言えるよう、返すのは順番ではなく今日の彼女が返したいからであるまま受け取るための手だった。美咲は静かに息を吐いた。', jump: 'b1915' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b1915].some(isTarget) || ![...after.hits.b1915].some(s => !isTarget(s))) {
  throw new Error(`b1915 merge mismatch: ${[...after.hits.b1915]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b1915').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1611').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b1915 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1611->b${START}, merge b1915; b1611 states=${[...before.hits.b1611].join(' ')}; ends=${[...after.endsReached].join(',')}`);
