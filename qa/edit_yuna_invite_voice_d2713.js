// W2 質的改善：優奈編 選択肢 d158「榊さんも誘いましょう」
// （invite=1）経路の、決めるのは私ですへの履行欠落解消。誘うことを
// 明日を決めることにも盾に置くことにもしない選び直し d2713-d2737 を
// 挿入し、合流 d163 へ接続
// 診断（2026-12-21 03:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（優奈 d158 の両経路の照合）を実施した。
// 選択直前の d1928-d1962 で優奈は「私の明日を、決めないで」
// （d1937-d1938）、「でも、決めるのは私です」（d1948-d1949）と言い、
// 悠太は「決めるのは、優奈さんです」（d1952-d1953）、「誘うなら、
// 榊さんにも聞きます。盾にせず、隣に立てるか」（d1954-d1958）と
// 約束し、優奈は「二人か、三人か。どちらも、私の明日だね」
// （d1959-d1961）と受けて d1962「明日届けることも、榊さんを誘う
// ことも、優奈さんの明日を奪わず、誰かを盾にせず、彼女が自分の足で
// 届けるための手だった」で d158 へ進む。ところが invite=1 経路では
// 榊の「僕も、ですか。……ありがとう、ございます」（d161-d162）と
// 悠太の「三人で届けましょう。半世紀の手紙を」（d162-d861）のみで、
// 優奈本人の声が一度もなく、そのまま d163 の夜の書庫へ直行していた。
// 「決めるのは私です」の履行——三人で届けることを彼女自身が言い、
// 決めること——も、「榊さんにも聞きます」の履行——盾にせず隣に
// 立てるかを榊本人に聞くこと——も描かれていなかった。三人で、と
// 決めたのは悠太の声のままで、誘うことが彼女の明日を決めることに
// なっていないかも示されないままだった。invite=0 経路には優奈の
// 「明日……はい。逃げません、もう」（d159-d942）という彼女自身の
// 決める声があるのに対し、invite=1 経路は榊の礼と悠太の宣言のみで、
// 三人で届けることが誰の決めた明日なのかも示されないままだった。
// 下流の invite=1 回顧（d1558-d1564「あの日、榊さんも誘ってくれた
// から、明日は三人で届けられるの。一人じゃ、言えなかった」、
// d1661-d1669「三人で、届けられた」、d1721-d1725「三人で、
// 届けられたの。今夜は、二人でいいの」）は誘ってくれたことと
// 言えなかったことを三人で届けられる根拠にするが、経路上の行為は
// 悠太の宣言のみで、彼女が言えた根拠も榊が盾でなく隣に立った根拠も
// 示されないままだった。既存の選び直しとの切り分け：選択直前の
// d1962 が「明日届けることも、榊さんを誘うことも、優奈さんの明日を
// 奪わず、誰かを盾にせず、彼女が自分の足で届けるための手だった」
// という明日か誘うかの判断の軸、後の d2145 が誘うこと／決めることを
// 彼女の言葉が届く保証にしない軸、d2220 が誘うこと／言うことを
// 手柄にしない軸、d2325 が誘ったことを手柄にせず隣にいた自分を
// 消さない軸であるのに対し、ここでは「榊さんも誘いましょう」の
// 中身そのもの——誘うことを、彼女の明日を俺が決めることでも、
// 榊さんを盾に置くことでもなく、彼女が自分の言葉で三人で届けると
// 言い、榊が隣に立つと答えること——という誘うことの帰属の軸が
// 別であることを現行テキストで確認して対象にした（「榊さんは頷いた」
// 「優奈さんの声は」「まだ、なかった」「三人で、と」「決めたのは」
// 「俺の声だった」「三人で、は」「俺が言いました」「言ってくれた、のに」
// 「誘えば、」「決まった気になれ」「榊さんも、」「聞かれていないの」
// 「言っていないの」「盾じゃなく」「隣に立てますか」「隣に、立ちます」
// 「三人で、届けます」「私が、言います」「明日は、私の明日です」
// 「盾に置くこと」「彼女の明日のまま」
// 「明日を決めることにも盾に置くことにもしない」「詩集を両手で抱えた」
// は優奈編に未使用。「決めるのは私です」「決めるのは、」「誘ってくれた」
// は選択直前の彼女の言葉と下流回顧への意図的な回収として再使用する）。
// 対応：d861 の jump を d163 から新規場面へ付け替え、invite=1 経路
// だけに挿入した（invite=0 経路は d896 から従来どおり d163 へ合流）。
// 新規場面では頷いた榊の前で、優奈の声がまだないことに気づいた悠太が
// 「三人で、は俺が言いました。決めるのは、優奈さんです」と言い直しに
// かかるが、優奈は「言ってくれた、のに」と小さく衝突する。悠太は
// 「誘えば、三人で決まった気になれました」と決めた気の正体を認め、
// 優奈は「榊さんも、聞かれていないの。私も、言っていないの」と
// 本音を口にする。悠太は「榊さん、盾じゃなく隣に立てますか」と
// 向き合い方を選び直し、榊は「隣に、立ちます。手紙は、優奈さんが
// 渡すものです」と答える。優奈は「三人で、届けます。私が、言います。
// 明日は、私の明日です」と受ける。地の文「榊さんを誘うことを、
// 優奈さんの明日を俺が決めることにも、榊さんを盾に置くことにもせず、
// 彼女が自分の言葉で『決めるのは私です』と言える明日を俺の
// 『三人で』で済ませず、『誘ってくれた』と後で読まれる手にもされず、
// 三人で届けることが彼女の明日のままであるよう、誘うことを明日を
// 決めることにも盾に置くことにもしないための手だった。榊さんは
// 頷き、優奈さんは詩集を両手で抱えた」で d163 へ接続した。d163 の
// 夜の書庫は彼女自身が三人で届けると言った夜の続きとして、下流回顧の
// 「誘ってくれたから三人で届けられる」は彼女の声で決めた行為として
// 地続きになった。選択肢・フラグ・既存セーブ互換は不変、台詞は
// 9字以内、ノードID不変、全員成人・合意あり維持。edit スクリプトの
// フラグ付き状態探索で、変更前に d861 へ到達する状態が invite=1 のみ・
// d163 へ到達する状態が invite 0/1 であること、変更後に新規場面へ
// 到達する状態が invite=1 のみ・d163 へ両経路が到達すること・
// 両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2713', '', '榊さんは頷いた。だが優奈さんの声は、まだなかった。三人で、と決めたのは俺の声だった。彼女の明日を、俺が先に決めていた。', 'd2714'],
  ['d2714', '悠太', '三人で、は', 'd2715'],
  ['d2715', '悠太', '俺が言いました', 'd2716'],
  ['d2716', '悠太', '決めるのは、', 'd2717'],
  ['d2717', '悠太', '優奈さんです', 'd2718'],
  ['d2718', '優奈', '言ってくれた、のに', 'd2719', { face: 'sad', char: true }],
  ['d2719', '悠太', '誘えば、', 'd2720'],
  ['d2720', '悠太', '三人で決まった', 'd2721'],
  ['d2721', '悠太', '気になれました', 'd2722'],
  ['d2722', '優奈', '榊さんも、', 'd2723', { face: 'serious', char: true }],
  ['d2723', '優奈', '聞かれていないの', 'd2724', { face: 'serious', char: true }],
  ['d2724', '優奈', '私も、', 'd2725', { face: 'serious', char: true }],
  ['d2725', '優奈', '言っていないの', 'd2726', { face: 'serious', char: true }],
  ['d2726', '悠太', '榊さん、', 'd2727'],
  ['d2727', '悠太', '盾じゃなく', 'd2728'],
  ['d2728', '悠太', '隣に立てますか', 'd2729'],
  ['d2729', '榊', '隣に、立ちます', 'd2730'],
  ['d2730', '榊', '手紙は、', 'd2731'],
  ['d2731', '榊', '優奈さんが', 'd2732'],
  ['d2732', '榊', '渡すものです', 'd2733'],
  ['d2733', '優奈', '三人で、届けます', 'd2734', { face: 'smile', char: true }],
  ['d2734', '優奈', '私が、言います', 'd2735', { face: 'smile', char: true }],
  ['d2735', '優奈', '明日は、', 'd2736', { face: 'smile', char: true }],
  ['d2736', '優奈', '私の明日です', 'd2737', { face: 'smile', char: true }],
];

// 前提：選択肢 d158 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'd158');
const expectedChoice = [
  { text: '「明日、届けに行きましょう」と言う', jump: 'd159', set: { courage: 2, invite: 0 } },
  { text: '「榊さんも誘いましょう」と言う', jump: 'd161', set: { invite: 1 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`d158 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'd861');
if (!tail || tail.name !== '悠太' || tail.text !== '半世紀の手紙を' || tail.jump !== 'd163') {
  throw new Error(`d861 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d163').slice().sort().join(',') !== 'd861,d896') {
  throw new Error(`d163 predecessors mismatch: ${JSON.stringify(predsOf('d163'))}`);
}
// 新規ID帯：d2712 が優奈編末尾、d2713 以降は未使用
if (!g.scenes.find(x => x.id === 'd2712')) throw new Error('d2712 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2713) throw new Error(`unexpected id >= d2713: ${n.id}`);
}
// 前提：選択直前の決めるのは私と軸、invite=1 経路の榊と悠太の台詞、
// invite=0 経路の彼女の決める声、下流 invite=1 回顧、既存の選び直し軸
const checks = [
  ['d1928', '明日届けることは、優奈さんの明日を俺が決めることにもなりかねない'],
  ['d1937', '私の明日を、'],
  ['d1938', '決めないで'],
  ['d1948', 'でも、決める'],
  ['d1949', 'のは私です'],
  ['d1952', '決めるのは、'],
  ['d1953', '優奈さんです'],
  ['d1954', '誘うなら、'],
  ['d1955', '榊さんにも'],
  ['d1956', '聞きます'],
  ['d1957', '盾にせず、'],
  ['d1958', '隣に立てるか'],
  ['d1959', '二人か、三人か'],
  ['d1961', '私の明日だね'],
  ['d1962', '明日届けることも、榊さんを誘うことも、優奈さんの明日を奪わず、誰かを盾にせず、彼女が自分の足で届けるための手だった'],
  ['d161', '僕も、ですか。'],
  ['d162', '三人で'],
  ['d1375', '届けましょう。'],
  ['d861', '半世紀の手紙を'],
  ['d159', '明日……はい。'],
  ['d942', '逃げません、もう'],
  ['d160', 'その意気です。'],
  ['d896', '俺も隣にいますから'],
  ['d1559', '榊さんも誘って'],
  ['d1561', '明日は三人で'],
  ['d1563', '一人じゃ、'],
  ['d1564', '言えなかった。'],
  ['d1662', '誘ってくれた。'],
  ['d1663', '三人で、'],
  ['d1723', '三人で、届けられた'],
  ['d1725', '二人でいいの。'],
  ['d2145', '彼女の言葉が届く保証にせず'],
  ['d2220', '俺の誘いや言葉の手柄にせず'],
  ['d2325', '隣にいたことを消さないための手だった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['榊さんは頷いた', '優奈さんの声は', 'まだ、なかった', '三人で、と', '決めたのは', '俺の声だった', '三人で、は', '俺が言いました', '言ってくれた、のに', '誘えば、', '決まった気になれ', '榊さんも、', '聞かれていないの', '言っていないの', '盾じゃなく', '隣に立てますか', '隣に、立ちます', '三人で、届けます', '私が、言います', '明日は、私の明日です', '盾に置くこと', '彼女の明日のまま', '明日を決めることにも盾に置くことにもしない', '詩集を両手で抱えた', '三人で決まった', '気になれました', '渡すものです']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）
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
  const hits = { d2713: new Set(), d861: new Set(), d163: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`courage=${f.courage || 0},invite=${f.invite || 0},together=${f.together || 0},ledger=${f.ledger || 0},plan=${f.plan || 0},handed=${f.handed || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d861.size === 0 || ![...before.hits.d861].every(s => s.includes('invite=1'))) {
  throw new Error(`d861 states before mismatch: ${[...before.hits.d861]}`);
}
const d163inviteBefore = new Set([...before.hits.d163].map(c => c.split(',')[1]));
if (!d163inviteBefore.has('invite=0') || !d163inviteBefore.has('invite=1')) {
  throw new Error(`d163 states before mismatch: ${[...before.hits.d163]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd861').jump = 'd2713';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2737', name: '', text: '榊さんを誘うことを、優奈さんの明日を俺が決めることにも、榊さんを盾に置くことにもせず、彼女が自分の言葉で「決めるのは私です」と言える明日を俺の「三人で」で済ませず、「誘ってくれた」と後で読まれる手にもされず、三人で届けることが彼女の明日のままであるよう、誘うことを明日を決めることにも盾に置くことにもしないための手だった。榊さんは頷き、優奈さんは詩集を両手で抱えた。', jump: 'd163' });

// 変更後の検証：新規場面は invite=1 のみ、d163 は両経路、両ED到達
const after = explore();
if (after.hits.d2713.size !== before.hits.d861.size || ![...after.hits.d2713].every(s => s.includes('invite=1'))) {
  throw new Error(`d2713 states mismatch: ${[...after.hits.d2713]} vs d861 before ${[...before.hits.d861]}`);
}
const d163inviteAfter = new Set([...after.hits.d163].map(c => c.split(',')[1]));
if (!d163inviteAfter.has('invite=0') || !d163inviteAfter.has('invite=1')) {
  throw new Error(`d163 merge mismatch: ${[...after.hits.d163]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d163').slice().sort().join(',') !== 'd2737,d896') {
  throw new Error(`d163 predecessors after edit mismatch: ${JSON.stringify(predsOf('d163'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2713-d2737 (${SCENE.length + 1} nodes), d861->d2713, merge d163; d861 states=${before.hits.d861.size}, d2713 states=${after.hits.d2713.size}, ends=${[...after.endsReached].join(',')}`);
