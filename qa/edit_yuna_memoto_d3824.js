// W2 質的改善：優奈編 d95 区間（長地の文なし28ノード）の履行欠落解消。
// 榊さんは祖母・榊梓の痕跡を尋ね、白鳥館長は「目元が、よく似ています」と
// 言ったまま奥へ戻る地の文（d100）へ直行していた。そのままでは似ている
// ことが祖母に会えた代わりや痕跡を聞く資格として閉じてしまう。
// 似ていることを祖母の代わりにも、似ていない所を切り捨てる理由にも
// せず、目元は目元のまま置く選び直し d3824 以降を d1292 の直後に挿入し、
// d100 へ接続する。
// 診断（2027-01-02 21:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び
// 直しがある処理済み区間と告白・手紙開封・ED直前・H等の山場区間、
// 選択直前の区間を除いた28ノードの優奈編 d95 区間を現行テキストで
// 確認した。区間直前の d3554 以降は優奈さんの「お力にはなれません」を
// 嘘つきにすることにも飲み込むことにもしない軸、区間直後の d100 以降は
// 館長の掴めなさと榊さんの名刺、その後の d3790 以降は憧れを断定の根拠
// にも身内を私物化の理由にもしない軸であるのに対し、ここでは
// 「目元がよく似ています」の受け取り方——祖母の代わりにするのか、
// 目元だけと切り捨てるのか——という軸が別であることを確認した
// （新規フレーズ「目元だけ」「似ていること」「切り捨てる」は優奈編に
// 未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1292 到達状態が d100 到達状態の
// 部分集合であること、変更後に新規場面到達状態が d1292 と同集合で
// d100 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「目元が、よく似ています」——白鳥館長の言葉が、カウンターに残った。似ていることが、祖母に会えた代わりになるわけではなかった。かといって、目元だけだと切り捨てれば、榊さんがここまで来た理由まで軽くなってしまう気がした。'],
  ['榊', '似て、いますか'],
  ['白鳥', '目元だけ、'],
  ['白鳥', 'ですよ'],
  ['榊', '目元だけ、か'],
  ['悠太', '（似ていることが）'],
  ['悠太', '（祖母の代わりに）'],
  ['悠太', '（なるわけじゃ）'],
  ['悠太', '（ない）'],
  ['悠太', '（似ていない所も）'],
  ['悠太', '（切り捨てる）'],
  ['悠太', '（理由にも）'],
  ['悠太', '（ならない）'],
  ['榊', '……ありがとう'],
  ['榊', 'ございます'],
  ['白鳥', 'ふふ'],
];
const START = 3824;

const anchor = g.scenes.find(x => x.id === 'd1292');
if (!anchor || anchor.name !== '白鳥' || anchor.text !== 'よく似ています' || anchor.jump !== 'd100') {
  throw new Error(`d1292 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d95', '祖母は昔、'],
  ['d97', '孫の、榊悠真です。'],
  ['d470', '目元が、'],
  ['d100', '館長はそう言って'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['目元だけ', '似ていること', '切り捨てる']) {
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
  const hits = { ['d' + START]: new Set(), d1292: new Set(), d100: new Set() };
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
if (before.hits.d1292.size === 0 || ![...before.hits.d1292].every(x => before.hits.d100.has(x))) {
  throw new Error(`d1292/d100 states before mismatch: ${[...before.hits.d1292]} vs ${[...before.hits.d100]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '似ていることを祖母の代わりにも、似ていない所を切り捨てる理由にもせず、目元は目元のまま置く言い直しだった。榊さんは小さく頭を下げた。', jump: 'd100' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1292)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d100, before.hits.d100)) {
  throw new Error(`d100 merge mismatch: ${[...after.hits.d100]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1292->d${START}, merge d100; states=${before.hits.d1292.size}; ends=${ends.join(',')}`);
