// W2 質的改善：美咲編 b1656-b1658 多段判定の回収型 b1659
// （s1=s2=s3=1、選択肢 b35 バックヤードへ様子を見に行く／
//  b108 台帳を調べるのを手伝う／b191 傘を磨き手紙を添える提案）の
// 回収台詞「全部、寄り添ってくれたね。あの日も、台帳も、傘も。
// だから、言えたんだ」への履行欠落解消。「全部」を一つの答え・
// 言えた理由の束にせず、あの日も台帳も傘も別々のまま全部で聞く
// 選び直し b2955 以降をこの経路だけに挿入し、b243 へ接続。
// 診断（2026-12-26 11:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補（b1656-b1658 の
// 残る回収3型と凛編 c1334-c1335 の回収3型）から、s1=s2=s3=1 型
// （b1659-b1666）を対象にした。分岐直前の b1944-b1971 は五年を手柄に
// しない・言えたのは私という軸、前ラン挿入の s1=0 型は守った場所を
// 言えたことの代わりにしない軸、合流直後の b243 以降は悠太の告白で、
// ここでは「全部」の帰属——あの日も台帳も傘も一つの答えに束ねて
// 言えた理由にすることでもなく、別々のまま全部であること——という
// 軸が別であることを現行テキストで確認して対象にした
// （「全部のまま」「別々のまま」「三つとも」「一つに束ね」は美咲編に未使用）。
// 対応：b1666 の jump を b243 から新規場面へ付け替え、この経路だけに
// 挿入した（b1656-b1658 の branch 自体は不変。他の回収型は従来どおり
// b243 へ合流。s1=0 型は b2931 経由）。新規場面では悠太が
// 「全部、寄り添えたんですね」と受け取り直し、美咲が
// 「全部って、一つに束ねるの？」と小さく衝突する。悠太は三つとも
// あれば言えた理由になると思っていた逃げを認め、美咲の
// 「あの日も、台帳も、傘も、別々だよ。言えたのは私だよ」へ
// 「束ねません。全部のまま、別々に聞きます」と選び直す。
// 美咲は「じゃあ、全部のまま、別々に聞いてね」と受ける。
// 地の文で全部を一つの答えにも言えた理由の束にもせず b243 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1666 へ到達する状態が
// s1=s2=s3=1 のみ・b243 へ到達する状態が複数型であること、変更後に
// 新規場面へ到達する状態が同条件のみ・b243 へ両経路が到達すること・
// 両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「全部、寄り添ってくれたね。あの日も、台帳も、傘も。だから、言えたんだ」——美咲さんはそう言った。でも全部は、一つの答えに束ねられるものではなかった。'],
  ['悠太', '全部、寄り'], ['悠太', '添えたん'], ['悠太', 'ですね'],
  ['美咲', '全部って、', 'sad'], ['美咲', '一つに', 'sad'], ['美咲', '束ねるの？', 'sad'],
  ['悠太', '三つとも'], ['悠太', 'あれば、'], ['悠太', '言えた理由に'], ['悠太', 'なると思って'], ['悠太', 'いました'],
  ['美咲', 'あの日も、', 'serious'], ['美咲', '台帳も、傘も、', 'serious'], ['美咲', '別々だよ。', 'serious'], ['美咲', '言えたのは', 'serious'], ['美咲', '私だよ', 'serious'],
  ['悠太', '束ねません。'], ['悠太', '全部のまま、'], ['悠太', '別々に'], ['悠太', '聞きます'],
];
const TAIL = [
  ['美咲', 'じゃあ、全部', 'smile'], ['美咲', 'のまま、別々', 'smile'], ['美咲', 'に聞いてね', 'smile'],
];
const START = 2955;

const brChecks = [
  ['b1656', 's1', 'b1657', 'b1679'],
  ['b1657', 's2', 'b1658', 'b1673'],
  ['b1658', 's3', 'b1659', 'b1667'],
];
for (const [id, flag, then, els] of brChecks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== flag || n.branch.min !== 1 ||
      n.branch.then !== then || n.branch.else !== els) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
const tail = g.scenes.find(x => x.id === 'b1666');
if (!tail || tail.name !== '美咲' || tail.text !== '言えたんだ。' || tail.jump !== 'b243') {
  throw new Error(`b1666 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b243').slice().sort();
if (predsBefore.join(',') !== 'b1666,b1672,b1678,b2954') {
  throw new Error(`b243 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1659', '全部、'], ['b1660', '寄り添って'], ['b1664', '傘も。'], ['b243', '美咲さん'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['全部のまま', '別々のまま', '三つとも', '一つに束ね', '全部って']) {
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
  const hits = { ['b' + START]: new Set(), b1666: new Set(), b243: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0},s2=${f.s2 || 0},s3=${f.s3 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isAll = s => s === 's1=1,s2=1,s3=1';
const before = explore();
if (before.hits.b1666.size === 0 || ![...before.hits.b1666].every(isAll)) {
  throw new Error(`b1666 states before mismatch: ${[...before.hits.b1666]}`);
}
if (![...before.hits.b243].some(isAll) || ![...before.hits.b243].some(s => !isAll(s))) {
  throw new Error(`b243 states before mismatch: ${[...before.hits.b243]}`);
}

g.scenes.find(x => x.id === 'b1666').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日も台帳も傘も、全部を一つの答えに束ねて言えた理由にすることにも、三つともあれば言えたはずだという足し算にすることにもせず、彼女が自分の言葉で「じゃあ、全部のまま、別々に聞いてね」と言えるよう、全部は全部のまま、別々は別々のまま聞くための手だった。美咲さんは笑ったまま、まっすぐ俺を見た。', jump: 'b243' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(isAll)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b243].some(isAll) || ![...after.hits.b243].some(s => !isAll(s))) {
  throw new Error(`b243 merge mismatch: ${[...after.hits.b243]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b243').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1666').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b243 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1666->b${START}, merge b243; ends=${[...after.endsReached].join(',')}`);
