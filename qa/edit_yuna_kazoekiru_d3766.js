// W2 質的改善：優奈編 d03 区間（長地の文なし46ノード）の履行欠落解消。
// 冒頭の棚卸しで優奈さんは「気合いを入れて」と言い、悠太は「数えるだけの
// 簡単なお仕事」と受け、三万冊は「根気との勝負」になる。そのままでは
// 気合いだけで数え切る勝負か、簡単だと笑って済ませるかの二択になる。
// どちらにもせず、一冊ずつ確かめる棚卸しとして始める選び直し d3766
// 以降を d932 の直後に挿入し、d09 へ接続する。直後の d12 で修理台の本を
// 一冊ずつ確かめて台帳にない一冊に気づく流れの伏線になる。
// 診断（2027-01-01 15:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み
// 区間（優奈編 d71・d87・d143・d182、美咲編 b213、凛編 c33 等）を除く
// 最長46ノードの優奈編 d03 区間を現行テキストで確認した。区間直前の
// d02 は棚卸しの説明、区間直後の d09 以降は修理の指示と台帳にない本の
// 発見であるのに対し、ここでは「気合いを入れて」「簡単なお仕事」
// 「根気との勝負」の受け取り方——気合いだけで数え切るのか、簡単だと
// 笑って済ませるのか——という軸が別であることを確認した
// （新規フレーズ「数え切る」「簡単じゃ」「気合いだけ」「笑って済ま」は
// 優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d932・d09 へ到達する状態集合が
// 一致すること、変更後に新規場面・d09 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「気合いを入れて」——優奈さんの言葉が残っていた。三万冊を気合いだけで数え切る勝負にすれば、数え間違いは敗北になる。「簡単なお仕事」と笑って済ませれば、台帳にない一冊は見落とす。どちらでもない始め方が要る。優奈さんが、湯呑みを置いて言った。'],
  ['優奈', '入りましたか'],
  ['悠太', '数え切ります'],
  ['優奈', '数え切るんじゃ'],
  ['優奈', 'ないんです'],
  ['悠太', '……え？'],
  ['優奈', '一冊ずつ、です'],
  ['悠太', '簡単じゃ、ない'],
  ['優奈', 'ええ'],
];
const START = 3766;

const anchor = g.scenes.find(x => x.id === 'd932');
if (!anchor || anchor.name !== '悠太' || anchor.text !== 'と言えばらしい）' || anchor.jump !== 'd09') {
  throw new Error(`d932 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d717', '気合いを入れて'],
  ['d09', '白鳥館長は開始の判子'],
  ['d12', '一冊ずつ確かめる'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['数え切る', '簡単じゃ', '気合いだけ', '笑って済ま']) {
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
  const hits = { ['d' + START]: new Set(), d932: new Set(), d09: new Set() };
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
if (!sameSet(before.hits.d932, before.hits.d09) || before.hits.d932.size === 0) {
  throw new Error(`d932/d09 states before mismatch: ${[...before.hits.d932]} vs ${[...before.hits.d09]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '気合いだけで数え切る勝負にも、「簡単なお仕事」と笑って済ませることにもせず、一冊ずつ確かめる棚卸しとして始めるための言い直しだった。優奈さんは、微笑んだ。', jump: 'd09' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d932)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d09, before.hits.d09)) {
  throw new Error(`d09 merge mismatch: ${[...after.hits.d09]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d932->d${START}, merge d09; states=${before.hits.d932.size}; ends=${ends.join(',')}`);
