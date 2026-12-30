// W2 質的改善：優奈編 d141 区間（長地の文なし74ノード）の履行欠落解消。
// 悠太は「優奈さんが直してきたのは、本だけじゃない気がします。
// 祖母の後悔も、一緒に直してきた」と言い、優奈は受けも否定もせず
// 「……わたしも、同じなんです」へ進む。彼女の仕事を祖母の後悔の
// 肩代わりにすることにも、関係ないこととして消すことにもせず、
// 直してきた手は彼女の手のまま、後悔は祖母のもののまま聞く
// 選び直し d3594 以降を d958 の直後に挿入し、d149 へ接続する。
// 診断（2026-12-31 03:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の優奈編 d141 区間（74ノード、
// d141 から d1206 まで）を現行テキストで確認した。区間末尾の d3509
// 以降は言い訳・嘘にしない軸、直前の d2865 は記録を罪の断定にしない
// 軸であるのに対し、ここでは直してきた仕事の帰属——祖母の後悔の
// 肩代わりか、関係ないことか——という軸が別であることを確認した
// （新規フレーズ「肩代わり」「後悔は祖母」「関係ないこと」「直したのは」
// は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d958・d149 へ到達する状態集合が
// 一致すること、変更後に新規場面・d149 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「祖母の後悔も、一緒に直してきた」——言ってから、俺はその言葉の重さに気づいた。彼女の仕事を祖母の後悔の肩代わりにしてしまえば、直してきた日々は彼女のものではなくなる。かといって関係ないことだと言えば、彼女が背負ってきたものを消すことになる。優奈さんは、静かに首を振った。'],
  ['優奈', '直したのは'],
  ['優奈', 'わたしです'],
  ['悠太', 'はい'],
  ['優奈', '後悔は、'],
  ['優奈', '祖母のもの'],
  ['悠太', '肩代わりじゃ'],
  ['悠太', 'ありませんね'],
  ['優奈', '関係ない、'],
  ['優奈', 'とも言えません'],
  ['悠太', 'じゃあ、隣で'],
  ['悠太', '聞きます'],
];
const START = 3594;

const anchor = g.scenes.find(x => x.id === 'd958');
if (!anchor || anchor.name !== '悠太' || !(anchor.text || '').includes('一緒に直してきた') || anchor.jump !== 'd149') {
  throw new Error(`d958 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d148', '直して'],
  ['d149', 'わたしも'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['肩代わり', '後悔は祖母', '関係ないこと', '直したのは']) {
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
  const hits = { ['d' + START]: new Set(), d958: new Set(), d149: new Set() };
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
if (!sameSet(before.hits.d958, before.hits.d149) || before.hits.d958.size === 0) {
  throw new Error(`d958/d149 states before mismatch: ${[...before.hits.d958]} vs ${[...before.hits.d149]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '祖母の後悔を肩代わりにも、関係ないことにもせず、直してきた手は彼女の手のまま、後悔は祖母のもののまま聞くための頷きだった。優奈さんは、本に目を戻した。', jump: 'd149' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d958)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d149, before.hits.d149)) {
  throw new Error(`d149 merge mismatch: ${[...after.hits.d149]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d958->d${START}, merge d149; states=${before.hits.d958.size} ${[...before.hits.d958].join(' ')}; ends=${ends.join(',')}`);
