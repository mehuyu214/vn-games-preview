// W2 質的改善：優奈編 選択肢 d122「園田さんに直接聞きたい」
// （ledger=0）経路の、声で知ったことと本で知ったことの選び直しの
// 欠落解消。声を記録の証拠にすることにも記録を声に隠すことにも
// しない選び直し d2610-d2649 を挿入し、閉館後の書庫 d137 へ接続する
// 診断（2026-12-20 12:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（優奈 d122 は両経路とも専用場面がある
// ため欠落ではなく矛盾・薄さの軸で照合）を実施した。選択肢 d122 で
// 「園田さんに直接聞きたい」（ledger=0）を選ぶと、園田の昔話
// （d130-d965：返しそびれた詩集、梓という名前、伝言ひとつ残せ
// なかった）を経て閉館後の書庫 d137 へ合流し、優奈が「全部、
// 話します」（d141）と語り始める。だが園田の声が教えてくれたのは
// 祖母が待っていたことまでで、記録がどう消えたかは声の範囲外で
// あるのに、d143 以降の「除籍の印も、廃棄の記録も、どこにも
// ありません」「記録そのものを消したんです」という記録の話は
// ledger=0 経路では出所が示されないまま断定され、「半世紀の物語
// が繋がっていく」（d965）からそのまま今夜の告白へ進む接続が
// 弱かった。ledger=1 経路では台帳の未返却の行が記録の話の出所に
// なるため、この薄さは ledger=0 経路だけに残っていた。既存の
// 選び直しとの切り分け：選択直前の d1927 が「祖母を数字にも証人
// にもせず、彼女の気持ちを届けるための手だった」という調べ方の
// 軸、配達後の d2255 以降が調べ方を届いた手柄・成果にしない軸で
// あるのに対し、ここでは声を聞いた直後の知り方そのもの——声で
// 知ったことと本で知ったことを分け、声を記録の証拠にすることでも
// 記録のことを声の後ろに隠すことでもなく、目録に無いことは彼女
// が本を触って知ったこととして彼女の言葉で話せるようにすること
// ——という知り方の出所の軸が別であることを現行テキストで確認
// して対象にした（「全部繋が」「記録の証拠に」「声が証拠に」
// 「今夜話し」「目録に無いことは」「本を触って」「待っていた
// ことを」「声で知った」「本で知った」「分けて聞きます」「私の
// 話すこと」「分けて、話します」「声を記録の証拠にすることにも
// 記録を声に隠すことにもしないための手だった」「修理台へ向かった」
// 「名前だけが残っていた」「今夜の話は楽になる」「声は教えて
// くれなかった」「それぞれのまま」「知ったことが」「全部聞きます」
// 「声か、本か」は優奈編に未使用）。
// 対応：d965 の jump を d137 から新規場面へ付け替え、ledger=0 経路
// だけに挿入した（ledger=1 経路は d618 から従来どおり d137 へ合流）。
// 新規場面では園田が目を閉じた閲覧室で、悠太が「園田さんの話で、
// 全部繋がりましたね」と声で全部を繋げる気持ちを口にするが、
// 優奈は「園田さんの声を、記録の証拠にしないで」と小さく衝突する。
// 悠太は「声が証拠になれば、今夜話しやすい気がして」と逃げの正体
// を認め、優奈は「目録に無いことは、私が本を触って知ったことよ。
// 声は、待っていたことを教えてくれたの」と本音を口にする。悠太は
// 「声で知ったことと、本で知ったことを、分けて聞きます。今夜、
// 全部聞きます」と向き合い方を選び直し、優奈は「声か、本か。
// どちらも、私の話すことだね。分けて、話します」と受ける。地の文
// 「声で『全部繋がった』とすることも、記録のことを声の後ろに隠す
// ことも、彼女が自分の言葉で『私が本を触って知ったこと』と言える
// 知り方を園田さんの声の証拠にせず、『声が証拠になれば話しやすい』
// と俺の楽にもせず、声で知ったことと本で知ったことがそれぞれの
// ままであるよう、声を記録の証拠にすることにも記録を声に隠すこと
// にもしないための手だった。夕方、優奈さんは書庫の修理台へ
// 向かった」で d137 へ接続した。d141「全部、話します」も d143 の
// 記録の話も、声を記録の証拠にすることにも記録を声に隠すことにも
// しない者同士の続きとして地続きになった。選択肢・フラグ・既存
// セーブ互換は不変、台詞は9字以内、ノードID不変、全員成人・
// 合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d965 へ到達する
// 状態が ledger=0 の4状態のみ・d137 へ到達する状態が ledger 0/1 の
// 8状態であること、変更後に新規場面へ到達する状態が ledger=0 の
// 4状態のみ・d137 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2610', '', '園田さんは目を閉じた。昼休みの閲覧室は静かで、梓という名前だけが残っていた。園田さんの声は、祖母が待っていたことを教えてくれた。だが記録がどう消えたかまでは、声は教えてくれなかった。全部繋がったと言えば、今夜の話は楽になる。そう思った。', 'd2611'],
  ['d2611', '悠太', '園田さんの', 'd2612'],
  ['d2612', '悠太', '話で、', 'd2613'],
  ['d2613', '悠太', '全部繋がり', 'd2614'],
  ['d2614', '悠太', 'ましたね', 'd2615'],
  ['d2615', '優奈', '園田さんの', 'd2616', { face: 'serious', char: true }],
  ['d2616', '優奈', '声を、', 'd2617', { face: 'serious', char: true }],
  ['d2617', '優奈', '記録の', 'd2618', { face: 'serious', char: true }],
  ['d2618', '優奈', '証拠に', 'd2619', { face: 'serious', char: true }],
  ['d2619', '優奈', 'しないで', 'd2620', { face: 'serious', char: true }],
  ['d2620', '悠太', '声が証拠に', 'd2621'],
  ['d2621', '悠太', 'なれば、', 'd2622'],
  ['d2622', '悠太', '今夜話し', 'd2623'],
  ['d2623', '悠太', 'やすい', 'd2624'],
  ['d2624', '悠太', '気がして', 'd2625'],
  ['d2625', '優奈', '目録に無いことは、', 'd2626', { face: 'sad', char: true }],
  ['d2626', '優奈', '私が本を', 'd2627', { face: 'sad', char: true }],
  ['d2627', '優奈', '触って', 'd2628', { face: 'sad', char: true }],
  ['d2628', '優奈', '知った', 'd2629', { face: 'sad', char: true }],
  ['d2629', '優奈', 'ことよ。', 'd2630', { face: 'sad', char: true }],
  ['d2630', '優奈', '声は、', 'd2631', { face: 'sad', char: true }],
  ['d2631', '優奈', '待っていた', 'd2632', { face: 'sad', char: true }],
  ['d2632', '優奈', 'ことを', 'd2633', { face: 'sad', char: true }],
  ['d2633', '優奈', '教えて', 'd2634', { face: 'sad', char: true }],
  ['d2634', '優奈', 'くれたの', 'd2635', { face: 'sad', char: true }],
  ['d2635', '悠太', '声で知った', 'd2636'],
  ['d2636', '悠太', 'ことと、', 'd2637'],
  ['d2637', '悠太', '本で知った', 'd2638'],
  ['d2638', '悠太', 'ことを、', 'd2639'],
  ['d2639', '悠太', '分けて', 'd2640'],
  ['d2640', '悠太', '聞きます。', 'd2641'],
  ['d2641', '悠太', '今夜、全部', 'd2642'],
  ['d2642', '悠太', '聞きます', 'd2643'],
  ['d2643', '優奈', '声か、本か。', 'd2644', { face: 'smile', char: true }],
  ['d2644', '優奈', 'どちらも、', 'd2645', { face: 'smile', char: true }],
  ['d2645', '優奈', '私の話す', 'd2646', { face: 'smile', char: true }],
  ['d2646', '優奈', 'ことだね。', 'd2647', { face: 'smile', char: true }],
  ['d2647', '優奈', '分けて、', 'd2648', { face: 'smile', char: true }],
  ['d2648', '優奈', '話します', 'd2649', { face: 'smile', char: true }],
];

// 前提：選択肢 d122 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'd122');
const expectedChoice = [
  { text: '「あの本の記録を調べたい」と言う', jump: 'd123', set: { ledger: 1 } },
  { text: '「園田さんに直接聞きたい」と言う', jump: 'd130', set: { ledger: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`d122 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'd965');
if (!tail || tail.name !== '悠太' || tail.text !== '繋がっていく）' || tail.jump !== 'd137') {
  throw new Error(`d965 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d137').slice().sort().join(',') !== 'd618,d965') {
  throw new Error(`d137 predecessors mismatch: ${JSON.stringify(predsOf('d137'))}`);
}
// 新規ID帯：d2609 が優奈編末尾、d2610 以降は未使用
if (!g.scenes.find(x => x.id === 'd2609')) throw new Error('d2609 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2610) throw new Error(`unexpected id >= d2610: ${n.id}`);
}
// 前提：園田の昔話、合流先の告白、既存の選び直し軸
const checks = [
  ['d133', '梓、という名前'],
  ['d341', '梓さんはね。'],
  ['d618', '初めて知りました'],
  ['d137', '閉館後、書庫。'],
  ['d141', '全部、話します。'],
  ['d143', 'この本は、'],
  ['d1927', '祖母を数字にも証人にもせず、彼女の気持ちを届けるための手だった'],
  ['d2255', '祖母の気持ちが届いた手柄にすれば'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['全部繋が', '記録の証拠に', '声が証拠に', '今夜話し', '目録に無いことは', '本を触って', '待っていたことを', '声で知った', '本で知った', '分けて聞きます', '私の話すこと', '分けて、話します', '声を記録の証拠にすることにも記録を声に隠すことにもしないための手だった', '修理台へ向かった', '名前だけが残っていた', '今夜の話は楽になる', '声は教えてくれなかった', 'それぞれのまま', '知ったことが', '全部聞きます', '声か、本か']) {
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
  const hits = { d2610: new Set(), d965: new Set(), d137: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`ledger=${f.ledger || 0},handed=${f.handed || 0},together=${f.together || 0},courage=${f.courage || 0},invite=${f.invite || 0},plan=${f.plan || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d965.size !== 4 || ![...before.hits.d965].every(s => s.startsWith('ledger=0'))) {
  throw new Error(`d965 states before mismatch: ${[...before.hits.d965]}`);
}
if (before.hits.d137.size !== 8) throw new Error(`d137 states before mismatch: ${before.hits.d137.size} ${[...before.hits.d137]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd965').jump = 'd2610';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2649', name: '', text: '声で「全部繋がった」とすることも、記録のことを声の後ろに隠すことも、彼女が自分の言葉で「私が本を触って知ったこと」と言える知り方を園田さんの声の証拠にせず、「声が証拠になれば話しやすい」と俺の楽にもせず、声で知ったことと本で知ったことがそれぞれのままであるよう、声を記録の証拠にすることにも記録を声に隠すことにもしないための手だった。夕方、優奈さんは書庫の修理台へ向かった。', jump: 'd137' });

// 変更後の検証：新規場面は ledger=0 のみ、d137 は両経路、両ED到達
const after = explore();
if (after.hits.d2610.size !== 4 || ![...after.hits.d2610].every(s => s.startsWith('ledger=0'))) {
  throw new Error(`d2610 states mismatch: ${[...after.hits.d2610]}`);
}
if (after.hits.d137.size !== 8) throw new Error(`d137 states after mismatch: ${after.hits.d137.size}`);
const d137ledgers = new Set([...after.hits.d137].map(c => c.split(',')[0]));
if (!d137ledgers.has('ledger=0') || !d137ledgers.has('ledger=1')) {
  throw new Error(`d137 merge mismatch: ${[...after.hits.d137]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d137').slice().sort().join(',') !== 'd2649,d618') {
  throw new Error(`d137 predecessors after edit mismatch: ${JSON.stringify(predsOf('d137'))}`);
}
if (predsOf('d2610').join(',') !== 'd965') {
  throw new Error(`d2610 predecessors mismatch: ${JSON.stringify(predsOf('d2610'))}`);
}

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted d2610-d2649 (${SCENE.length + 1} nodes), d2610 states=${after.hits.d2610.size}, d137 states=${after.hits.d137.size}`);
