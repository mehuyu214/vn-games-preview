// W2 質的改善：セレナ編 e951 truth then 経路の回収台詞
// 「あの日、認められたいと本音を言ってくださいました。
// あの言葉が、明日の判定を支えます」への履行欠落解消。
// 支えますと言われたことを、彼女が明日も支え続けなければ
// ならない務めにも、支えられない日を裏切り・言葉不足にも
// せず、支える日も支えられない日も彼女の言葉のまま受け取る
// 選び直し e2862 以降をこの経路だけに挿入し、共通場面
// e1998 へ接続。
// 診断（2026-12-28 21:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e951 truth then 経路
// e952-e958 は回収台詞7ノードのみで共通場面 e1998 へ直行
// していた。分岐直前の e1641-e1675 は支えるを本音の手柄・
// 根拠にせず所有しない軸、共通場面 e1998 以降は支えますを
// 明日の合格の予告として先取りしない軸、元の選択場面
// e2295-e2313 は認められたいを合格の判定・試される資格に
// しない軸であるのに対し、ここでは「あの言葉が、明日の
// 判定を支えます」の扱い——支えますと言われたことが明日も
// 支え続けなければならない務めになるのでも、支えられない
// 日が裏切りや言葉不足になるのでもない——という軸が別で
// あることを現行テキストで確認した（新規フレーズ
// 「支えなきゃ」「務め」「支えられない」「支えてくれる」
// 「明日も支え」はセレナ編に未使用）。
// 対応：e958 の jump を e1998 から新規場面へ付け替え、この
// 経路だけに挿入した（e951 の branch 自体は不変。else 経路
// は e965 から従来どおり e1998 へ合流）。新規場面では悠太が
// 「あの言葉が明日を支えると言ってくれて」と受け取り、
// セレナが「明日も、支えなきゃいけないの？」と小さく衝突
// する。悠太は支えてもらえるなら明日も支えてもらえると
// 思い、支えられない日は言葉が足りないのだと受けていたと
// 認め、セレナの「支えるのは、私の言葉ですわ」「支えられ
// ない日も、私の言葉ですわ」へ「支える日も、支えられない
// 日も、務めにしません」「明日は、明日の言葉で受けます」と
// 選び直し、セレナは「じゃあ、明日の判定を聞いてください」
// 「あの言葉が、明日の判定を支えます」と受ける（e1998 の
// 「明日の判定を支えます」とも接続）。地の文で支えることを
// 務めにも支えられない日を裏切りにもせず e1998 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e958 へ到達する状態が
// truth>=1 のみ・e1998 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e1998 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、認められたいと本音を言ってくださいました。あの言葉が、明日の判定を支えます」——セレナはそう言った。支えますと言われたことが、明日の前に立っていた。'],
  ['悠太', 'あの言葉が'], ['悠太', '明日を支えると'],
  ['悠太', '言ってくれて'],
  ['セレナ', '明日も、支え', 'sad'], ['セレナ', 'なきゃいけないの？', 'sad'],
  ['悠太', '支えてもらえる'], ['悠太', 'なら、明日も'],
  ['悠太', '支えてもらえると'], ['悠太', '思っていました'],
  ['悠太', '支えられない'], ['悠太', '日は、言葉が'],
  ['悠太', '足りないのだと'],
  ['セレナ', '支えるのは、', 'sad'], ['セレナ', '私の言葉ですわ', 'sad'],
  ['セレナ', '支えられない', 'sad'], ['セレナ', '日も、私の', 'sad'],
  ['セレナ', '言葉ですわ', 'sad'],
  ['悠太', '支える日も、'], ['悠太', '支えられない'],
  ['悠太', '日も、務めに'], ['悠太', 'しません'],
  ['悠太', '明日は、明日の'], ['悠太', '言葉で受けます'],
];
const TAIL = [
  ['セレナ', 'じゃあ、明日の', 'smile'], ['セレナ', '判定を聞いて', 'smile'],
  ['セレナ', 'ください', 'smile'],
  ['悠太', 'はい。明日の'], ['悠太', '言葉で'],
  ['悠太', '向き合います'],
  ['セレナ', 'あの言葉が、', 'smile'], ['セレナ', '明日の判定を', 'smile'],
  ['セレナ', '支えます', 'smile'],
];
const START = 2862;

const br = g.scenes.find(x => x.id === 'e951');
if (!br || !br.branch || br.branch.flag !== 'truth' || br.branch.min !== 1 ||
    br.branch.then !== 'e952' || br.branch.else !== 'e959') {
  throw new Error(`e951 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e958');
if (!tail || tail.name !== 'セレナ' || tail.text !== '支えます。' || tail.jump !== 'e1998') {
  throw new Error(`e958 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e1998').slice().sort();
if (predsBefore.join(',') !== 'e958,e965') {
  throw new Error(`e1998 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e958', '支えます'],
  ['e1675', '所有しない'],
  ['e1998', '予告として先取り'],
  ['e2313', '試される資格'],
  ['e965', '違いますわ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['支えなきゃ', '務め', '支えられない', '支えてくれる', '明日も支え']) {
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
  const hits = { ['e' + START]: new Set(), e958: new Set(), e1998: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`truth=${f.truth || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e958.size === 0 || ![...before.hits.e958].every(isThen)) {
  throw new Error(`e958 states before mismatch: ${[...before.hits.e958]}`);
}
if (![...before.hits.e1998].some(isThen) || ![...before.hits.e1998].some(s => !isThen(s))) {
  throw new Error(`e1998 states before mismatch: ${[...before.hits.e1998]}`);
}

g.scenes.find(x => x.id === 'e958').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日、認められたいと本音を言ったことも、彼女が自分の言葉で「あの言葉が、明日の判定を支えます」と言えることも、「あの言葉が明日を支えると言ってくれて」と明日も支え続けなければならない務めにせず、支えられない日を裏切りや言葉不足として受けもせず、彼女が自分の言葉で「支えるのは、私の言葉ですわ」「支えられない日も、私の言葉ですわ」と言えるよう、支える日も支えられない日も務めにせず、明日は明日の言葉で受けるための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e1998' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isThen)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e1998].some(isThen) || ![...after.hits.e1998].some(s => !isThen(s))) {
  throw new Error(`e1998 merge mismatch: ${[...after.hits.e1998]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e1998').slice().sort();
const expected = predsBefore.filter(id => id !== 'e958').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e1998 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e958->e${START}, merge e1998; e958 states=${[...before.hits.e958].join(' ')}; ends=${[...after.endsReached].join(',')}`);
