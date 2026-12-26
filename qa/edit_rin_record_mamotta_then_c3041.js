// W2 質的改善：凛編 c1409 record then 経路の回収台詞
// 「あの夜のログは、残してくれた。時刻まで、証拠になった。
// あの記録が、私たちを守ったの」への履行欠落解消。
// 記録が守ったことを記録だけが守ったことにして残した俺も
// 守られた俺も記録の後ろに隠さず、残したことを俺の手柄にして
// 記録をただの証拠に格下げもしない選び直し c3041 以降を
// この経路だけに挿入し、c1245 へ接続。
// 診断（2026-12-27 02:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1409 then 経路
// c1410-c1415 は回収台詞を言い切ったまま c1245 へ直行していた。
// 分岐直前の c1747-c1773 は記録を正しさの証明・記憶の言葉で済ませない
// 軸、c1396 then 経路 c3001-c3019 は時刻の正確さを気持ちが残せた量に
// 換算しない軸、c1396 else 経路 c3020-c3040 はフォルダを消した行為を
// 終わったことにしない軸であるのに対し、ここでは守った主体の帰属
// ——記録が守ったことを記録だけが守ったことにして、残した俺も
// 守られた俺も記録の後ろに隠さない——という軸が別であることを
// 現行テキストで確認して対象にした（「記録のおかげ」「記録だけ」
// 「守ったのは」「守られました」「残してよかった」は凛編に未使用）。
// 対応：c1415 の jump を c1245 から新規場面へ付け替え、この経路だけに
// 挿入した（c1409 の branch 自体は不変。else 経路は従来どおり
// c1421 から c1245 へ合流）。新規場面では悠太が「記録のおかげで
// 守られましたね」と受け取り、凛が「記録だけじゃないの」と小さく
// 衝突する。悠太は記録だけなら俺は何もしなくてよかった気になれたと
// 認め、凛の「残したのはあなたなの。守ったのは記録なの」へ
// 「残した俺も、守られた俺も、記録の後ろに隠しません」と選び直す。
// 凛は「うん、それでいいの」と受ける。地の文で記録だけが守ったこと
// にも残した手柄にもせず c1245 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1415 へ到達する状態が
// record=1 のみ・c1245 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1245 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜のログは、残してくれた。時刻まで、証拠になった。あの記録が、私たちを守ったの」——凛さんはそう言った。証拠になった記録と、守られた私たちが、並んでいた。'],
  ['悠太', '記録のおかげで'], ['悠太', '守られましたね'],
  ['凛', '記録だけじゃ', 'serious'], ['凛', 'ないの', 'serious'],
  ['悠太', '記録だけなら'], ['悠太', '俺は何も'],
  ['悠太', 'しなくて'], ['悠太', 'よかった気に'],
  ['悠太', 'なれました'],
  ['凛', '残したのは', 'sad'], ['凛', 'あなたなの', 'sad'],
  ['凛', '守ったのは', 'sad'], ['凛', '記録なの', 'sad'],
  ['悠太', '残した俺も'], ['悠太', '守られた俺も'],
  ['悠太', '記録の後ろに'], ['悠太', '隠しません'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 3041;

const br = g.scenes.find(x => x.id === 'c1409');
if (!br || !br.branch || br.branch.flag !== 'record' || br.branch.min !== 1 ||
    br.branch.then !== 'c1410' || br.branch.else !== 'c1416') {
  throw new Error(`c1409 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1415');
if (!tail || tail.name !== '凛' || tail.text !== '私たちを守ったの。' || tail.jump !== 'c1245') {
  throw new Error(`c1415 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c1245').slice().sort();
if (predsBefore.join(',') !== 'c1415,c1421') {
  throw new Error(`c1245 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1411', '残してくれた'], ['c1413', '証拠になった'],
  ['c1421', '始まったの'], ['c1245', 'ふふ、なら'],
  ['c1773', '守ったの'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['記録のおかげ', '記録だけ', '守ったのは', '守られました', '残してよかった']) {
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
  const hits = { ['c' + START]: new Set(), c1415: new Set(), c1245: new Set() };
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
if (before.hits.c1415.size === 0 || ![...before.hits.c1415].every(isTarget)) {
  throw new Error(`c1415 states before mismatch: ${[...before.hits.c1415]}`);
}
if (![...before.hits.c1245].some(isTarget) || ![...before.hits.c1245].some(s => !isTarget(s))) {
  throw new Error(`c1245 states before mismatch: ${[...before.hits.c1245]}`);
}

g.scenes.find(x => x.id === 'c1415').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '記録が守ったことを記録だけが守ったことにして残した俺も守られた俺も記録の後ろに隠さず、残したことを俺の手柄にして記録をただの証拠に格下げもせず、彼女が自分の言葉で「それでいいの」と言えるよう、記録は記録のまま、二人は二人のまま受け取るための手だった。凛さんは時計の秒針を見た。', jump: 'c1245' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c1245].some(isTarget) || ![...after.hits.c1245].some(s => !isTarget(s))) {
  throw new Error(`c1245 merge mismatch: ${[...after.hits.c1245]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c1245').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1415').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1245 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1415->c${START}, merge c1245; c1415 states=${[...before.hits.c1415].join(' ')}; ends=${[...after.endsReached].join(',')}`);
