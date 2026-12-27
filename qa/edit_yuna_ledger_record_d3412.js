// W2 質的改善：優奈編 d1512 ledger then 経路の回収台詞
// 「あの時、台帳を調べたいって言ってくれた。記録が、祖母の
// 気持ちを教えてくれたの。」への履行欠落解消。
// 記録が教えてくれたことを、記録が祖母の代わりに語ったことにも、
// 読めない頁を祖母が黙った証拠にもせず、教えてくれた頁も
// 読めない頁もそのまま受け取る選び直し d3412 以降をこの経路
// だけに挿入し、d2451 へ接続。
// 診断（2026-12-28 02:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。全5作品の分岐経路を
// 再走査したところ、d1512 then 経路 d1513-d1518 は回収台詞6ノード
// のみで合流点 d2451（祖母の届いた結果で今日を決めない選び直し）
// へ直行していた。分岐直前の d2287 は祖母の気持ちを調べ方や
// 聞き方の成果にしない軸、合流直後の d2451 以降は届いた結果で
// 彼女の今日を決めない軸であるのに対し、ここでは「記録が
// 教えてくれた」ことの扱い——記録が祖母の代わりに語るのではなく、
// 読めない頁も祖母の一部である——という記録と祖母の帰属の軸が
// 別であることを現行テキストで確認した（新規フレーズは優奈編に
// 未使用であることを機械確認）。
// 対応：d1518 の jump を d2451 から新規場面へ付け替え、この経路
// だけに挿入した（d1512 の branch 自体は不変。else 経路は d1524
// から従来どおり d2451 へ合流）。新規場面では悠太が「台帳が全部
// 教えてくれたんですね」と受け取り、優奈が「記録に、祖母の
// 代わりに語らせないで」と小さく衝突する。悠太は分かった気がして
// 頁に答えを求めたと認め、優奈の「教えてくれた頁も、読めない
// 頁も、祖母なの」へ「記録に祖母を語らせません。教えてくれた
// 頁も、読めない頁もそのまま受け取ります」と選び直し、優奈は
// 「うん、台帳は頁のまま、祖母は祖母なの」と受ける。
// 地の文で記録を祖母の代わりに語らせず d2451 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1518 へ到達する状態が
// ledger>=1 のみ・d2451 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・d2451 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「あの時、台帳を調べたいって言ってくれた。記録が、祖母の気持ちを教えてくれたの。」——優奈さんはそう言った。台帳と、記録と、祖母が、並んでいた。'],
  ['悠太', '台帳が全部'], ['悠太', '教えて'],
  ['悠太', 'くれたんですね'],
  ['優奈', '記録に、', 'serious'], ['優奈', '祖母の代わりに', 'serious'],
  ['優奈', '語らせないで', 'serious'],
  ['悠太', '分かった気が'], ['悠太', 'して、頁に'],
  ['悠太', '答えを'], ['悠太', '求めました'],
  ['優奈', '教えてくれた', 'sad'], ['優奈', '頁も、', 'sad'],
  ['優奈', '読めない', 'sad'], ['優奈', '頁も、', 'sad'],
  ['優奈', '祖母なの', 'sad'],
  ['悠太', '記録に祖母を'], ['悠太', '語らせません'],
  ['悠太', '教えてくれた'], ['悠太', '頁も、'],
  ['悠太', '読めない頁も'], ['悠太', 'そのまま'],
  ['悠太', '受け取ります'],
];
const TAIL = [
  ['優奈', 'うん、', 'smile'], ['優奈', '台帳は', 'smile'],
  ['優奈', '頁のまま、', 'smile'], ['優奈', '祖母は', 'smile'],
  ['優奈', '祖母なの', 'smile'],
];
const START = 3412;

const br = g.scenes.find(x => x.id === 'd1512');
if (!br || !br.branch || br.branch.flag !== 'ledger' || br.branch.min !== 1 ||
    br.branch.then !== 'd1513' || br.branch.else !== 'd1519') {
  throw new Error(`d1512 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'd1518');
if (!tail || tail.name !== '優奈' || tail.text !== '教えてくれたの。' || tail.jump !== 'd2451') {
  throw new Error(`d1518 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('d2451').slice().sort();
if (predsBefore.join(',') !== 'd1518,d1524') {
  throw new Error(`d2451 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
const checks = [
  ['d1513', '台帳を'], ['d1516', '記録が、祖母の'],
  ['d2287', '調べ方や聞き方の成果にしない'],
  ['d2451', '祖母の届いた結果で今日を決めれば'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['代わりに語らせ', '語らせないで', '語らせません', '読めない頁', '頁のまま', '祖母は祖母', '答えを求め', '台帳が全部']) {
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
  const hits = { ['d' + START]: new Set(), d1518: new Set(), d2451: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`ledger=${f.ledger || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.d1518.size === 0 || ![...before.hits.d1518].every(isTarget)) {
  throw new Error(`d1518 states before mismatch: ${[...before.hits.d1518]}`);
}
if (![...before.hits.d2451].some(isTarget) || ![...before.hits.d2451].some(s => !isTarget(s))) {
  throw new Error(`d2451 states before mismatch: ${[...before.hits.d2451]}`);
}

g.scenes.find(x => x.id === 'd1518').jump = 'd' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '台帳を調べたいと言ったあの時も、記録が祖母の気持ちを教えてくれた今日も、記録が祖母の代わりに語ったことにも、読めない頁を祖母が黙った証拠にもせず、彼女が自分の言葉で「台帳は頁のまま、祖母は祖母なの」と言えるよう、教えてくれた頁も読めない頁もそのまま受け取るための手だった。優奈さんはカウンターの向こうで、小さく息を吐いた。', jump: 'd2451' });
const after = explore();
const startHits = after.hits['d' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`d${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.d2451].some(isTarget) || ![...after.hits.d2451].some(s => !isTarget(s))) {
  throw new Error(`d2451 merge mismatch: ${[...after.hits.d2451]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('d2451').slice().sort();
const expected = predsBefore.filter(id => id !== 'd1518').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`d2451 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${ALL.length + 1} nodes), d1518->d${START}, merge d2451; d1518 states=${[...before.hits.d1518].join(' ')}; ends=${[...after.endsReached].join(',')}`);
