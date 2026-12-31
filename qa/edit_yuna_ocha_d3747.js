// W2 質的改善：優奈編 d150 区間（長地の文なし57ノード）の履行欠落解消。
// 白鳥館長は「重い話のあとは、お茶に限ります」と言うが、その受け取りが
// ないまま梓さんの後悔の話へ進む。お茶を重い話を流して終わりにする
// 区切りとして受け取れば、話はまだ途中なのに閉じてしまう。かといって
// お茶を断れば、館長の気遣いまで返してしまう。どちらにもせず、お茶は
// お茶のまま、話はまだ途中のまま受け取る選び直し d3747 以降を d790 の
// 直後に挿入し、d154 へ接続する。
// 診断（2027-01-01 03:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長57ノードの優奈編 d150 区間を
// 現行テキストで確認した。区間直前の d3594-d3606 は祖母の後悔を肩代わり
// にも関係ないことにもしない軸、区間末尾の d3704 以降は許可の判子を
// 命令にも条件にもしない軸であるのに対し、ここでは「重い話のあとは、
// お茶に限ります」の受け取り方——お茶で話を流して終わりにするのか、
// 気遣いごと断るのか——という軸が別であることを確認した（新規フレーズ
// 「流しません」「まだ途中です」「お茶はお茶」「話は話」は優奈編に
// 未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d790・d154 へ到達する状態集合が
// 一致すること、変更後に新規場面・d154 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「重い話のあとは、お茶に限ります」——お茶を、重い話を流して終わりにする区切りとして受け取れば、話はまだ途中なのに閉じてしまう。かといってお茶を断れば、館長の気遣いまで返してしまう。優奈さんは、湯呑みに目を落とした。'],
  ['優奈', '館長、お茶で'],
  ['優奈', '流しません'],
  ['白鳥', '流しませんよ'],
  ['優奈', '話は、'],
  ['優奈', 'まだ途中です'],
  ['白鳥', 'お茶はお茶、'],
  ['白鳥', '話は話です'],
];
const START = 3747;

const anchor = g.scenes.find(x => x.id === 'd790');
if (!anchor || anchor.name !== '白鳥' || anchor.text !== '格別なんです' || anchor.jump !== 'd154') {
  throw new Error(`d790 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d474', '重い話のあとは、'],
  ['d154', '閉館ですよ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['流しません', 'まだ途中です', 'お茶はお茶', '話は話']) {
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
  const hits = { ['d' + START]: new Set(), d790: new Set(), d154: new Set() };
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
if (!sameSet(before.hits.d790, before.hits.d154) || before.hits.d790.size === 0) {
  throw new Error(`d790/d154 states before mismatch: ${[...before.hits.d790]} vs ${[...before.hits.d154]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'お茶を、重い話を流して終わりにする区切りにも、気遣いごと断る理由にもせず、お茶はお茶のまま、話はまだ途中のまま受け取るための一息だった。白鳥館長が、静かに微笑んだ。', jump: 'd154' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d790)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d154, before.hits.d154)) {
  throw new Error(`d154 merge mismatch: ${[...after.hits.d154]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d790->d${START}, merge d154; states=${before.hits.d790.size}; ends=${ends.join(',')}`);
