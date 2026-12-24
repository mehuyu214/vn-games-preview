// W2 質的改善：セレナ編 e966 confess 回収 then 経路（confess>=1、
// e967-e973）の「あの時、好きだと告げた。その言葉が、今夜、
// わたくしをここへ連れて来たのですわ」への履行欠落解消。
// 好きだという言葉が彼女を連れて来たことを、彼女が来たことの
// 成果の証明にも、来ない日を言葉が届かなかった日の証明にもせず、
// 来る日も来ない日もわたくしの足である選び直し e2393-e2413 を
// then 経路だけに挿入し、e219 へ接続。
// 診断（2026-12-24 19:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と
// W2（質的改善の継続）のみで、U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（桜 a973 todo、セレナ e966 confess／
// e1006 love／e1074 serious）を再照合した。a973・e1006 は合流直後に
// 受け取りの選び直し（a1658 以降／e1605 以降）が既にあり、e1074 は
// 独白の回顧で対話の受け取り位置が無い。e966 then 経路の
// 「その言葉が、今夜、わたくしをここへ連れて来たのですわ」自体への
// 受け取りは現在場面に無く、合流後 e219 の夜の訪問場面へ直行して
// いた。直前の e1831 の地の文は今夜を明日の答え・判定の前借りに
// しない枠組みを示すが、言葉が連れて来たことが来たことの成果に
// なる帰属は会話の中で言い直されていなかった。
// 既存の選び直しとの切り分け：e1831 が今夜を明日の答えにしない軸、
// e1676 以降が「やりましょう」の言葉をここまでの手柄にしない軸で
// あるのに対し、ここでは来たことの所有——来る日も来ない日も
// 彼女の足のままで来ること——という軸が別であることを現行
// テキストで確認して対象にした（「連れて来られた」「言葉が届けば」
// 「わたくしの足」「来る日も」「来ない日も」「連れて来るため」
// 「好きだと言ったのは」はセレナ編に未使用）。
// 対応：e973 の jump を e219 から新規場面へ付け替え、then 経路だけに
// 挿入した（e966 の branch 自体は不変。else 経路は従来どおり
// e981 から e219 へ合流）。
// 新規場面では悠太が「その言葉で連れて来られたと思いたいです」と
// 受け取り直し、セレナが「連れて来られたのではありませんわ」と
// 小さく衝突する。悠太は言葉が届けば来てくれると思っていた
// 気持ちを認め、セレナの「来たのはわたくしの足ですわ」「来る日も
// 来ない日もわたくしの足で」へ「好きだと言ったのは連れて来るため
// じゃありません」と選び直す。セレナは「では今夜はわたくしの足で
// いいのですわね」と受ける。地の文で言葉が連れて来たことを来た
// ことの成果の証明にも今夜来たことを好きだと言ったことの成果の
// 証明にもせず足が彼女のままであるよう e219「先生、起きて」へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に e973 へ到達する
// 状態が confess>=1 のみ・e219 へ到達する状態が confess 両型で
// あること、変更後に新規場面へ到達する状態が confess>=1 のみ・
// e219 へ両経路が到達すること・両ED（e455／e560）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e2393', '', '「あの時、好きだと告げた。その言葉が、今夜、わたくしをここへ連れて来たのですわ」——セレナはそう言った。でも言葉が連れて来たことと、彼女が来たことが言葉の成果になることは、同じではなかった。', 'e2394'],
  ['e2394', '悠太', 'その言葉で', 'e2395'],
  ['e2395', '悠太', '連れて来られたと', 'e2396'],
  ['e2396', '悠太', '思いたいです', 'e2397'],
  ['e2397', 'セレナ', '連れて来られたの', 'e2398', { face: 'serious', char: true }],
  ['e2398', 'セレナ', 'ではありませんわ', 'e2399', { face: 'serious', char: true }],
  ['e2399', '悠太', '言葉が届けば', 'e2400'],
  ['e2400', '悠太', '来てくれると', 'e2401'],
  ['e2401', '悠太', '思ってました', 'e2402'],
  ['e2402', 'セレナ', '来たのは', 'e2403', { face: 'serious', char: true }],
  ['e2403', 'セレナ', 'わたくしの足ですわ', 'e2404', { face: 'serious', char: true }],
  ['e2404', 'セレナ', '来る日も', 'e2405', { face: 'serious', char: true }],
  ['e2405', 'セレナ', '来ない日も', 'e2406', { face: 'serious', char: true }],
  ['e2406', 'セレナ', 'わたくしの足で', 'e2407', { face: 'serious', char: true }],
  ['e2407', '悠太', '好きだと言ったのは', 'e2408'],
  ['e2408', '悠太', '連れて来るため', 'e2409'],
  ['e2409', '悠太', 'じゃありません', 'e2410'],
  ['e2410', 'セレナ', 'では今夜は', 'e2411', { face: 'smile', char: true }],
];
const CLOSING = ['e2411', 'セレナ', 'わたくしの足で', 'e2412', { face: 'smile', char: true }];

const branchNode = g.scenes.find(x => x.id === 'e966');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'confess', min: 1, then: 'e967', else: 'e974' })) {
  throw new Error(`e966 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e973');
if (!tail || tail.name !== 'セレナ' || tail.text !== '来たのですわ。' || tail.jump !== 'e219') {
  throw new Error(`e973 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e219').slice().sort().join(',') !== 'e973,e981') {
  throw new Error(`e219 predecessors mismatch: ${JSON.stringify(predsOf('e219'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= 2393) throw new Error(`unexpected id >= e2393: ${n.id}`);
}
const checks = [
  ['e969', '言ってくださった'],
  ['e972', 'ここへ連れて'],
  ['e981', 'ここへ来ましたわ'],
  ['e219', '先生、起きて'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['連れて来られた', '言葉が届けば', 'わたくしの足', '来る日も', '来ない日も', '連れて来るため', '好きだと言ったのは']) {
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
  const hits = { e2393: new Set(), e973: new Set(), e219: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`confess=${f.confess || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e973.size === 0 || ![...before.hits.e973].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`e973 states before mismatch: ${[...before.hits.e973]}`);
}
if (![...before.hits.e219].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.e219].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e219 states before mismatch: ${[...before.hits.e219]}`);
}
const ALL = [...SCENE, CLOSING,
  ['e2412', 'セレナ', 'いいのですわね', 'e2413', { face: 'smile', char: true }]];
for (const [id, name, text] of ALL) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e973').jump = 'e2393';
for (const [id, name, text, jump, extra] of ALL) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'e2413', name: '', text: '好きだと告げたことを、「その言葉が、今夜、わたくしをここへ連れて来たのですわ」で言葉が連れて来たことが来たことの成果の証明にせず、その言葉で連れて来られたと思いたい気持ちを彼女の言葉で帳消しにもせず、彼女が自分の言葉で「では今夜はわたくしの足でいいのですわね」と言える足が彼女のままであるよう、言葉が連れて来たことを来たことの成果の証明にも、今夜来たことを好きだと言ったことの成果の証明にもしないための手だった。セレナは扉の前で、小さく息を吐いた。', jump: 'e219' });
const after = explore();
if (![...after.hits.e2393].every(s => +s.split('=')[1] >= 1) || after.hits.e2393.size === 0) {
  throw new Error(`e2393 states mismatch: ${[...after.hits.e2393]}`);
}
if (![...after.hits.e219].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.e219].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e219 merge mismatch: ${[...after.hits.e219]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e219').slice().sort().join(',') !== 'e2413,e981') {
  throw new Error(`e219 predecessors after edit mismatch: ${JSON.stringify(predsOf('e219'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e2393-e2413 (${ALL.length + 1} nodes), e973->e2393, merge e219; ends=${[...after.endsReached].join(',')}`);
