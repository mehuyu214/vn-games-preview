// W2 質的改善：優奈編 d13 区間（長地の文なし29ノード）の履行欠落解消。
// 悠太は台帳にも蔵書目録にも無い本を見つけ、優奈さんの指示で貸出カードの
// ポケットを確認し、「カードの代わりに、これが挟まってました。……手紙です。
// 封がされたままの、古い手紙」と報告したまま、手紙を描写する地の文（d18）へ
// 直行していた。そのままでは目録に無いことが誰のものでもないこととして、
// 中を見れば持ち主が分かるという誘いが封を開ける理由として閉じてしまう。
// 目録に無いことを誰のものでもないことにも、封を開けて確かめる理由にも
// せず、封は封のまま渡す選び直し d3808 以降を d1149 の直後に挿入し、
// d18 へ接続する。
// 診断（2027-01-02 19:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び
// 直しがある処理済み区間と告白・手紙開封・ED直前・H等の山場区間を除いた
// 29ノードの優奈編 d13 区間を現行テキストで確認した。区間直前の d12 は
// 書庫で題名のない本を手に取る地の文、区間直後の d18 以降は封筒の描写と
// 優奈さんの「今すぐ返してください」という慌て、その後の d1834 以降は
// 理由を聞かずに渡すか食い下がるかの軸であるのに対し、ここでは
// 「目録に無い本から出てきた封のされた手紙」の受け取り方——誰のものでも
// ないとして開けるのか、封のまま渡すのか——という軸が別であることを
// 確認した（新規フレーズ「開ける理由」「誰のものでも」「封はそのまま」
// 「中を見れば」は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1149 到達状態が d18 到達状態の
// 部分集合であること、変更後に新規場面到達状態が d1149 と同集合で
// d18 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「カードの代わりに、これが挟まってました。……手紙です。封がされたままの、古い手紙」——俺はそう言った。台帳にも蔵書目録にも無い本から出てきた封筒は、中を見れば持ち主が分かるかもしれない、と誘っていた。だが目録に無いことは、誰のものでもないことではなかった。'],
  ['悠太', '（中を見れば、'],
  ['悠太', '分かるかも'],
  ['悠太', 'しれない）'],
  ['悠太', '（台帳にも'],
  ['悠太', '目録にも無い'],
  ['悠太', '本だから、と）'],
  ['悠太', '（でも、それは）'],
  ['悠太', '（開ける理由に）'],
  ['悠太', '（ならない）'],
  ['悠太', '（誰のものでも）'],
  ['悠太', '（ない、とは）'],
  ['悠太', '（言えない）'],
  ['悠太', '（封はそのまま）'],
  ['悠太', '（渡そう）'],
];
const START = 3808;

const anchor = g.scenes.find(x => x.id === 'd1149');
if (!anchor || anchor.name !== '悠太' || anchor.text !== '古い手紙' || anchor.jump !== 'd18') {
  throw new Error(`d1149 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d13', '優奈さん、'],
  ['d17', 'カードの代わりに、'],
  ['d395', '……手紙です。'],
  ['d18', '封のされた一通の手紙'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['開ける理由', '誰のものでも', '封はそのまま', '中を見れば']) {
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
  const hits = { ['d' + START]: new Set(), d1149: new Set(), d18: new Set() };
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
if (before.hits.d1149.size === 0 || ![...before.hits.d1149].every(x => before.hits.d18.has(x))) {
  throw new Error(`d1149/d18 states before mismatch: ${[...before.hits.d1149]} vs ${[...before.hits.d18]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '目録に無いことを誰のものでもないことにも、封を開けて確かめる理由にもせず、封は封のまま渡すことにした言い直しだった。俺は封筒を、そっと差し出した。', jump: 'd18' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1149)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d18, before.hits.d18)) {
  throw new Error(`d18 merge mismatch: ${[...after.hits.d18]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1149->d${START}, merge d18; states=${before.hits.d1149.size}; ends=${ends.join(',')}`);
