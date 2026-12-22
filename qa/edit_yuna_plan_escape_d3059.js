// W2 質的改善：優奈編 plan=0 回収（d1572 branch else、d1579-d1584）の
// 「今日ここに立ててるの。もう、逃げない。」への履行欠落解消。
// もう逃げないことを、逃げた日の証明にも逃げない人の資格にもせず、
// 逃げたい日も彼女の足で戻る選び直し d3059-d3079 を plan=0 経路だけに
// 挿入し、合流 d209 へ接続。
// 診断（2026-12-23 04:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1572 plan=0 回収を照合した。明日渡そうと
// 言ったことへの回収として優奈が「明日渡そうと言ってくれたから、今日
// ここに立ててるの。もう、逃げない。」（d1579-d1584）と言い切ったまま
// d209「配達の日」へ直行していた。「もう、逃げない」は明日の彼女の
// 言葉のはずが、その場で言い直されなければ、今日立てていることが
// 逃げた日の証明や、逃げない人でなければ渡せない資格の証明として
// 閉じてしまう。
// 既存の選び直しとの切り分け：d2678-d2712 が明日渡そうを押す言葉にも
// 置いていく言葉にもしない軸、d3038-d3058 が plan=1 側で落ち着いて
// 渡せることを作戦の成果の確定にも自然さの資格にもしない軸であるのに
// 対し、ここでは回収台詞の中身そのもの——もう逃げないことを逃げた日の
// 証明にも逃げない人の資格にもせず、逃げたい日も彼女の足で戻ること——
// という立ち方の帰属の軸が別であることを現行テキストで確認して対象に
// した（「逃げたい日」「逃げても」「私の足なの」「その足の隣で」
// 「逃げない人」「今日立てる」は優奈編に未使用）。
// 対応：d1584 の jump を d209 から新規場面へ付け替え、plan=0 経路
// だけに挿入した（d1572 の branch 自体は不変。plan=1 経路は
// d1573-d1578 から d3038-d3058 経由で従来どおり d209 へ合流）。
// 新規場面では悠太が「もう、逃げないんですね」と受け取り直し、優奈が
// 「逃げたい日もあるの」と小さく衝突する。悠太は逃げない人と決めて
// いたと認め、優奈の「逃げても、戻るの。私の足なの」へ「その足の隣で
// 待ちます。逃げない人と決めつけません」と選び直す。優奈は「じゃあ、
// 明日は、いつもの席で、今日立てる私で、渡すの」と受ける。地の文で
// もう逃げないことを逃げた日の証明にも逃げない人の資格にもしないため
// の手として d209 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1584 へ到達する
// 状態が plan=0 のみ・d209 へ到達する状態が plan 0/1 であること、
// 変更後に新規場面へ到達する状態が plan=0 のみ・d209 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3059', '', '「今日ここに立ててるの。もう、逃げない」——優奈さんはそう言った。でも今日立てていることと、逃げたい日が来ないことは、同じではないはずだった。', 'd3060'],
  ['d3060', '悠太', 'もう、', 'd3061'],
  ['d3061', '悠太', '逃げない', 'd3062'],
  ['d3062', '悠太', 'んですね', 'd3063'],
  ['d3063', '優奈', '逃げたい日も', 'd3064', { face: 'sad', char: true }],
  ['d3064', '優奈', 'あるの', 'd3065', { face: 'sad', char: true }],
  ['d3065', '悠太', '逃げない人と', 'd3066'],
  ['d3066', '悠太', '決めてました', 'd3067'],
  ['d3067', '優奈', '逃げても、', 'd3068', { face: 'serious', char: true }],
  ['d3068', '優奈', '戻るの', 'd3069', { face: 'serious', char: true }],
  ['d3069', '優奈', '私の足なの', 'd3070', { face: 'serious', char: true }],
  ['d3070', '悠太', 'その足の隣で', 'd3071'],
  ['d3071', '悠太', '待ちます', 'd3072'],
  ['d3072', '悠太', '逃げない人と', 'd3073'],
  ['d3073', '悠太', '決めつけません', 'd3074'],
  ['d3074', '優奈', 'じゃあ、明日は', 'd3075', { face: 'smile', char: true }],
  ['d3075', '優奈', 'いつもの席で、', 'd3076', { face: 'smile', char: true }],
  ['d3076', '優奈', '今日立てる', 'd3077', { face: 'smile', char: true }],
  ['d3077', '優奈', '私で、', 'd3078', { face: 'smile', char: true }],
  ['d3078', '優奈', '渡すの', 'd3079', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1572');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'plan', min: 1, then: 'd1573', else: 'd1579' })) {
  throw new Error(`d1572 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1584');
if (!tail || tail.name !== '優奈' || tail.text !== '逃げない。' || tail.jump !== 'd209') {
  throw new Error(`d1584 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d209').slice().sort().join(',') !== 'd1584,d3058') {
  throw new Error(`d209 predecessors mismatch: ${JSON.stringify(predsOf('d209'))}`);
}
if (predsOf('d1584').join(',') !== 'd1583') {
  throw new Error(`d1584 predecessors mismatch: ${JSON.stringify(predsOf('d1584'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3059) throw new Error(`unexpected id >= d3059: ${n.id}`);
}
const checks = [
  ['d1579', '明日渡そうと'],
  ['d1582', '立ててるの。'],
  ['d2712', '押す言葉にも置いていく言葉にもしない'],
  ['d3058', '作戦の成果の確定にも自然さの資格にもしない'],
  ['d209', '配達の日。園田さんはいつもの席で'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['逃げたい日', '逃げても', '私の足なの', 'その足の隣で', '逃げない人', '今日立てる']) {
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
  const hits = { d3059: new Set(), d1584: new Set(), d209: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`plan=${f.plan || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1584.size === 0 || ![...before.hits.d1584].every(s => s === 'plan=0')) {
  throw new Error(`d1584 states before mismatch: ${[...before.hits.d1584]}`);
}
if (!before.hits.d209.has('plan=0') || !before.hits.d209.has('plan=1')) {
  throw new Error(`d209 states before mismatch: ${[...before.hits.d209]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1584').jump = 'd3059';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3079', name: '', text: '明日渡そうと言ったことを、「今日ここに立ててるの」で逃げた日があった証明にしたことにも、「もう、逃げない」で逃げない人でなければ渡せない資格の証明にしたことにもせず、彼女が自分の言葉で「私の足なの」と言える明日が逃げた日の証明にされず、「もう、逃げない」と後で読まれる証明にもされず、逃げたい日も彼女の足で戻るままであるよう、もう逃げないことを逃げた日の証明にも逃げない人の資格にもしないための手だった。配達の日の朝、優奈さんは詩集を両手で持った。', jump: 'd209' });

const after = explore();
if (![...after.hits.d3059].every(s => s === 'plan=0') || after.hits.d3059.size === 0) {
  throw new Error(`d3059 states mismatch: ${[...after.hits.d3059]}`);
}
if (!after.hits.d209.has('plan=0') || !after.hits.d209.has('plan=1')) {
  throw new Error(`d209 merge mismatch: ${[...after.hits.d209]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d209').slice().sort().join(',') !== 'd3058,d3079') {
  throw new Error(`d209 predecessors after edit mismatch: ${JSON.stringify(predsOf('d209'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3059-d3079 (${SCENE.length + 1} nodes), d1584->d3059, merge d209; ends=${[...after.endsReached].join(',')}`);
