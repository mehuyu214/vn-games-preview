// W2 質的改善：桜編 press 選択肢 a115（中止の理由を追及する
// press=1／代わりに店で小展示を提案 press=0）の直前（設定地の文
// a1176「慰めの言葉を、引っ込めた。残るのは、理由を聞くか、場所を
// 作るか。具体的な手は、二つだけだった。」の直後）に、理由を聞けば
// 三日後の個展を取り戻せると決めたい気持ちと「代わりを作ればいい」
// と言って三日後の個展をなかったことにして済ませる逃げへの
// すれ違いと、この個展をなかったことにしない選び直し
// a1845-a1878 の挿入
// 診断（2026-12-20 00:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランで美咲編 seek 選択肢 b155 が対応済みとなり、
// 次回候補として挙がっていた距離の離れた選択肢の残り4件（桜 a115、
// 凛 c91、優奈 d203、セレナ e226）のうち桜編 a115 を照合した。
// a115 は press フラグの唯一の設定箇所であり、直前の場面でさくら
// 自身が「次って、いつ？　三日後の、この個展は？　なかったことに
// するの？」（a1157-a1163）と言い、悠太が慰めの言葉を引っ込めて
// 「慰めじゃなく、ちゃんと、見る」（a1172-a1173）と答え、さくらが
// 「次、じゃなくて、この写真たちを見てほしいの」（a1168-a1170）と
// 言った直後であることを現行テキストで確認して対象にした。
// 既存の選び直しとの切り分け：press 回収の a1420 が個展を俺の
// 手柄の証明にしない軸、a1480 が開けた個展を真実の見返りにしない
// 軸、a1773 が話せてることを次を迫る鍵にしない軸であるのに対し、
// ここでは彼女自身の「次、じゃなくて、この写真たちを見てほしい
// の」という言葉を、三日後の個展を取り戻すための理由にも、
// 代わりを作って三日後の個展をなかったことにして済ませるものにも
// しないという、この個展そのものの帰属の軸が別である（「なかった
// ことにしない」「代わりにせず」「戻すためでなく」「この写真たち
// ね」は桜編に未使用）。
// 現在場面では a1176 の設定地の文から a115 の選択肢へ直行し、
// press=1 は a116 さくら「悠太、ごめんね」、press=0 は a123 ミキ
// 「じゃあ店でやろ！」へ進んでいた。だが現在場面で「次、じゃなく
// て、この写真たちを見てほしいの」は彼女が自分の言葉で言った
// この個展の帰属であり、理由を聞けば三日後の個展は戻ると決めて
// 彼女の「この写真たち」を取り戻すための理由にせず、「代わりを
// 作ればいい」と言って三日後の個展をなかったことにして済ませも
// せず、彼女が自分の言葉でこの写真たちを見てほしいと言えるよう
// この個展をなかったことにしないための手だったと選び直した場面を
// 経ていないため、「ちゃんと、見る」と言った悠太が理由を追及
// する／小展示を提案するどちらを選んでも、この個展への向き合い
// 方の接続が弱かった。対応：a1176 の直後・a115 の直前に同じ店内
// の続きとして挿入した。悠太は「理由を聞けば戻る気がして。でも、
// それは取り戻したいだけかもしれません」と取り戻したい気持ちを
// 口にするが、さくらは「戻すため、で、この写真たちを見ないで」と
// 小さく衝突する。悠太は「代わりを作れば楽なんです。三日後を
// なかったことにできます」と逃げの正体を認め、さくらは「なかった
// ことにされたら、この写真たちが代わりになる」と本音を口にする。
// 悠太は「聞くなら、戻すためでなく理由を聞きます。作るなら、
// 代わりにせず場所を作ります」と向き合い方を選び直し、さくらは
// 「戻すか、代わりか。どちらも、この写真たちね」と受けて「……
// 決めて、悠太」と促し、地の文「中止の理由を追及することも、店で
// 小展示を提案することも、彼女が自分の言葉で『次、じゃなくて、
// この写真たちを見てほしいの』と言える三日後の個展を取り戻すため
// の理由にせず、『代わりを作ればいい』と言って三日後の個展を
// なかったことにして済ませもせず、彼女が自分の言葉でこの写真たち
// を見てほしいと言えるよう、この個展をなかったことにしないための
// 手だった。さくらは写真たちの前で、俺を見た」で a115 へ接続
// した。press=1 でさくらが「ごめんね」と言う場面も、press=0 で
// ミキが「店でやろ！」と言う場面も、この個展をなかったことに
// しない者同士の続きとして地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で挿入点 a1176 への到達
// 状態で doubt の全組合せが到達可能であることを検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1845', '', '「次って、いつ？　三日後の、この個展は？　なかったことにするの？」「次、じゃなくて、この写真たちを見てほしいの」——慰めを引っ込めた。理由を聞けば、三日後の個展は戻る気がした。だがそれは、彼女の「この写真たち」を取り戻すための理由にすることになる。代わりを作れば、三日後の個展をなかったことにして済ませることになる。どちらも、この写真たちをこの写真たちとして見る手ではなかった。', 'a1846'],
  ['a1846', '悠太', '理由を聞けば', 'a1847'],
  ['a1847', '悠太', '戻る気がして', 'a1848'],
  ['a1848', '悠太', 'でも、それは', 'a1849'],
  ['a1849', '悠太', '取り戻したい', 'a1850'],
  ['a1850', '悠太', 'だけかも', 'a1851'],
  ['a1851', '悠太', 'しれない', 'a1852'],
  ['a1852', 'さくら', '戻すため、で', 'a1853'],
  ['a1853', 'さくら', 'この写真たちを', 'a1854'],
  ['a1854', 'さくら', '見ないで', 'a1855'],
  ['a1855', '悠太', '代わりを作れば', 'a1856'],
  ['a1856', '悠太', '楽なんです', 'a1857'],
  ['a1857', '悠太', '三日後を', 'a1858'],
  ['a1858', '悠太', 'なかったことに', 'a1859'],
  ['a1859', '悠太', 'できます', 'a1860'],
  ['a1860', 'さくら', 'なかったことに', 'a1861'],
  ['a1861', 'さくら', 'されたら、', 'a1862'],
  ['a1862', 'さくら', 'この写真たちが', 'a1863'],
  ['a1863', 'さくら', '代わりになる', 'a1864'],
  ['a1864', '悠太', '聞くなら、', 'a1865'],
  ['a1865', '悠太', '戻すためでなく', 'a1866'],
  ['a1866', '悠太', '理由を聞きます', 'a1867'],
  ['a1867', '悠太', '作るなら、', 'a1868'],
  ['a1868', '悠太', '代わりにせず', 'a1869'],
  ['a1869', '悠太', '場所を作ります', 'a1870'],
  ['a1870', 'さくら', '戻すか、', 'a1871'],
  ['a1871', 'さくら', '代わりか', 'a1872'],
  ['a1872', 'さくら', 'どちらも、', 'a1873'],
  ['a1873', 'さくら', 'この写真たちね', 'a1874'],
  ['a1874', 'さくら', '逃げじゃない', 'a1875'],
  ['a1875', 'さくら', 'んだね', 'a1876'],
];

// press 選択肢：a115（press=1 で a116、press=0 で a123）
const choiceNode = g.scenes.find(x => x.id === 'a115');
const expectedChoice = [
  { text: '中止の理由を追及する', jump: 'a116', set: { press: 1 } },
  { text: '代わりに店で小展示を提案', jump: 'a123', set: { press: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`a115 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
// press 回収ゲート：a871／a990／a1054 press 1以上で各 then、他は else
for (const [id, then, els] of [['a871', 'a872', 'a879'], ['a990', 'a991', 'a999'], ['a1054', 'a1055', 'a1062']]) {
  const rg = g.scenes.find(x => x.id === id);
  if (!rg || JSON.stringify(rg.branch) !== JSON.stringify({ flag: 'press', min: 1, then, else: els })) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(rg && rg.branch)}`);
  }
}
const setup = g.scenes.find(x => x.id === 'a1176');
if (!setup || setup.name !== '' || setup.text !== '慰めの言葉を、引っ込めた。残るのは、理由を聞くか、場所を作るか。具体的な手は、二つだけだった。' || setup.jump !== 'a115') {
  throw new Error(`a1176 mismatch: ${JSON.stringify(setup)}`);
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
if (predsOf('a115').join(',') !== 'a1176') {
  throw new Error(`a115 predecessors mismatch: ${JSON.stringify(predsOf('a115'))}`);
}
// 新規ID帯：a1844 が桜編末尾、a1845 以降は未使用
const last = g.scenes.find(x => x.id === 'a1844');
if (!last) throw new Error('a1844 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 1845) throw new Error(`unexpected id >= a1845: ${n.id}`);
}
// 前提：直前場面の台詞、既存の選び直し軸、選択後の入口
const checks = [
  ['a1157', '次って、'],
  ['a1168', '次、じゃなくて'],
  ['a1170', '見てほしいの'],
  ['a1172', '慰めじゃなく'],
  ['a1173', 'ちゃんと、見る'],
  ['a1420', '彼女の場所を受け取るための手だった'],
  ['a1480', '言えないことも含めて受け取るための手だった'],
  ['a1773', '話せてることを次を迫る鍵にしないための手だった'],
  ['a116', 'ごめんね'],
  ['a123', 'じゃあ店でやろ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：doubt／press の設定箇所は選択肢 a49／a115 のみ（各2件）
for (const [flag, nodeId] of [['doubt', 'a49'], ['press', 'a115']]) {
  let cnt = 0;
  const nodes = new Set();
  for (const n of g.scenes) {
    if (n.set && (flag in n.set)) throw new Error(`unexpected node setter: ${n.id}`);
    if (!n.choice) continue;
    for (const c of n.choice) {
      if (c.set && flag in c.set) { cnt++; nodes.add(n.id); }
    }
  }
  if (cnt !== 2 || [...nodes].join(',') !== nodeId) {
    throw new Error(`${flag} setters mismatch: count=${cnt} nodes=${[...nodes]}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件（「どちらも、」「逃げじゃ
// ない」「んだね」「楽なんです」「なかったことに」「この写真たちを」
// は既存選び直し・直前場面にある汎用断片のため対象外）
for (const ph of ['三日後の個展は戻る気がした', '取り戻すための理由', 'なかったことにして済ませる', 'この写真たちをこの写真たちとして見る', '見る手ではなかった', '理由を聞けば', '取り戻したい', '戻すため、で', '代わりを作れば', '三日後を', '代わりになる', '戻すためでなく', '理由を聞きます', '代わりにせず', '場所を作ります', '戻すか、', '代わりか', 'この写真たちね', '中止の理由を追及することも、店で小展示を提案することも、彼女が自分の言葉で', '三日後の個展を取り戻すための理由にせず', '代わりを作ればいい', 'なかったことにして済ませもせず', 'この個展をなかったことにしないための手だった', 'さくらは写真たちの前で']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a1176 への到達
// 状態で doubt の全組合せが到達可能であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}]];
let hits = 0;
const combos = new Set();
const endsReached = new Set();
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a1176') {
    hits++;
    combos.add(`doubt=${f.doubt || 0}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  if (entry.n.end) endsReached.add(id);
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!hits) throw new Error('anchor a1176 unreachable');
if (combos.size !== 2) throw new Error(`doubt combos mismatch: ${[...combos]}`);
if ([...endsReached].sort().join(',') !== 'a297,a527') throw new Error(`ends mismatch: ${[...endsReached]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a1176').jump = 'a1845';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a1876', name: 'さくら', text: '……決めて', jump: 'a1877' });
g.scenes.push({ id: 'a1877', name: 'さくら', text: '悠太', jump: 'a1878' });
g.scenes.push({ id: 'a1878', name: '', text: '中止の理由を追及することも、店で小展示を提案することも、彼女が自分の言葉で「次、じゃなくて、この写真たちを見てほしいの」と言える三日後の個展を取り戻すための理由にせず、「代わりを作ればいい」と言って三日後の個展をなかったことにして済ませもせず、彼女が自分の言葉でこの写真たちを見てほしいと言えるよう、この個展をなかったことにしないための手だった。さくらは写真たちの前で、俺を見た。', jump: 'a115' });

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted a1845-a1878 (${SCENE.length + 3} nodes), anchor hits=${hits}, combos=${[...combos].sort().join(' ')}`);
