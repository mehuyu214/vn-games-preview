// W2 質的改善：優奈編 plan=1 回収（d1572 branch then、d1573-d1578）の
// 「落ち着いて渡せるの。自然に、いつもの席で。」への履行欠落解消。
// 落ち着いて渡せることを作戦の成果の確定にも、自然に渡せることを
// 渡す資格の証明にもせず、震える日も彼女の手で渡す選び直し
// d3038-d3058 を plan=1 経路だけに挿入し、合流 d209 へ接続。
// 診断（2026-12-23 03:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1572 plan=1 回収を照合した。plan 選択直後の
// d2782-d2803 で悠太は作戦を待つ条件にも感謝の成立にもしないと選び直し、
// d2803 は「作戦を練ろうと言ってくれたから、落ち着いて渡せるの」と後で
// 読まれる手にもされず、と閉じる。だが回収の plan=1 経路では優奈が
// 「作戦を練ろうと言ってくれたから、落ち着いて渡せるの。自然に、
// いつもの席で。」（d1573-d1578）と言い切ったまま d209「配達の日」へ
// 直行していた。「落ち着いて渡せるの」は明日の彼女の言葉のはずが、
// その場で言い直されなければ、落ち着くことが作戦の成果の確定や、
// 自然でなければ渡せない資格の証明として閉じてしまう。
// 既存の選び直しとの切り分け：d2782-d2803 が作戦を待つ条件にも感謝の
// 成立にもしない軸、d2678-d2712 が明日渡そうを押す言葉にも置いていく
// 言葉にもしない軸であるのに対し、ここでは回収台詞の中身そのもの——
// 落ち着いて渡せることを作戦の成果の確定にも自然さの資格にもせず、
// 震える日も彼女の手で渡すこと——という渡し方の帰属の軸が別である
// ことを現行テキストで確認して対象にした（「落ち着いた人」「震える日」
// 「震えても」「私の手なの」「その手の隣で」「落ち着くかは」は優奈編に
// 未使用）。
// 対応：d1578 の jump を d209 から新規場面へ付け替え、plan=1 経路
// だけに挿入した（d1572 の branch 自体は不変。plan=0 経路は
// d1579-d1584 から従来どおり d209 へ合流）。
// 新規場面では悠太が「落ち着いて、渡せるんですね」と受け取り直し、
// 優奈が「震える日も、私なの」と小さく衝突する。悠太は落ち着けば
// 渡せると決めていたと認め、優奈の「震えても、渡すの。私の手なの」へ
// 「その手の隣で待ちます。落ち着いた人と決めつけません」と選び直す。
// 優奈は「じゃあ、明日は、いつもの席で、自然に、渡すの」と受ける。
// 地の文で落ち着いて渡せることを作戦の成果の確定にも自然さの資格にも
// しないための手として d209 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1578 へ到達する
// 状態が plan=1 のみ・d209 へ到達する状態が plan 0/1 であること、
// 変更後に新規場面へ到達する状態が plan=1 のみ・d209 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d3038', '', '「落ち着いて渡せるの。自然に、いつもの席で」——優奈さんはそう言った。でも落ち着いて渡せることと、落ち着かなければ渡せないことは、同じではないはずだった。', 'd3039'],
  ['d3039', '悠太', '落ち着いて、', 'd3040'],
  ['d3040', '悠太', '渡せる', 'd3041'],
  ['d3041', '悠太', 'んですね', 'd3042'],
  ['d3042', '優奈', '震える日も、', 'd3043', { face: 'sad', char: true }],
  ['d3043', '優奈', '私なの', 'd3044', { face: 'sad', char: true }],
  ['d3044', '悠太', '落ち着けば', 'd3045'],
  ['d3045', '悠太', '渡せると', 'd3046'],
  ['d3046', '悠太', '決めてました', 'd3047'],
  ['d3047', '優奈', '震えても、', 'd3048', { face: 'serious', char: true }],
  ['d3048', '優奈', '渡すの', 'd3049', { face: 'serious', char: true }],
  ['d3049', '優奈', '私の手なの', 'd3050', { face: 'serious', char: true }],
  ['d3050', '悠太', 'その手の隣で', 'd3051'],
  ['d3051', '悠太', '待ちます', 'd3052'],
  ['d3052', '悠太', '落ち着いた人と', 'd3053'],
  ['d3053', '悠太', '決めつけません', 'd3054'],
  ['d3054', '優奈', 'じゃあ、明日は', 'd3055', { face: 'smile', char: true }],
  ['d3055', '優奈', 'いつもの席で、', 'd3056', { face: 'smile', char: true }],
  ['d3056', '優奈', '自然に、', 'd3057', { face: 'smile', char: true }],
  ['d3057', '優奈', '渡すの', 'd3058', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1572');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'plan', min: 1, then: 'd1573', else: 'd1579' })) {
  throw new Error(`d1572 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1578');
if (!tail || tail.name !== '優奈' || tail.text !== 'いつもの席で。' || tail.jump !== 'd209') {
  throw new Error(`d1578 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d209').slice().sort().join(',') !== 'd1578,d1584') {
  throw new Error(`d209 predecessors mismatch: ${JSON.stringify(predsOf('d209'))}`);
}
if (predsOf('d1578').join(',') !== 'd1577') {
  throw new Error(`d1578 predecessors mismatch: ${JSON.stringify(predsOf('d1578'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 3038) throw new Error(`unexpected id >= d3038: ${n.id}`);
}
const checks = [
  ['d1573', '作戦を練ろうと'],
  ['d1576', '渡せるの。'],
  ['d2803', '待つ条件にも感謝の成立にもしない'],
  ['d2712', '押す言葉にも置いていく言葉にもしない'],
  ['d209', '配達の日。園田さんはいつもの席で'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['落ち着いた人', '震える日', '震えても', '私の手なの', 'その手の隣で', '落ち着くかは']) {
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
  const hits = { d3038: new Set(), d1578: new Set(), d209: new Set() };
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
if (before.hits.d1578.size === 0 || ![...before.hits.d1578].every(s => s === 'plan=1')) {
  throw new Error(`d1578 states before mismatch: ${[...before.hits.d1578]}`);
}
if (!before.hits.d209.has('plan=0') || !before.hits.d209.has('plan=1')) {
  throw new Error(`d209 states before mismatch: ${[...before.hits.d209]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1578').jump = 'd3038';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3058', name: '', text: '作戦を練ろうと言ったことを、「落ち着いて渡せるの」で作戦の成果が確定した完了宣言にしたことにも、「自然に、いつもの席で」で自然でなければ渡せない資格の証明にしたことにもせず、彼女が自分の言葉で「私の手なの」と言える明日が作戦の成果にされず、「落ち着いて渡せるの」と後で読まれる証明にもされず、震える日も彼女の手で渡すままであるよう、落ち着いて渡せることを作戦の成果の確定にも自然さの資格にもしないための手だった。配達の日の朝、優奈さんは詩集を両手で持った。', jump: 'd209' });

const after = explore();
if (![...after.hits.d3038].every(s => s === 'plan=1') || after.hits.d3038.size === 0) {
  throw new Error(`d3038 states mismatch: ${[...after.hits.d3038]}`);
}
if (!after.hits.d209.has('plan=0') || !after.hits.d209.has('plan=1')) {
  throw new Error(`d209 merge mismatch: ${[...after.hits.d209]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d209').slice().sort().join(',') !== 'd1584,d3058') {
  throw new Error(`d209 predecessors after edit mismatch: ${JSON.stringify(predsOf('d209'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d3038-d3058 (${SCENE.length + 1} nodes), d1578->d3038, merge d209; ends=${[...after.endsReached].join(',')}`);
