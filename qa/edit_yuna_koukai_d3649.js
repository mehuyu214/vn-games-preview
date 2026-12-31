// W2 質的改善：優奈編 d182 区間（長地の文なし66ノード）の履行欠落解消。
// 園田は「わしはね、後悔はしていないんだ。若い日々にはね。
// あの日々があったから、今がある」と言うが、そのまま白鳥の
// 「さあ、お茶が冷めます」へ進む。後悔がないことを「言えなくて
// よかった」としてしまえば、明日へ向けた皆の決意は行き場を失い、
// 後悔がないから明日は言わなくてよいとしてしまえば、半世紀の
// 言い残しはまた先送りになる。どちらにもせず、後悔のなさと
// 言い残しの有無は別であることを受け取る選び直し d3649 以降を
// d960 の直後に挿入し、d187 へ接続する。
// 診断（2026-12-31 12:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の優奈編 d182 区間（66ノード、
// d181 の長地の文から d189 の長地の文まで）を現行テキストで確認した。
// 区間直前の d181 は言えない気持ちを抱えたまま笑う笑顔の痛さの軸、
// 区間末尾の d189 以降は優奈が自分から声をかける変化の軸であるのに対し、
// ここでは園田の「後悔はしていない」の受け取り方——言えなくて
// よかったのか、明日は言わなくてよいのか——という軸が別であることを
// 確認した（新規フレーズ「言い残し」「後悔がないこと」
// 「言えなくてよかった」「後悔のなさ」は優奈編に未使用であることを
// 機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d960・d187 へ到達する状態集合が
// 一致すること、変更後に新規場面・d187 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「後悔はしていないんだ。あの日々があったから、今がある」——園田さんの言葉は、穏やかだった。後悔がないことを言えなくてよかったとしてしまえば、明日へ向けた皆の決意は行き場を失う。後悔がないから明日は言わなくてよいとしてしまえば、半世紀の言い残しはまた先送りになる。優奈さんが、小さく聞いた。'],
  ['優奈', '後悔、'],
  ['優奈', 'ないんですね'],
  ['園田', 'ないよ'],
  ['悠太', '後悔がないことと、'],
  ['悠太', '言い残しが'],
  ['悠太', 'ないことは、'],
  ['悠太', '別なんですね'],
  ['園田', 'ああ'],
  ['園田', '明日、'],
  ['園田', '聞かせておくれ'],
];
const START = 3649;

const anchor = g.scenes.find(x => x.id === 'd960');
if (!anchor || anchor.name !== '園田' || anchor.text !== '今がある' || anchor.jump !== 'd187') {
  throw new Error(`d960 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d181', '言えない気持ちを抱えたまま'],
  ['d187', 'さあ、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['言い残し', '後悔がないこと', '言えなくてよかった', '後悔のなさ']) {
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
  const hits = { ['d' + START]: new Set(), d960: new Set(), d187: new Set() };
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
if (!sameSet(before.hits.d960, before.hits.d187) || before.hits.d960.size === 0) {
  throw new Error(`d960/d187 states before mismatch: ${[...before.hits.d960]} vs ${[...before.hits.d187]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '後悔がないことを言えなくてよかったことにも、明日は言わなくてよいことにもせず、後悔のなさと言い残しの有無は別であることを、そのまま受け取るための一息だった。白鳥館長が、湯気の向こうで頷いた。', jump: 'd187' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d960)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d187, before.hits.d187)) {
  throw new Error(`d187 merge mismatch: ${[...after.hits.d187]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d960->d${START}, merge d187; states=${before.hits.d960.size} ${[...before.hits.d960].join(' ')}; ends=${ends.join(',')}`);
