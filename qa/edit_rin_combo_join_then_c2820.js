// W2 質的改善：凛編 c1334-c1335 多段判定の回収型 c1342
// （stand=0,join=1）の回収台詞「あの夜、手伝ってくれたのよね。でも
// 発表では、一歩下がった。その距離が、今も残ってるの」への履行欠落解消。
// 手伝った夜を発表で下がった日の言い訳にせず、下がったことで手伝った
// 夜をなかったことにもせず、そのまま置いて聞く選び直し c2820 以降を
// この経路だけに挿入し、c272（報告）へ接続。
// 診断（2026-12-26 15:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補から c1342 型を
// 対象にした。join=1 は c49 で夜の再実験を手伝った経路、stand=0 は
// c197 で一歩下がりデータの説明に徹した経路で、回収型 c1342-c1347 は
// その並びに触れず c272（凛の報告）へ直行していた。分岐直前の
// c1686-c1715 は言う／聞くを距離のせいにしない軸、c1336 型
// （c2799-c2819）は立った日と帰った夜を両方置く軸であるのに対し、
// ここでは手伝った夜と下がった日の帰属——手伝ったことは下がった日の
// 言い訳ではなく、下がったことも手伝った夜の取り消しではない——
// という軸が別であることを現行テキストで確認して対象にした
// （「手伝った夜」「そのまま置」「言い訳にせず」「隠すの」は凛編に未使用）。
// 対応：c1347 の jump を c272 から新規場面へ付け替え、この経路だけに
// 挿入した（c1334-c1335 の branch 自体は不変。他の回収型は従来どおり
// c272 へ合流、c1336 型は c2799 経由）。新規場面では悠太が
// 「あの夜は手伝ったのに」と言いかけ、凛が「手伝った夜で、下がった日を
// 隠すの？」と小さく衝突する。悠太は発表では一歩下がり説明だけに
// 徹したことを認め、凛の「手伝った夜は本当。でも下がったのも本当なの」へ
// 「手伝った夜も、下がった日もそのまま置きます」と選び直す。凛は
// 「じゃあ、置いて聞いて」と受ける。地の文で手伝った夜を下がった日の
// 言い訳にせず c272 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1347 へ到達する状態が
// stand=0,join=1 のみ・c272 へ到達する状態が複数型であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c272 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、手伝ってくれたのよね。でも発表では、一歩下がった。その距離が、今も残ってるの」——凛さんはそう言った。手伝った夜と、下がった発表が、並んでいた。'],
  ['悠太', 'あの夜は、'], ['悠太', '手伝ったのに'], ['悠太', 'と言いかけて'],
  ['凛', '手伝った夜で、', 'sad'], ['凛', '下がった日を', 'sad'], ['凛', '隠すの？', 'sad'],
  ['悠太', '発表では、'], ['悠太', '一歩下がり'], ['悠太', '説明だけに'], ['悠太', '徹しました'],
  ['凛', '手伝った夜は', 'serious'], ['凛', '本当。でも', 'serious'], ['凛', '下がったのも', 'serious'], ['凛', '本当なの', 'serious'],
  ['悠太', '手伝った夜も、'], ['悠太', '下がった日も'], ['悠太', 'そのまま置きます'],
];
const TAIL = [
  ['凛', 'じゃあ、置いて', 'smile'], ['凛', '聞いて', 'smile'],
];
const START = 2820;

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
const tail = g.scenes.find(x => x.id === 'c1347');
if (!tail || tail.name !== '凛' || tail.text !== '今も残ってるの。' || tail.jump !== 'c272') {
  throw new Error(`c1347 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'c1353,c2819,c1347'.split(',').sort().join(',')) {
  throw new Error(`c272 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1342', 'あの夜、手伝って'], ['c1345', '一歩下がった。'],
  ['c50', '俺も手伝います。'], ['c272', '報告がある。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['手伝った夜', 'そのまま置', '言い訳にせず', '隠すの']) {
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
  const hits = { ['c' + START]: new Set(), c1347: new Set(), c272: new Set() };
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
const isTarget = s => s === 'stand=0,join=1';
const before = explore();
if (before.hits.c1347.size === 0 || ![...before.hits.c1347].every(isTarget)) {
  throw new Error(`c1347 states before mismatch: ${[...before.hits.c1347]}`);
}
if (![...before.hits.c272].some(isTarget) || ![...before.hits.c272].some(s => !isTarget(s))) {
  throw new Error(`c272 states before mismatch: ${[...before.hits.c272]}`);
}

g.scenes.find(x => x.id === 'c1347').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '手伝った夜を、発表で下がった日の言い訳にせず、下がったことで手伝った夜をなかったことにもせず、彼女が自分の言葉で「じゃあ、置いて聞いて」と言えるよう、手伝った夜も下がった日もそのまま置いて聞くための手だった。凛さんは街灯の影の中で、まっすぐ俺を見た。', jump: 'c272' });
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
const expected = predsBefore.filter(id => id !== 'c1347').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c272 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1347->c${START}, merge c272; c1347 states=${[...before.hits.c1347].join(' ')}; ends=${[...after.endsReached].join(',')}`);
