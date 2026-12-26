// W2 質的改善：凛編 c1334-c1335 多段判定の回収型 c1336
// （stand=1,join=0）の回収台詞「あの日、隣に立ってくれた。でも
// あの夜は、帰ったのよね。その距離が、今も残ってるの」への
// 履行欠落解消。隣に立った日を帰った夜の代わりにせず、帰った夜で
// 立った日を嘘にもせず、両方置いて聞く選び直し c2799 以降を
// この経路だけに挿入し、c272（報告）へ接続。
// 診断（2026-12-26 14:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補から c1336 型を
// 対象にした。stand=1 は c197 で凛の隣に立ち一緒に頭を下げた経路、
// join=0 は c49 で「今夜は帰ります。明日考えます」と帰った経路で、
// 回収型 c1336-c1341 はその並びに触れず c272（凛の報告）へ直行して
// いた。分岐直前の c1686-c1715 は言う／聞くを距離のせいにしない軸、
// guard 型は守ったことを勝ちの証拠にしない軸であるのに対し、ここでは
// 立った日と帰った夜の帰属——立ったことは嘘ではないが、帰ったことも
// 本当で、片方で片方を消さない——という軸が別であることを現行
// テキストで確認して対象にした（「帰った夜」「両方置」「そのまま聞」
// 「嘘じゃない」は凛編に未使用）。
// 対応：c1341 の jump を c272 から新規場面へ付け替え、この経路だけに
// 挿入した（c1334-c1335 の branch 自体は不変。他の回収型は従来どおり
// c272 へ合流）。新規場面では悠太が「あの日、隣に立ったのに」と
// 言いかけ、凛が「立った日で、帰った夜を消すの？」と小さく衝突する。
// 悠太は明日考えると言って帰り、その明日を待たせたことを認め、
// 凛の「立ったことは嘘じゃない。でも帰ったことも本当」へ
// 「立った日も、帰った夜も両方置きます」と選び直す。凛は
// 「じゃあ、そのまま聞いて」と受ける。地の文で立った日を帰った夜の
// 代わりにせず c272 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1341 へ到達する状態が
// stand=1,join=0 のみ・c272 へ到達する状態が複数型であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c272 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの日、隣に立ってくれた。でもあの夜は、帰ったのよね。その距離が、今も残ってるの」——凛さんはそう言った。立った日と、帰った夜が、並んでいた。'],
  ['悠太', 'あの日、隣に'], ['悠太', '立ったのに、と'], ['悠太', '言いかけて'],
  ['凛', '立った日で、', 'sad'], ['凛', '帰った夜を', 'sad'], ['凛', '消すの？', 'sad'],
  ['悠太', '明日考えると'], ['悠太', '言って帰った'], ['悠太', 'その明日を、'], ['悠太', '待ちました'],
  ['凛', '立ったことは', 'serious'], ['凛', '嘘じゃない。', 'serious'], ['凛', 'でも帰った', 'serious'], ['凛', 'ことも本当', 'serious'],
  ['悠太', '立った日も、'], ['悠太', '帰った夜も'], ['悠太', '両方置きます'],
];
const TAIL = [
  ['凛', 'じゃあ、その', 'smile'], ['凛', 'まま聞いて', 'smile'],
];
const START = 2799;

const brChecks = [
  ['c1334', 'stand', 'c1336', 'c1335'],
  ['c1335', 'join', 'c1342', 'c1348'],
];
for (const [id, flag, then, els] of brChecks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== flag || n.branch.min !== 1 ||
      n.branch.then !== then || n.branch.else !== els) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
const tail = g.scenes.find(x => x.id === 'c1341');
if (!tail || tail.name !== '凛' || tail.text !== '今も残ってるの。' || tail.jump !== 'c272') {
  throw new Error(`c1341 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c272').slice().sort();
if (predsBefore.join(',') !== 'c1341,c1347,c1353') {
  throw new Error(`c272 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1336', 'あの日、隣に'], ['c1339', '帰ったのよね。'],
  ['c54', '今夜は帰ります。'], ['c272', '報告がある。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['帰った夜', '両方置', 'そのまま聞', '嘘じゃない']) {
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
  const hits = { ['c' + START]: new Set(), c1341: new Set(), c272: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`stand=${f.stand || 0},join=${f.join || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => s === 'stand=1,join=0';
const before = explore();
if (before.hits.c1341.size === 0 || ![...before.hits.c1341].every(isTarget)) {
  throw new Error(`c1341 states before mismatch: ${[...before.hits.c1341]}`);
}
if (![...before.hits.c272].some(isTarget) || ![...before.hits.c272].some(s => !isTarget(s))) {
  throw new Error(`c272 states before mismatch: ${[...before.hits.c272]}`);
}

g.scenes.find(x => x.id === 'c1341').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '隣に立った日を、帰った夜の代わりにせず、帰った夜で立った日を嘘にもせず、彼女が自分の言葉で「じゃあ、そのまま聞いて」と言えるよう、立った日も帰った夜も両方置いて聞くための手だった。凛さんは街灯の影の中で、まっすぐ俺を見た。', jump: 'c272' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c272].some(isTarget) || ![...after.hits.c272].some(s => !isTarget(s))) {
  throw new Error(`c272 merge mismatch: ${[...after.hits.c272]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c272').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1341').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c272 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1341->c${START}, merge c272; c1341 states=${[...before.hits.c1341].join(' ')}; ends=${[...after.endsReached].join(',')}`);
