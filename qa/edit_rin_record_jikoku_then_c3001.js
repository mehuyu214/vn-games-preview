// W2 質的改善：凛編 c1396 record then 経路の回収台詞
// 「あの夜のログは、残してくれた。時刻まで、証拠になった。
// なのに、気持ちは残せなかった」への履行欠落解消。
// ログの時刻の正確さを気持ちが残せた量に換算せず、気持ちを
// 時刻で刻めなかった落ち度にもせず、ログは時刻のまま気持ちは
// 残せなかったまま聞く選び直し c3001 以降をこの経路だけに
// 挿入し、c384 へ接続。
// 診断（2026-12-27 00:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1396 then 経路
// c1397-c1402 は回収台詞を言い切ったまま c384 へ直行していた。
// 分岐直前の c1832-c1864 は記録を心の証拠・代わりにしない軸、
// else 経路は「フォルダは消した。記録は、残らなかった」で未対応
// であるのに対し、ここでは時刻まで残った正確さの扱い——ログが
// 正確なら気持ちも残せたことに換算せず、時刻で刻めなかった
// 気持ちを落ち度にもしない——という軸が別であることを現行
// テキストで確認して対象にした（「時刻のまま」「刻めない」
// 「換算」「時刻で気持ち」「残せたことに」「ログが正確」は凛編に未使用）。
// 対応：c1402 の jump を c384 から新規場面へ付け替え、この経路だけに
// 挿入した（c1396 の branch 自体は不変。else 経路は従来どおり
// c1408 から c384 へ合流）。新規場面では悠太が「時刻まで残って
// ますね」と受け取り、凛が「時刻は、残ったの」と小さく衝突する。
// 悠太はログが正確なら気持ちも残せたことにしたかったのは俺だと
// 認め、凛の「時刻で気持ちは刻めないの」へ「ログは時刻のまま。
// 気持ちは残せなかったまま聞きます」と選び直す。凛は「うん、
// それでいいの」と受ける。地の文で時刻の正確さを換算にも落ち度にも
// せず c384 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1402 へ到達する状態が
// record=1 のみ・c384 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c384 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜のログは、残してくれた。時刻まで、証拠になった。なのに、気持ちは残せなかった」——凛さんはそう言った。時刻まで残ったログと、残せなかった気持ちが、並んでいた。'],
  ['悠太', '時刻まで残って'], ['悠太', 'ますね'],
  ['凛', '時刻は、', 'serious'], ['凛', '残ったの', 'serious'],
  ['悠太', 'ログが正確なら'], ['悠太', '気持ちも'],
  ['悠太', '残せたことに'],
  ['悠太', 'したかった'], ['悠太', 'のは俺です'],
  ['凛', '時刻で気持ちは', 'sad'], ['凛', '刻めないの', 'sad'],
  ['悠太', 'ログは時刻のまま'], ['悠太', '気持ちは'],
  ['悠太', '残せなかったまま'], ['悠太', '聞きます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 3001;

const br = g.scenes.find(x => x.id === 'c1396');
if (!br || !br.branch || br.branch.flag !== 'record' || br.branch.min !== 1 ||
    br.branch.then !== 'c1397' || br.branch.else !== 'c1403') {
  throw new Error(`c1396 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1402');
if (!tail || tail.name !== '凛' || tail.text !== '残せなかった。' || tail.jump !== 'c384') {
  throw new Error(`c1402 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c384').slice().sort();
if (predsBefore.join(',') !== 'c1402,c1408') {
  throw new Error(`c384 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1397', 'あの夜のログは'], ['c1400', '証拠になった'],
  ['c1404', 'フォルダは消した'], ['c384', 'でも私たち'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['時刻のまま', '刻めない', '換算', '時刻で気持ち', '残せたことに', 'ログが正確']) {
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
  const hits = { ['c' + START]: new Set(), c1402: new Set(), c384: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`record=${f.record || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => s === 'record=1';
const before = explore();
if (before.hits.c1402.size === 0 || ![...before.hits.c1402].every(isTarget)) {
  throw new Error(`c1402 states before mismatch: ${[...before.hits.c1402]}`);
}
if (![...before.hits.c384].some(isTarget) || ![...before.hits.c384].some(s => !isTarget(s))) {
  throw new Error(`c384 states before mismatch: ${[...before.hits.c384]}`);
}

g.scenes.find(x => x.id === 'c1402').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'ログの時刻の正確さを気持ちが残せた量に換算せず、気持ちを時刻で刻めなかった落ち度にもせず、証拠になったログで残せなかった気持ちを数えようともせず、彼女が自分の言葉で「それでいいの」と言えるよう、ログは時刻のまま、気持ちは残せなかったまま聞くための手だった。凛さんは静かに息を吐いた。', jump: 'c384' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c384].some(isTarget) || ![...after.hits.c384].some(s => !isTarget(s))) {
  throw new Error(`c384 merge mismatch: ${[...after.hits.c384]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c384').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1402').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c384 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1402->c${START}, merge c384; c1402 states=${[...before.hits.c1402].join(' ')}; ends=${[...after.endsReached].join(',')}`);
