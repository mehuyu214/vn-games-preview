// W2 質的改善：美咲編 b1602 s2 else 経路の回収台詞
// 「あの日、棚卸しを先にしてくれた。約束どおり、後で二人で
// 台帳を見た。仕事を守る優しさが、今の答えに繋がったんだね」への
// 履行欠落解消。棚卸しを先にしたことを今の答えへの近道にも、
// 仕事を守る優しさが繋がったことを優しさの証明にも、
// 繋がらなかった日を優しさじゃなかった理由にもせず、優しさは
// 繋がった先で決めないまま受け取る選び直し b3093 以降を
// この経路だけに挿入し、b1915 へ接続。
// 診断（2026-12-27 15:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補 b1602 else 経路
// b1612-b1620 は回収台詞を言い切ったまま合流点 b1915 へ直行していた。
// 分岐直前の b2221 は調べた／待ったことを手柄にせず答えを請求しない軸、
// 合流直後の b1915 は傘の返し方（磨く／手紙／そのまま）を隣に立つ手に
// しない軸、then 経路 b3073-b3092 は返す順番・貸し借りの軸であるのに
// 対し、ここでは「繋がった」の扱い——棚卸し先行が答えへの一本道・
// 近道だったのではなく、繋がらなくてもあの日の優しさは優しさだった
// ——という繋がりの線の軸が別であることを現行テキストで確認した
// （「繋がった、ですか」「一本道みたい」「一本道」「答えへの近道」
// 「近道だった」「繋がらなくても」「優しさだった」「近道にしません」
// 「繋がった先」「先で決めません」「そのまま聞いて」は美咲編に未使用）。
// 対応：b1620 の jump を b1915 から新規場面へ付け替え、この経路だけに
// 挿入した（b1602 の branch 自体は不変。then 経路は b3092 経由で
// 従来どおり b1915 へ合流）。新規場面では悠太が「繋がった、ですか」と
// 受け取り、美咲が「一本道みたい？」と小さく衝突する。悠太は棚卸しが
// 答えへの近道だったと思ったと認め、美咲の「繋がらなくても
// 優しさだったよ」へ「先にした日も、後で見た台帳も、答えへの近道に
// しません。優しさは、繋がった先で決めません」と選び直し、美咲は
// 「うん、繋がらなくても、そのまま聞いてね」と受ける。地の文で
// 近道・証明にせず b1915 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1620 へ到達する状態が
// s2=0 のみ・b1915 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・b1915 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの日、棚卸しを先にしてくれた。約束どおり、後で二人で台帳を見た。仕事を守る優しさが、今の答えに繋がったんだね」——美咲はそう言った。先にした日と、後で見た台帳と、繋がった先が、並んでいた。'],
  ['悠太', '繋がった、ですか'],
  ['美咲', '一本道みたい？', 'serious'],
  ['悠太', '棚卸しが'], ['悠太', '答えへの'],
  ['悠太', '近道だったと'], ['悠太', '思いました'],
  ['美咲', '繋がらなくても', 'sad'], ['美咲', '優しさだったよ', 'sad'],
  ['悠太', '先にした日も'], ['悠太', '後で見た台帳も'],
  ['悠太', '答えへの'], ['悠太', '近道にしません'],
  ['悠太', '優しさは、'], ['悠太', '繋がった先で'],
  ['悠太', '決めません'],
];
const TAIL = [
  ['美咲', 'うん、繋がら', 'smile'], ['美咲', 'なくても', 'smile'],
  ['美咲', 'そのまま聞いてね', 'smile'],
];
const START = 3093;

const br = g.scenes.find(x => x.id === 'b1602');
if (!br || !br.branch || br.branch.flag !== 's2' || br.branch.min !== 1 ||
    br.branch.then !== 'b1603' || br.branch.else !== 'b1612') {
  throw new Error(`b1602 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'b1620');
if (!tail || tail.name !== '美咲' || tail.text !== '繋がったんだね。' || tail.jump !== 'b1915') {
  throw new Error(`b1620 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'b1620,b3092') {
  throw new Error(`b1915 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1612', '棚卸しを'], ['b1617', '仕事を守る'],
  ['b1915', '傘をどう返すかは決まっていなかった'],
  ['b2221', '答えを請求しない'],
  ['b1611', '傘を返す番だね'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['繋がった、ですか', '一本道みたい', '一本道', '答えへの近道', '近道だった', '繋がらなくても', '優しさだった', '近道にしません', '繋がった先', '先で決めません', 'そのまま聞いて']) {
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
  const hits = { ['b' + START]: new Set(), b1620: new Set(), b1915: new Set() };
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
const isTarget = s => parseInt(s.split('=')[1], 10) === 0;
const before = explore();
if (before.hits.b1620.size === 0 || ![...before.hits.b1620].every(isTarget)) {
  throw new Error(`b1620 states before mismatch: ${[...before.hits.b1620]}`);
}
if (![...before.hits.b1915].some(isTarget) || ![...before.hits.b1915].some(s => !isTarget(s))) {
  throw new Error(`b1915 states before mismatch: ${[...before.hits.b1915]}`);
}

g.scenes.find(x => x.id === 'b1620').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '棚卸しを先にしたことを今の答えへの近道にも、仕事を守る優しさが繋がったことを優しさの証明にも、繋がらなかった日を優しさじゃなかった理由にもせず、彼女が自分の言葉で「繋がらなくても、そのまま聞いてね」と言えるよう、優しさは繋がった先で決めず、先にした日は先にした日のまま受け取るための手だった。美咲は静かに息を吐いた。', jump: 'b1915' });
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
const expected = predsBefore.filter(id => id !== 'b1620').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b1915 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1620->b${START}, merge b1915; b1620 states=${[...before.hits.b1620].join(' ')}; ends=${[...after.endsReached].join(',')}`);
