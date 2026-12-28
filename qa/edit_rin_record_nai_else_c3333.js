// W2 質的改善：凛編 c145 record else 経路（あの夜、言われた
// 通りフォルダを消し、アクセスログが残っていない経路）の
// 履行欠落解消。無い記録を、訂正文書を一緒に書くことで
// 償う対象にも、消したことを一緒に書く資格の証明にもせず、
// 無い記録は無いまま、照合担当として一緒に書く選び直し
// c3333 以降をこの経路だけに挿入し、共通場面 c150 へ接続。
// 診断（2026-12-29 07:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のうち c2618 close else 経路 c2619-c2635
// は既にコーヒーの合格・起こす合図の選び直しが入っており
// 軸が重なるため見送り、c145 record else 経路を確認した。
// else 経路は分岐直前の汎用選び直し c2201-c2235（責任の
// 肩代わりをしない軸）の後、ログ提示の then 経路 c146-c740
// を経ずに共通場面 c150「訂正文書、俺も一緒」へ直行して
// いた。元の選択場面 c2505 以降は忘れたこと・感謝の軸、
// 後段 c1403 else の c3020 以降は消したフォルダと残せな
// かった気持ちの軸、c1416 else の c3062 以降は消えた記録と
// 始まった私たちの軸であるのに対し、ここでは照合提出の
// 場面で証拠のログが無いこと——一緒に書く申し出が、消した
// ことへの償いや、無い分の埋め合わせになるのではない——
// という軸が別であることを現行テキストで確認した（新規
// フレーズ「償い」「無い記録」「記録は無い」「一緒に書くの
// は」は凛編に未使用）。
// 対応：c145 の branch.else を c150 から新規場面へ付け替え、
// else 経路だけに挿入した（then 経路は c740 から従来どおり
// c150 へ合流）。新規場面では悠太が「ログが無い分、俺が
// 一緒に書けば」と言いかけて衝突し、凛が「無い記録は、
// 無いままよ」と返す。悠太は一緒に書けば消した分を返せる
// と思っていたと認め、凛の「訂正文書は、償いじゃないの」
// 「一緒に書くのは、照合担当だからよ」へ「無い記録を、
// 一緒に書くことで埋めません」「照合担当として、一緒に
// 書きます」と選び直し、凛は「うん、それでいいの」と
// 受ける。地の文で無い記録を償いにも埋め合わせにもせず
// c150 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c145 の else 側へ到達する
// 状態が record<1 のみ・c150 へ到達する状態が両経路である
// こと、変更後に新規場面へ到達する状態が同条件のみ・c150
// へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', 'あの夜のアクセスログは、無かった。言われた通り、フォルダを消したのは俺だった。照合結果の提出が迫る机の上で、無い記録の場所だけが、静かに空いていた。'],
  ['悠太', 'ログが無い分、'],
  ['悠太', '俺が一緒に'],
  ['悠太', '書けば、と'],
  ['悠太', '思ってました'],
  ['凛', '無い記録は、', 'serious'],
  ['凛', '無いままよ', 'serious'],
  ['悠太', '一緒に書けば、'],
  ['悠太', '消した分を'],
  ['悠太', '返せると'],
  ['悠太', '思ってました'],
  ['凛', '訂正文書は、', 'serious'],
  ['凛', '償いじゃないの', 'serious'],
  ['凛', '一緒に書くのは、', 'serious'],
  ['凛', '照合担当だからよ', 'serious'],
  ['悠太', '無い記録を、'],
  ['悠太', '一緒に書くことで'],
  ['悠太', '埋めません'],
  ['悠太', '照合担当として、'],
  ['悠太', '一緒に書きます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'],
  ['凛', 'いいの', 'smile'],
];
const START = 3333;

const br = g.scenes.find(x => x.id === 'c145');
if (!br || !br.branch || br.branch.flag !== 'record' || br.branch.min !== 1 ||
    br.branch.then !== 'c146' || br.branch.else !== 'c150') {
  throw new Error(`c145 branch mismatch: ${JSON.stringify(br)}`);
}
const merge = g.scenes.find(x => x.id === 'c150');
if (!merge || merge.name !== '悠太' || merge.text !== '訂正文書、俺も一緒') {
  throw new Error(`c150 mismatch: ${JSON.stringify(merge)}`);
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
const predsBefore = predsOf('c150').slice().sort();
if (predsBefore.join(',') !== 'c145,c740') {
  throw new Error(`c150 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c2235', '肩代わりにせず'],
  ['c740', 'それを。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['償い', '無い記録', '記録は無い', '一緒に書くのは']) {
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
  const hits = { ['c' + START]: new Set(), c145: new Set(), c150: new Set() };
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
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (![...before.hits.c145].some(isThen) || ![...before.hits.c145].some(s => !isThen(s))) {
  throw new Error(`c145 states before mismatch: ${[...before.hits.c145]}`);
}
if (![...before.hits.c150].some(isThen) || ![...before.hits.c150].some(s => !isThen(s))) {
  throw new Error(`c150 states before mismatch: ${[...before.hits.c150]}`);
}

br.branch.else = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '言われた通りフォルダを消し、あの夜のアクセスログが無いことも、彼女が自分の言葉で「無い記録は、無いままよ」と言えることも、「ログが無い分、俺が一緒に書けば」と一緒に書くことで消した分を返そうとも、無い記録を訂正文書で埋めようともせず、彼女が自分の言葉で「訂正文書は、償いじゃないの」「一緒に書くのは、照合担当だからよ」と言えるよう、無い記録は無いまま、照合担当として一緒に書くための手だった。凛は通知のファイルを脇へ置き、訂正文書の原稿をこちらへ向けた。', jump: 'c150' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(s => !isThen(s))) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c150].some(isThen) || ![...after.hits.c150].some(s => !isThen(s))) {
  throw new Error(`c150 merge mismatch: ${[...after.hits.c150]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c150').slice().sort();
const expected = ['c740', CLOSE].sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c150 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c145 else->c${START}, merge c150; c${START} states=${[...startHits].join(' ')}; ends=${[...after.endsReached].join(',')}`);
