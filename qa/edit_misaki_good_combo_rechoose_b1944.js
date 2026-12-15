// W2 質的改善：美咲編 GOOD 後段（b1309→組合せ回収 b1656 の直前）に、
// 五年を手柄にしたい気持ちとレジの後ろに隠れる黙りへのすれ違いと、
// 言う／聞くことの選び直し b1944-b1971 を挿入する
// 診断（2026-12-16 08:46 ラン、現行テキスト照合）：前ラン候補
// 「各作品の GOOD/NORMAL 後段の回収場面の根拠を現行テキストと再照合し、
// 根拠が薄い回収1件に小さな対立・軸の回収を同じ手順で追加する」に
// 対応し、全作品の判定後分岐を状態探索で照合した。判定後に変動する
// フラグで分岐を持たないものは全作品で 0 件だった。そのうえで回収
// 台詞の直前の場面を照合すると、美咲編 GOOD の組合せ回収 b1656 が
// 最も薄かった。相沢が去り（b241「相沢は傘を大事に抱え、タクシーに
// 乗った」「美咲は、しばらくレジに手をついて立っていた」）、美咲が
// 「……終わった。五年が、終わったんだね。本当に。……夢みたいだ」
// （b242-b534-b1184-b680-b1309）と漏らした直後に、組合せ回収
// b1656-b1658 へ直行していた。回収は型により「全部、寄り添って
// くれたね。あの日も、台帳も、傘も。だから、言えたんだ。」
// （b1659-b1666）／「傘はそのまま、返したけど。あの日と台帳、二つが
// 背中を押してくれた。だから、言えた。」（b1667-b1672）／「台帳は、
// 後回しだった。でもあの日と、傘の手紙が、背中を押した。だから、
// 言えた。」（b1673-b1678）／「あの日は、レジを守った。台帳と傘が、
// 背中を押した。だから、言えた。」（b1679-b1683）であり、合流直後に
// 悠太の告白 b243「美咲さん。俺は、ずっと前から、美咲さんのことが
// ……好きで」が始まる。だが相沢が去った後の現在場面で悠太は
// 立ち会うだけで、寄り添うことと背中を押すことがどちらも彼女の
// 五年を奪わず彼女が自分の言葉で言えるための手だったと選び直した
// 場面を経ていないため、「寄り添ってくれた」「背中を押した」
// 「だから言えた」という帰属と直後の告白の根拠が薄かった
// （「私の終わりを」「手柄にしないで」「手柄にしたい」「黙るのは楽」
// 「レジの後ろは」「安全だから」「夢みたいで」「怖いんだ」
// 「言えたのは私」「五年を奪わず」「手柄にせず」「レジに隠れず」
// 「隣で聞くよ」「言うか、聞くか」「私の言葉だね」「寄り添うことも」
// 「背中を押すことも」「彼女が自分の言葉」「言えるための手」
// 「寄り添うことには」「夢みたいなまま」「五年を終わらせた」は
// 現行テキストに 0 件）。終わったねと言うことが五年を終わらせたのは
// 自分だという手柄の主張と紙一重であることも、黙ってレジの向こうに
// いることが夢みたいなままで彼女を一人にさせることと表裏である
// ことも描かれていなかった。
// 対応：b1309 の直後・組合せ回収 b1656 の直前に同じ店内の続きとして
// 挿入した。悠太は「言いたいです。でも、五年を手柄にしたいだけかも
// しれません」と手柄にしたい気持ちを口にするが、美咲は「私の
// 終わりを、手柄にしないで」と小さく衝突する。悠太は「黙るのは楽
// です。レジの後ろは安全だから」と逃げの正体を認め、美咲は「夢
// みたいで、怖いんだ。でも、言えたのは私」と本音を口にする。悠太は
// 「言うなら、五年を奪わず言います。手柄にせず、隣のまま。黙る
// なら、レジに隠れず、隣で聞くよ」と向き合い方を選び直し、美咲は
// 「言うか、聞くか。どちらも、私の言葉だね」と受けて、地の文
// 「寄り添うことも、背中を押すことも、彼女の五年を奪わず、彼女が
// 自分の言葉で言えるための手だった」で組合せ回収 b1656 へ接続した。
// 四つの回収型が、五年を手柄にしたい気持ちとレジの後ろに隠れる
// 黙りを引っ込めた後の具体的な手として読めるようになり、合流後の
// 告白 b243 も手柄の主張ではなく隣に立つ言葉として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 b1309 への全到達状態が
// GOOD 判定通過後（b218 通過・b245 未通過）のみであり、到達する
// s1/s2/s3 の組合せが GOOD の4型（111/110/101/011）のみであることを
// 検証済み。判定条件・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b1944', '', '相沢のタクシーが遠ざかり、美咲はレジに手をついたまま「夢みたいだ」と漏らした。終わったねと言えば、五年を終わらせたのは自分だと言っているように聞こえてしまう。黙ってレジの向こうにいれば、夢みたいなままで彼女を一人にさせてしまう。どちらも、そのままでは寄り添うことにはならなかった。', 'b1945'],
  ['b1945', '悠太', '言いたいです', 'b1946'],
  ['b1946', '悠太', 'でも、五年を', 'b1947'],
  ['b1947', '悠太', '手柄にしたい', 'b1948'],
  ['b1948', '悠太', 'だけかも', 'b1949'],
  ['b1949', '悠太', 'しれません', 'b1950'],
  ['b1950', '美咲', '私の終わりを、', 'b1951', { face: 'serious', char: true }],
  ['b1951', '美咲', '手柄にしないで', 'b1952', { face: 'serious', char: true }],
  ['b1952', '悠太', '黙るのは楽です', 'b1953'],
  ['b1953', '悠太', 'レジの後ろは', 'b1954'],
  ['b1954', '悠太', '安全だから', 'b1955'],
  ['b1955', '美咲', '夢みたいで、', 'b1956', { face: 'sad', char: true }],
  ['b1956', '美咲', '怖いんだ。でも、', 'b1957', { face: 'sad', char: true }],
  ['b1957', '美咲', '言えたのは私', 'b1958', { face: 'sad', char: true }],
  ['b1958', '悠太', '言うなら、', 'b1959'],
  ['b1959', '悠太', '五年を奪わず', 'b1960'],
  ['b1960', '悠太', '言います', 'b1961'],
  ['b1961', '悠太', '手柄にせず、', 'b1962'],
  ['b1962', '悠太', '隣のまま', 'b1963'],
  ['b1963', '悠太', '黙るなら、', 'b1964'],
  ['b1964', '悠太', 'レジに隠れず、', 'b1965'],
  ['b1965', '悠太', '隣で聞くよ', 'b1966'],
  ['b1966', '美咲', '言うか、聞くか', 'b1967', { face: 'smile', char: true }],
  ['b1967', '美咲', 'どちらも、', 'b1968', { face: 'smile', char: true }],
  ['b1968', '美咲', '私の言葉だね', 'b1969', { face: 'smile', char: true }],
  ['b1969', '悠太', 'うん。隣に', 'b1970'],
  ['b1970', '悠太', 'いるよ', 'b1971'],
  ['b1971', '', '寄り添うことも、背中を押すことも、彼女の五年を奪わず、彼女が自分の言葉で言えるための手だった。美咲はレジから手を離し、まっすぐにこちらを見た。', 'b1656'],
];

// 判定ゲート：s1/s2/s3 のうち2つ以上で GOOD b218、他は NORMAL b245
const gates = {
  b213: { flag: 's1', min: 1, then: 'b214', else: 'b216' },
  b214: { flag: 's2', min: 1, then: 'b218', else: 'b215' },
  b215: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
  b216: { flag: 's2', min: 1, then: 'b217', else: 'b245' },
  b217: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
};
for (const [id, want] of Object.entries(gates)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(want)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
// 組合せ回収：b1656 s1 → b1657 s2 → b1658 s3、四型とも b243 へ合流
const combos = {
  b1656: { flag: 's1', min: 1, then: 'b1657', else: 'b1679' },
  b1657: { flag: 's2', min: 1, then: 'b1658', else: 'b1673' },
  b1658: { flag: 's3', min: 1, then: 'b1659', else: 'b1667' },
};
for (const [id, want] of Object.entries(combos)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(want)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
for (const tail of ['b1666', 'b1672', 'b1678', 'b1683']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'b243') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：b1309（美咲「……夢みたいだ」→b1656）、b1656 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'b1309');
if (!anchor || anchor.jump !== 'b1656' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '美咲' || anchor.text !== '……夢みたいだ' || anchor.face !== 'smile') {
  throw new Error(`b1309 mismatch: ${JSON.stringify(anchor)}`);
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'b1656') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'b1656') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'b1656' || n.branch.else === 'b1656')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'b1656') preds.push(n.id);
});
if (preds.join(',') !== 'b1309') {
  throw new Error(`b1656 predecessors mismatch: ${JSON.stringify(preds)}`);
}
// 前提：相沢との対面 b218/b466/b931、相沢の傘 b236、去る b241、
// 終わり b242/b534/b1184/b680、回収四型 b1659/b1667/b1673/b1679、
// 告白 b243/b552/b682/b1111
const checks = [
  ['b218', '相沢さん。'], ['b466', '私の手紙です。'],
  ['b931', 'お礼です。'], ['b236', '……ありがとう、'],
  ['b241', '相沢は傘を大事に抱え'], ['b241', 'レジに手をついて立っていた'],
  ['b242', '……終わった。'], ['b534', '五年が、'],
  ['b1184', '終わったんだね。'], ['b680', '本当に。'],
  ['b1659', '全部、'], ['b1660', '寄り添って'], ['b1665', 'だから、'],
  ['b1666', '言えたんだ。'], ['b1667', '傘はそのまま、'],
  ['b1670', '二つが背中を'], ['b1673', '台帳は、'],
  ['b1677', '背中を押した。'], ['b1679', 'あの日は、'],
  ['b1680', 'レジを守った。'],
  ['b243', '美咲さん。'], ['b552', '俺は、ずっと'],
  ['b682', '美咲さんのことが'], ['b1111', '……好きで'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：s1/s2/s3 の設定箇所は b35/b108/b191 のみで肯定=1／否定=0
for (const [id, flag] of [['b35', 's1'], ['b108', 's2'], ['b191', 's3']]) {
  const c = g.scenes.find(x => x.id === id);
  if (!c || !c.choice || c.choice[0].set[flag] !== 1 || c.choice[1].set[flag] !== 0) {
    throw new Error(`${id} set mismatch: ${JSON.stringify(c && c.choice)}`);
  }
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (!c.set) continue;
    for (const flag of ['s1', 's2', 's3']) {
      if (flag in c.set && !['b35', 'b108', 'b191'].includes(n.id)) {
        throw new Error(`unexpected ${flag} setter: ${n.id}`);
      }
    }
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の終わりを', '手柄にしないで', '手柄にしたい', '黙るのは楽', 'レジの後ろは', '安全だから', '夢みたいで', '怖いんだ', '言えたのは私', '五年を奪わず', '手柄にせず', 'レジに隠れず', '隣で聞くよ', '言うか、聞くか', '私の言葉だね', '寄り添うことも', '背中を押すことも', '彼女が自分の言葉', '言えるための手', '寄り添うことには', '夢みたいなまま', '五年を終わらせた']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1309 への全到達状態が
// GOOD 判定通過後（b218 通過・b245 未通過）のみであり、s1/s2/s3 の
// 組合せが GOOD の4型のみであること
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
const q = [[g.scenes[0].id, {}, false, false]];
let hits = 0;
const combosAtAnchor = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'b218';
  const isNormal = normal || id === 'b245';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b1309') {
    hits++;
    if (!isGood || isNormal) throw new Error(`b1309 reached off GOOD route: ${JSON.stringify(f)}`);
    combosAtAnchor.add(`${f.s1 || 0}${f.s2 || 0}${f.s3 || 0}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: b1309');
if ([...combosAtAnchor].sort().join(',') !== '011,101,110,111') {
  throw new Error(`s combos at b1309 mismatch: ${JSON.stringify([...combosAtAnchor])}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1309').jump = 'b1944';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: b1309 -> b1944..b1971 -> b1656 (${SCENE.length} new nodes, anchor hits ${hits}, combos ${[...combosAtAnchor].sort().join('/')})`);
