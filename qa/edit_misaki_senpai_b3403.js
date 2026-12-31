// W2 質的改善：美咲編 b571 区間（長地の文なし69ノード）の履行欠落解消。
// 相沢が来なかった夜、悠太は「あの傘、なんですか。聞いてもいいですか、
// 先輩として。ずっと気になってて」と切り出すが、美咲はそのまま
// 「五年前の話。してもいい？」と語り始める。先輩として聞くと言えば
// 話すのは先輩への報告になり、気になってたと言えば話すのは俺の
// 好奇心への返事になる。どちらにもせず、話すかどうかもどこまで
// 話すかも彼女のままにする選び直し b3403 以降を b402 の直後に挿入し、
// b79 へ接続する。
// 診断（2026-12-31 09:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長級の美咲編 b571 区間（69ノード）
// を現行テキストで確認した。区間直前の b3364 以降は共犯／供養仲間の軸、
// 区間末尾 b3320 以降は言えなかったお礼を借りにしない軸、b3276 以降は
// 期待したことを馬鹿にしない軸であるのに対し、ここでは聞く側の名乗り
// ——先輩として聞く資格か、気になった俺への返事か——という軸が別で
// あることを確認した（新規フレーズ「資格じゃ」「話すかどうか」
// 「途中でやめ」「気になったのは」「先輩として、か」は美咲編に
// 未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b402・b79 へ到達する状態集合が
// 一致すること、変更後に新規場面・b79 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「聞いてもいいですか、先輩として。ずっと気になってて」——俺はそう言った。先輩として聞くと言えば、話すのは先輩への報告になる。気になってたと言えば、話すのは俺の好奇心への返事になる。どちらも、彼女が話すかどうかを決める言葉ではなかった。俺は、言葉を足した。'],
  ['美咲', '先輩として、か'],
  ['悠太', '資格じゃ'],
  ['悠太', 'ありません'],
  ['美咲', '気になってた'],
  ['美咲', 'の？'],
  ['悠太', '気になったのは'],
  ['悠太', '俺です'],
  ['美咲', '話すかどうかは'],
  ['悠太', '美咲さんが'],
  ['悠太', '決めてください'],
  ['美咲', '途中でやめても'],
  ['悠太', 'やめてもいいです'],
  ['美咲', '……うん'],
];
const START = 3403;

const anchor = g.scenes.find(x => x.id === 'b402');
if (!anchor || anchor.name !== '悠太' || anchor.text !== 'ずっと気になってて' || anchor.jump !== 'b79') {
  throw new Error(`b402 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b913', '先輩として'],
  ['b79', '五年前の話'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['資格じゃ', '話すかどうか', '途中でやめ', '気になったのは', '先輩として、か']) {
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
  const hits = { ['b' + START]: new Set(), b402: new Set(), b79: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
if (!sameSet(before.hits.b402, before.hits.b79) || before.hits.b402.size === 0) {
  throw new Error(`b402/b79 states before mismatch: ${[...before.hits.b402]} vs ${[...before.hits.b79]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '先輩として聞く資格にも、気になった俺への返事にもせず、話すかどうかもどこまで話すかも彼女のまま聞くための言葉だった。美咲さんは、傘の方を見た。', jump: 'b79' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b402)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b79, before.hits.b79)) {
  throw new Error(`b79 merge mismatch: ${[...after.hits.b79]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b402->b${START}, merge b79; states=${before.hits.b402.size} ${[...before.hits.b402].join(' ')}; ends=${ends.join(',')}`);
