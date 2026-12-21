/**
 * Class 10 — Part II, Chapter 14: Probability (CBSE/NCERT)
 * 6 Interactive Labs: Multi-Coin Tosses, Dice 6x6 Sample Space, 52-Card Deck & Spinner, Bounds P(E), Complementary P(not E), Prediction Challenge
 */
(function (global) {
  'use strict';

  const Ch10_14 = {
    num: 14, displayNum: 14, grade: 10, part: 2,
    title: 'Probability',
    subtitle: 'Equally Likely Outcomes, 2-Dice 6×6 Sample Space, 52-Card Deck, P(E)+P(not E)=1 & Genuine Random Simulation',
    icon: '🎲',
    modules: [
      {
        id: '10.14.1', num: '14.1', shortTitle: 'Multi-Coin Tosses',
        title: '14.1 Multi-Coin Toss Lab: Empirical Convergence vs Theoretical P(E)',
        titleHi: '14.1 सिक्का उछाल प्रयोग (सैद्धांतिक बनाम प्रायोगिक प्रायिकता)',
        explore: 'Run genuine random coin flips (1, 10, 50, or 200 tosses at a time)! Notice small sample sizes scatter widely, while large trials converge cleanly toward exact theoretical P(E)!',
        realWorld: 'Sports coin tosses, quality-control sampling, weather forecasts, genetics ratios.',
        keyTerms: 'Sample Space S = {H,T}ⁿ, Equally Likely Outcomes, Experimental vs Theoretical Probability.',
        instruction: 'Select 1, 2, or 3 coins, then click Flip 1 / +50 / +200 to run genuine random flips.',
        formulas: [
          { eq: '2 Coins: S = {HH, HT, TH, TT} ⇒ n(S) = 4   |   3 Coins: n(S) = 8', vars: 'Careful: HT ≠ TH when coins are tossed simultaneously!', condition: 'P(Exactly 1 Head in 2 coins) = {HT, TH}/4 = 2/4 = 0.5 (NOT 1/3!).', example: 'P(At least 1 Head in 2 coins) = {HH, HT, TH}/4 = 3/4 = 0.75' }
        ],
        initState() { return { coins: 2, trials: 0, success: 0, last: '—', target: 'atLeast1H' }; },
        getReadout(st) {
          const nS = Math.pow(2, st.coins);
          const theoNum = st.target === 'allH' ? 1 : (st.target === 'atLeast1H' ? nS - 1 : st.coins);
          const theo = theoNum / nS;
          const emp = st.trials > 0 ? st.success / st.trials : 0;
          return [
            { cls: 'blue', text: `n(S) = ${nS}` },
            { cls: 'orange', text: `Theory = ${theoNum}/${nS} (${(theo * 100).toFixed(1)}%)` },
            { cls: 'green', text: `Observed = ${st.success}/${st.trials} (${st.trials ? (emp * 100).toFixed(1) : '0.0'}%)` }
          ];
        },
        getSteps(st) {
          const nS = Math.pow(2, st.coins), theoNum = st.target === 'allH' ? 1 : (st.target === 'atLeast1H' ? nS - 1 : st.coins);
          return [
            { title: '1. Theoretical Sample Space Size n(S) = 2ⁿ', formula: `n(S) = 2^${st.coins} = ${nS} equally likely outcomes`, sub: 'List every H/T sequence preserving order.', result: `n(S) = ${nS}` },
            { title: '2. Compare Random Trials vs Theory', formula: `Theoretical = ${(theoNum / nS).toFixed(3)}   |   Observed (${st.trials} flips) = ${st.trials ? (st.success / st.trials).toFixed(3) : 'Run flips!'}`, sub: `Last flip: ${st.last}`, result: `${theoNum}/${nS}` }
          ];
        },
        getObservation(st) { return st.trials === 0 ? 'Click Flip to start generating genuine random trials!' : `After ${st.trials} random tosses, empirical ratio is ${(st.success / st.trials).toFixed(3)} near theory!`; },
        renderSVG(st) {
          const nS = Math.pow(2, st.coins), theo = (st.target === 'allH' ? 1 : (st.target === 'atLeast1H' ? nS - 1 : st.coins)) / nS;
          const emp = st.trials > 0 ? st.success / st.trials : 0;
          return `
            <text x="340" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-blue)">Coins = ${st.coins} | Last Outcome: ${st.last}</text>
            <rect x="130" y="105" width="420" height="36" rx="8" fill="rgba(255,255,255,0.06)"/>
            <rect x="130" y="105" width="${420 * theo}" height="36" rx="8" fill="rgba(249,115,22,0.55)" stroke="var(--ml-orange)" stroke-width="2"/>
            <text x="130" y="96" font-size="12" font-weight="800" fill="var(--ml-orange)">Theoretical P(E) = ${(theo * 100).toFixed(1)}%</text>
            <rect x="130" y="195" width="420" height="36" rx="8" fill="rgba(255,255,255,0.06)"/>
            <rect x="130" y="195" width="${420 * emp}" height="36" rx="8" fill="rgba(16,185,129,0.55)" stroke="var(--ml-green)" stroke-width="2"/>
            <text x="130" y="186" font-size="12" font-weight="800" fill="var(--ml-green)">Observed Empirical (${st.trials} trials) = ${st.trials ? (emp * 100).toFixed(1) : '0.0'}%</text>
            <text x="340" y="295" text-anchor="middle" font-size="12" fill="var(--ml-text-muted)">Try +200 Flips repeatedly to watch green approach orange!</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-pill-row">${[1, 2, 3].map(c => `<button class="ml-pill-btn ${st.coins === c ? 'active' : ''}" onclick="MathLabCore.act('coins',${c})">${c} Coin${c > 1 ? 's' : ''}</button>`).join('')}</div></div>
            <div class="ml-ctrl-group"><div class="ml-pill-row">
              <button class="ml-pill-btn ${st.target === 'atLeast1H' ? 'active' : ''}" onclick="MathLabCore.act('target','atLeast1H')">≥ 1 Head</button>
              <button class="ml-pill-btn ${st.target === 'exactly1H' ? 'active' : ''}" onclick="MathLabCore.act('target','exactly1H')">Exactly 1 H</button>
              <button class="ml-pill-btn ${st.target === 'allH' ? 'active' : ''}" onclick="MathLabCore.act('target','allH')">All Heads</button>
            </div></div>
            <div class="ml-pill-row" style="margin-bottom:8px;">
              <button class="ml-btn ml-btn-primary" onclick="MathLabCore.act('flip',1)">Flip 1</button>
              <button class="ml-btn ml-btn-outline" onclick="MathLabCore.act('flip',50)">+50 Flips</button>
              <button class="ml-btn ml-btn-outline" onclick="MathLabCore.act('flip',200)">+200 Flips</button>
              <button class="ml-btn ml-btn-outline" onclick="MathLabCore.act('clear',1)">Clear</button>
            </div>
          `;
        },
        action(st, n, v) {
          if (n === 'coins') { st.coins = Number(v); st.trials = 0; st.success = 0; st.last = '—'; }
          else if (n === 'target') { st.target = v; st.trials = 0; st.success = 0; }
          else if (n === 'clear') { st.trials = 0; st.success = 0; st.last = '—'; }
          else if (n === 'flip') {
            const k = Number(v);
            for (let i = 0; i < k; i++) {
              let heads = 0, str = '';
              for (let c = 0; c < st.coins; c++) {
                const h = Math.random() < 0.5;
                if (h) heads++;
                str += h ? 'H' : 'T';
              }
              st.trials++;
              if ((st.target === 'allH' && heads === st.coins) || (st.target === 'atLeast1H' && heads >= 1) || (st.target === 'exactly1H' && heads === 1)) st.success++;
              if (i === k - 1) st.last = str;
            }
          }
        },
        challenge: {
          prompt: 'When 2 coins are tossed simultaneously, what is the total number of equally likely outcomes n(S)?',
          type: 'numeric',
          hint: 'Count {HH, HT, TH, TT}.',
          verify(st, ans) { return Number(ans) === 4 ? { ok: true, msg: 'Exact! {HH, HT, TH, TT} gives 4 outcomes!' } : { ok: false, msg: '2 × 2 = 4 outcomes!' }; }
        }
      },

      {
        id: '10.14.2', num: '14.2', shortTitle: 'Dice 6×6 Sample Space',
        title: '14.2 Two-Dice 6×6 Sample Space Explorer (36 Ordered Pairs)',
        titleHi: '14.2 दो पासे (6×6 = 36 परिणाम) प्रयोगशाला',
        explore: 'Inspect the complete 6 × 6 = 36 outcome table for rolling two dice! Highlight Sums, Doubles, or roll genuine random pairs to compare counts.',
        keyTerms: '36 Ordered Pairs (i, j), Sum = 7 Peak (6/36), Doublet (6/36 = 1/6).',
        instruction: 'Select a target condition (Sum = 7, Sum ≥ 10, Doublets, Sum Even) or roll two dice live!',
        formulas: [
          { eq: 'P(Sum = 7) = 6/36 = 1/6   |   P(Doublet) = 6/36 = 1/6   |   P(Sum = 2 or 12) = 1/36', vars: 'n(S) = 6 × 6 = 36 equally likely ordered pairs', condition: '(2,5) and (5,2) are TWO DIFFERENT outcomes!', example: 'Sum = 7 occurs 6 ways: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1).' }
        ],
        initState() { return { filter: 'sum7', roll: [3, 4], rolls: 0, hits: 0 }; },
        getReadout(st) {
          let fav = 0;
          for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) {
            if ((st.filter === 'sum7' && i + j === 7) || (st.filter === 'sum10' && i + j >= 10) || (st.filter === 'doublet' && i === j) || (st.filter === 'even' && (i + j) % 2 === 0)) fav++;
          }
          return [{ cls: 'blue', text: `n(E) = ${fav} / 36` }, { cls: 'green', text: `P(E) = ${(fav / 36).toFixed(3)}` }, { cls: 'orange', text: `Last Roll: (${st.roll[0]},${st.roll[1]})` }];
        },
        getSteps(st) {
          const map = { sum7: ['Sum = 7', 6], sum10: ['Sum ≥ 10', 6], doublet: ['Doublets (i = j)', 6], even: ['Even Sum', 18] }[st.filter];
          return [
            { title: '1. Count Highlighted Green Cells out of 36', formula: `${map[0]} has ${map[1]} matching pairs in the 6×6 grid`, sub: 'Every cell represents one equally likely outcome.', result: `${map[1]}/36` },
            { title: '2. Compute P(E) = n(E) / 36', formula: `P(E) = ${map[1]} / 36 = ${(map[1] / 36).toFixed(4)}`, sub: 'Notice Sum=7 and Sum≥10 both equal 6/36 = 1/6!', result: `${(map[1] / 36).toFixed(3)}` }
          ];
        },
        getObservation(st) { return 'Why is Sum = 7 most likely when rolling 2 dice? Six diagonal cells sum to 7, vs only one cell for 2 or 12!'; },
        renderSVG(st) {
          let svg = `<text x="340" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">Two-Dice Sample Space (36 Pairs) | Last Roll: (${st.roll[0]}, ${st.roll[1]})</text>`;
          const ox = 155, oy = 52, cell = 46;
          for (let i = 1; i <= 6; i++) {
            for (let j = 1; j <= 6; j++) {
              const x = ox + (j - 1) * cell, y = oy + (i - 1) * cell;
              const match = (st.filter === 'sum7' && i + j === 7) || (st.filter === 'sum10' && i + j >= 10) || (st.filter === 'doublet' && i === j) || (st.filter === 'even' && (i + j) % 2 === 0);
              const isLast = st.roll[0] === i && st.roll[1] === j;
              svg += `<rect x="${x}" y="${y}" width="${cell - 4}" height="${cell - 4}" rx="5" fill="${match ? 'rgba(16,185,129,0.28)' : 'rgba(255,255,255,0.04)'}" stroke="${isLast ? 'var(--ml-orange)' : (match ? 'var(--ml-green)' : 'var(--ml-border)')}" stroke-width="${isLast ? 3 : 1}"/>`;
              svg += `<text x="${x + (cell - 4) / 2}" y="${y + (cell - 4) / 2 + 4}" text-anchor="middle" font-size="11" font-weight="${match ? 800 : 500}" fill="${match ? 'var(--ml-green)' : 'var(--ml-text-muted)'}">${i},${j}</text>`;
            }
          }
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-pill-row">
              <button class="ml-pill-btn ${st.filter === 'sum7' ? 'active' : ''}" onclick="MathLabCore.act('filter','sum7')">Sum = 7</button>
              <button class="ml-pill-btn ${st.filter === 'sum10' ? 'active' : ''}" onclick="MathLabCore.act('filter','sum10')">Sum ≥ 10</button>
              <button class="ml-pill-btn ${st.filter === 'doublet' ? 'active' : ''}" onclick="MathLabCore.act('filter','doublet')">Doublets</button>
              <button class="ml-pill-btn ${st.filter === 'even' ? 'active' : ''}" onclick="MathLabCore.act('filter','even')">Even Sum</button>
            </div></div>
            <button class="ml-btn ml-btn-primary" style="width:100%;" onclick="MathLabCore.act('roll',1)">Roll Two Dice Randomly</button>
          `;
        },
        action(st, n, v) {
          if (n === 'filter') st.filter = v;
          else if (n === 'roll') { st.roll = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; st.rolls++; }
        },
        challenge: {
          prompt: 'How many outcomes in the 2-dice sample space have a sum equal to 12?',
          type: 'numeric',
          hint: 'Only (6,6) sums to 12.',
          verify(st, ans) { return Number(ans) === 1 ? { ok: true, msg: 'Exact! Only (6,6) gives 12 ⇒ P = 1/36!' } : { ok: false, msg: 'Only 1 outcome: (6,6)!' }; }
        }
      },

      {
        id: '10.14.3', num: '14.3', shortTitle: '52-Card Deck & Spinner',
        title: '14.3 52-Card Deck Breakdown (Suits, Honours, Face Cards & Random Draw)',
        titleHi: '14.3 ताश के 52 पत्ते और स्पिनर प्रयोग',
        explore: 'Master the exact structure of a standard 52-card deck: 4 Suits (13 each), 26 Red + 26 Black, 4 Aces, and 12 Face Cards (J, Q, K — Aces are NOT face cards!).',
        keyTerms: '52 Cards, 26 Red / 26 Black, 12 Face Cards (4J + 4Q + 4K), 6 Red Face Cards.',
        instruction: 'Highlight different card events (Ace, Red Card, Face Card, King of Spades, Diamond) and draw a random card!',
        formulas: [
          { eq: '52 Cards = 4 Suits × 13 Cards   |   Face Cards = 12 (J, Q, K × 4 suits)', vars: 'Red Suits: Hearts ♥ & Diamonds ♦; Black Suits: Spades ♠ & Clubs ♣', condition: 'Ace is an HONOUR card, NOT a Face Card! (Only J, Q, K have faces.)', example: 'P(Red Face Card) = 6/52 = 3/26' }
        ],
        initState() { return { event: 'face', drawn: 'Q♥', draws: 0 }; },
        getReadout(st) {
          const cnt = { ace: 4, red: 26, face: 12, redFace: 6, kingSpade: 1 }[st.event];
          return [{ cls: 'blue', text: `Favourable n(E) = ${cnt} / 52` }, { cls: 'green', text: `P(E) = ${(cnt / 52).toFixed(4)}` }, { cls: 'orange', text: `Last Card: ${st.drawn}` }];
        },
        getSteps(st) {
          const desc = { ace: ['4 Aces (1 per suit)', 4], red: ['26 Red Cards (13 ♥ + 13 ♦)', 26], face: ['12 Face Cards (J, Q, K in 4 suits)', 12], redFace: ['6 Red Face Cards (J, Q, K in ♥, ♦)', 6], kingSpade: ['1 King of Spades (K♠)', 1] }[st.event];
          return [
            { title: '1. Count Cards Matching Event', formula: `${desc[0]} ⇒ n(E) = ${desc[1]}`, sub: 'Total well-shuffled deck n(S) = 52.', result: `${desc[1]} / 52` },
            { title: '2. Simplify P(E) = n(E) / 52', formula: `P(E) = ${desc[1]} / 52 ≈ ${(desc[1] / 52).toFixed(4)}`, sub: 'Note: Ace is NOT counted among Face Cards.', result: `${(desc[1] / 52).toFixed(3)}` }
          ];
        },
        getObservation(st) { return 'Remember: 12 Face Cards total (J, Q, K × 4), NOT 16 (Aces have no human face!).'; },
        renderSVG(st) {
          const suits = [{ s: '♠', c: 'var(--ml-text)' }, { s: '♥', c: 'var(--ml-rose)' }, { s: '♦', c: 'var(--ml-rose)' }, { s: '♣', c: 'var(--ml-text)' }];
          const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
          let svg = `<text x="340" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">52-Card Deck Map | Drawn: ${st.drawn}</text>`;
          suits.forEach((su, row) => {
            ranks.forEach((rk, col) => {
              const x = 42 + col * 47, y = 65 + row * 68;
              const isRed = row === 1 || row === 2, isFace = col >= 10, isAce = col === 0;
              const match = (st.event === 'ace' && isAce) || (st.event === 'red' && isRed) || (st.event === 'face' && isFace) || (st.event === 'redFace' && isRed && isFace) || (st.event === 'kingSpade' && row === 0 && col === 12);
              svg += `<rect x="${x}" y="${y}" width="40" height="54" rx="5" fill="${match ? 'rgba(16,185,129,0.28)' : 'rgba(255,255,255,0.04)'}" stroke="${match ? 'var(--ml-green)' : 'var(--ml-border)'}" stroke-width="${match ? 2 : 1}"/>`;
              svg += `<text x="${x + 20}" y="${y + 24}" text-anchor="middle" font-size="12" font-weight="800" fill="${su.c}">${rk}</text>`;
              svg += `<text x="${x + 20}" y="${y + 42}" text-anchor="middle" font-size="13" fill="${su.c}">${su.s}</text>`;
            });
          });
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-pill-row">
              <button class="ml-pill-btn ${st.event === 'face' ? 'active' : ''}" onclick="MathLabCore.act('event','face')">Face Card (12)</button>
              <button class="ml-pill-btn ${st.event === 'redFace' ? 'active' : ''}" onclick="MathLabCore.act('event','redFace')">Red Face (6)</button>
              <button class="ml-pill-btn ${st.event === 'ace' ? 'active' : ''}" onclick="MathLabCore.act('event','ace')">Ace (4)</button>
              <button class="ml-pill-btn ${st.event === 'red' ? 'active' : ''}" onclick="MathLabCore.act('event','red')">Red Card (26)</button>
              <button class="ml-pill-btn ${st.event === 'kingSpade' ? 'active' : ''}" onclick="MathLabCore.act('event','kingSpade')">King of ♠ (1)</button>
            </div></div>
            <button class="ml-btn ml-btn-primary" style="width:100%;" onclick="MathLabCore.act('draw',1)">Draw Random Card</button>
          `;
        },
        action(st, n, v) {
          if (n === 'event') st.event = v;
          else if (n === 'draw') {
            const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], suits = ['♠', '♥', '♦', '♣'];
            st.drawn = ranks[Math.floor(Math.random() * 13)] + suits[Math.floor(Math.random() * 4)];
            st.draws++;
          }
        },
        challenge: {
          prompt: 'How many Face Cards (J, Q, K) exist in a standard 52-card deck?',
          type: 'numeric',
          hint: '3 face cards × 4 suits.',
          verify(st, ans) { return Number(ans) === 12 ? { ok: true, msg: 'Correct! 12 Face Cards (P = 12/52 = 3/13)!' } : { ok: false, msg: '3 ranks (J,Q,K) × 4 suits = 12 face cards.' }; }
        }
      },

      {
        id: '10.14.4', num: '14.4', shortTitle: 'Bounds 0 ≤ P(E) ≤ 1',
        title: '14.4 Theoretical Formula P(E) = n(E)/n(S) & Universal Bounds [0, 1]',
        titleHi: '14.4 सैद्धांतिक सूत्र और सीमा 0 ≤ P(E) ≤ 1',
        explore: 'Probability is ALWAYS bounded between 0 (Impossible Event) and 1 (Sure Event)! A student claiming P(E) = 1.2 or −0.3 is ALWAYS mathematically impossible.',
        keyTerms: '0 ≤ P(E) ≤ 1, Impossible Event (P = 0), Sure/Certain Event (P = 1).',
        instruction: 'Adjust favourable marbles k inside an urn of N total marbles and watch P(E) glide across the [0, 1] meter.',
        formulas: [
          { eq: '0 ≤ P(E) ≤ 1   |   P(Impossible) = 0   |   P(Sure) = 1', vars: 'n(E) ≤ n(S) always!', condition: 'Any negative number, > 1, or > 100% can NEVER be a valid probability.', example: 'Rolling a 7 on a standard 1–6 die is Impossible ⇒ P = 0/6 = 0.' }
        ],
        initState() { return { fav: 3, total: 10 }; },
        getReadout(st) {
          const p = st.fav / st.total;
          const label = p === 0 ? 'Impossible Event (0)' : (p === 1 ? 'Sure Event (1)' : 'Possible Event');
          return [{ cls: 'blue', text: `P(E) = ${st.fav}/${st.total} = ${p.toFixed(2)}` }, { cls: p === 0 ? 'rose' : 'green', text: label }];
        },
        getSteps(st) {
          const p = st.fav / st.total;
          return [
            { title: '1. Verify 0 ≤ n(E) ≤ n(S)', formula: `0 ≤ ${st.fav} ≤ ${st.total}`, sub: 'Favourable count can never be negative or exceed total outcomes.', result: 'Valid' },
            { title: '2. Compute P(E) in [0, 1]', formula: `P(E) = ${st.fav} / ${st.total} = ${p.toFixed(2)} (${(p * 100).toFixed(0)}%)`, sub: p === 0 ? 'P = 0 ⇒ Impossible!' : (p === 1 ? 'P = 1 ⇒ Sure Event!' : 'Strictly between 0 and 1.'), result: `${p.toFixed(2)}` }
          ];
        },
        getObservation(st) { return st.fav === 0 ? '0 favourable outcomes ⇒ Impossible Event (P = 0)!' : (st.fav === st.total ? 'All outcomes favourable ⇒ Sure Event (P = 1)!' : `Probability ${(st.fav / st.total).toFixed(2)} sits strictly inside [0, 1].`); },
        renderSVG(st) {
          const p = st.fav / st.total, px = 110 + p * 460;
          let svg = `<line x1="110" y1="210" x2="570" y2="210" stroke="var(--ml-text-muted)" stroke-width="4" stroke-linecap="round"/>`;
          svg += `<text x="110" y="242" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-rose)">0 (Impossible)</text>`;
          svg += `<text x="340" y="242" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">0.5 (50%)</text>`;
          svg += `<text x="570" y="242" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-green)">1 (Sure)</text>`;
          svg += `<circle cx="${px}" cy="210" r="11" fill="var(--ml-orange)"/>`;
          svg += `<text x="${px}" y="185" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-orange)">P(E) = ${p.toFixed(2)}</text>`;
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Favourable Outcomes n(E)</span><span class="ml-ctrl-val">${st.fav}</span></div><input class="ml-slider" type="range" min="0" max="${st.total}" value="${st.fav}" oninput="MathLabCore.act('fav',this.value)"></div>
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Total Outcomes n(S)</span><span class="ml-ctrl-val">${st.total}</span></div><input class="ml-slider" type="range" min="4" max="20" value="${st.total}" oninput="MathLabCore.act('total',this.value)"></div>
          `;
        },
        action(st, n, v) { st[n] = Number(v); if (st.fav > st.total) st.fav = st.total; },
        challenge: {
          prompt: 'Which number CANNOT be the probability of an event: 0.7, 0, 1.5, or 0.25? Enter the invalid value.',
          type: 'numeric',
          hint: 'Probability can never exceed 1.',
          verify(st, ans) { return Number(ans) === 1.5 ? { ok: true, msg: 'Exact! 1.5 > 1 is impossible!' } : { ok: false, msg: '1.5 exceeds 1, so it cannot be a probability!' }; }
        }
      },

      {
        id: '10.14.5', num: '14.5', shortTitle: 'Complementary P(not E)',
        title: '14.5 Complementary Events: P(E) + P(not E) = 1',
        titleHi: '14.5 पूरक घटना: P(E) + P(Ē) = 1',
        explore: 'Splitting a bag into Winning vs Losing marbles shows WHY P(E) and P(not E) ALWAYS sum to 1! Knowing P(E) immediately gives P(not E) = 1 − P(E).',
        keyTerms: 'Complement Ē ("not E"), P(Ē) = 1 − P(E), Exhaustive Split.',
        instruction: 'Adjust P(E) directly or marble counts and watch P(E) + P(not E) always add up to 1.00.',
        formulas: [
          { eq: 'P(E) + P(not E) = 1   ⇒   P(not E) = 1 − P(E)', vars: 'Ē denotes the complement of event E', condition: 'Great shortcut for "At least one" problems: P(≥1) = 1 − P(none)!', example: 'If P(Winning) = 0.05 ⇒ P(Not Winning) = 1 − 0.05 = 0.95' }
        ],
        initState() { return { pPct: 35 }; },
        getReadout(st) {
          const p = st.pPct / 100, np = 1 - p;
          return [{ cls: 'blue', text: `P(E) = ${p.toFixed(2)}` }, { cls: 'orange', text: `P(not E) = ${np.toFixed(2)}` }, { cls: 'green', text: `Sum = ${(p + np).toFixed(2)}` }];
        },
        getSteps(st) {
          const p = st.pPct / 100, np = 1 - p;
          return [
            { title: '1. Given Event Probability P(E)', formula: `P(E) = ${p.toFixed(2)} (${st.pPct}%)`, sub: 'Proportion of favourable outcomes.', result: `${p.toFixed(2)}` },
            { title: '2. Subtract from 1 for Complement', formula: `P(not E) = 1 − ${p.toFixed(2)} = ${np.toFixed(2)} (${100 - st.pPct}%)`, sub: 'Together E and not-E exhaust 100% of S.', result: `${np.toFixed(2)}` }
          ];
        },
        getObservation(st) { return `${(st.pPct / 100).toFixed(2)} + ${(1 - st.pPct / 100).toFixed(2)} = 1.00 always holds identically!`; },
        renderSVG(st) {
          const w1 = 440 * (st.pPct / 100), w2 = 440 - w1;
          return `
            <text x="340" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-green)">Whole Sample Space S = 1.00 (100%)</text>
            <rect x="120" y="135" width="${w1}" height="56" fill="rgba(56,189,248,0.45)" stroke="var(--ml-blue)" stroke-width="2"/>
            <rect x="${120 + w1}" y="135" width="${w2}" height="56" fill="rgba(249,115,22,0.45)" stroke="var(--ml-orange)" stroke-width="2"/>
            <text x="${120 + w1 / 2}" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-text)">${st.pPct > 12 ? `P(E)=${(st.pPct / 100).toFixed(2)}` : ''}</text>
            <text x="${120 + w1 + w2 / 2}" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-text)">${st.pPct < 88 ? `P(Ē)=${(1 - st.pPct / 100).toFixed(2)}` : ''}</text>
            <text x="340" y="245" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-blue)">${(st.pPct / 100).toFixed(2)} + ${(1 - st.pPct / 100).toFixed(2)} = 1.00</text>
          `;
        },
        renderControls(st) {
          return `<div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>P(E) (%)</span><span class="ml-ctrl-val">${st.pPct}%</span></div><input class="ml-slider" type="range" min="0" max="100" value="${st.pPct}" oninput="MathLabCore.act('pPct',this.value)"></div>`;
        },
        action(st, n, v) { st[n] = Number(v); },
        challenge: {
          prompt: 'If P(E) = 0.05, what is the probability of "not E"?',
          type: 'numeric',
          hint: '1 − 0.05.',
          verify(st, ans) { return Math.abs(Number(ans) - 0.95) < 0.001 ? { ok: true, msg: 'Exact! 1 − 0.05 = 0.95!' } : { ok: false, msg: 'Compute 1 − 0.05 = 0.95.' }; }
        }
      },

      {
        id: '10.14.6', num: '14.6', shortTitle: 'Prediction vs Simulation',
        title: '14.6 Probability Prediction Challenge (Guess Before Simulating!)',
        titleHi: '14.6 प्रायिकता पूर्वानुमान बनाम वास्तविक प्रयोग चुनौती',
        explore: 'Enter your predicted percentage BEFORE running a live random marble simulation! Watch how genuine random draws wobble in short runs and stabilize near your prediction in long runs!',
        keyTerms: 'Prediction, Random Fluctuation (Small N), Law of Large Numbers (Large N).',
        instruction: 'Bag contains 3 Red, 2 Blue, and 5 Green marbles (Total 10). Set your predicted P(Red %) FIRST, then simulate 50 or 500 random draws!',
        formulas: [
          { eq: 'Theoretical P(Red) = 3 / 10 = 30%', vars: 'Short runs may show 20% or 40%; 500+ draws tighten near 30%!', condition: 'Always check BOTH theoretical formula AND real sample scatter.', example: '3 Red / 10 total = 0.30 = 30%' }
        ],
        initState() { return { pred: 30, locked: false, draws: 0, reds: 0 }; },
        getReadout(st) {
          const emp = st.draws > 0 ? (st.reds / st.draws) * 100 : 0;
          return [{ cls: 'blue', text: `Your Prediction: ${st.pred}%` }, { cls: 'orange', text: `Theory: 30%` }, { cls: 'green', text: `Observed (${st.draws}): ${st.draws ? emp.toFixed(1) : '0.0'}%` }];
        },
        getSteps(st) {
          const emp = st.draws > 0 ? (st.reds / st.draws) * 100 : 0;
          return [
            { title: '1. Theoretical Calculation (3 Red out of 10)', formula: 'P(Red) = 3 / 10 = 0.30 = 30%', sub: `Your pre-simulation prediction: ${st.pred}%.`, result: '30%' },
            { title: '2. Compare Genuine Random Draws', formula: st.draws > 0 ? `${st.reds} Red in ${st.draws} random draws = ${emp.toFixed(1)}%` : 'Lock prediction & click Run +50/+500!', sub: 'Notice scatter shrinks as trials increase!', result: st.draws ? `${emp.toFixed(1)}%` : 'Pending' }
          ];
        },
        getObservation(st) { return st.draws === 0 ? 'Predict P(Red)% first, then simulate to see how theory predicts reality!' : `After ${st.draws} draws, empirical ${((st.reds / st.draws) * 100).toFixed(1)}% tracks 30% theory!`; },
        renderSVG(st) {
          const emp = st.draws > 0 ? (st.reds / st.draws) * 100 : 0;
          const colors = ['var(--ml-rose)', 'var(--ml-rose)', 'var(--ml-rose)', 'var(--ml-blue)', 'var(--ml-blue)', 'var(--ml-green)', 'var(--ml-green)', 'var(--ml-green)', 'var(--ml-green)', 'var(--ml-green)'];
          let svg = `<text x="340" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-blue)">Urn: 3 Red, 2 Blue, 5 Green (Total = 10 Marbles)</text>`;
          colors.forEach((c, i) => { svg += `<circle cx="${130 + i * 48}" cy="105" r="16" fill="${c}" opacity="0.85"/>`; });
          svg += `<text x="120" y="182" font-size="12" font-weight="800" fill="var(--ml-blue)">Your Prediction: ${st.pred}%</text>`;
          svg += `<rect x="120" y="192" width="440" height="22" rx="6" fill="rgba(255,255,255,0.06)"/><rect x="120" y="192" width="${4.4 * st.pred}" height="22" rx="6" fill="var(--ml-blue)"/>`;
          svg += `<text x="120" y="250" font-size="12" font-weight="800" fill="var(--ml-green)">Observed Empirical (${st.draws} draws): ${emp.toFixed(1)}%</text>`;
          svg += `<rect x="120" y="260" width="440" height="22" rx="6" fill="rgba(255,255,255,0.06)"/><rect x="120" y="260" width="${4.4 * emp}" height="22" rx="6" fill="var(--ml-green)"/>`;
          return svg;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group"><div class="ml-ctrl-label"><span>Your Predicted P(Red) %</span><span class="ml-ctrl-val">${st.pred}%</span></div><input class="ml-slider" type="range" min="0" max="100" step="5" value="${st.pred}" oninput="MathLabCore.act('pred',this.value)"></div>
            <div class="ml-pill-row" style="margin-bottom:8px;">
              <button class="ml-btn ml-btn-primary" onclick="MathLabCore.act('sim',50)">Run +50 Draws</button>
              <button class="ml-btn ml-btn-outline" onclick="MathLabCore.act('sim',500)">Run +500 Draws</button>
              <button class="ml-btn ml-btn-outline" onclick="MathLabCore.act('reset',1)">Reset</button>
            </div>
          `;
        },
        action(st, n, v) {
          if (n === 'pred') st.pred = Number(v);
          else if (n === 'reset') { st.draws = 0; st.reds = 0; }
          else if (n === 'sim') {
            const k = Number(v);
            for (let i = 0; i < k; i++) { st.draws++; if (Math.random() < 0.3) st.reds++; }
          }
        },
        challenge: {
          prompt: 'If a bag has 3 Red, 2 Blue, and 5 Green marbles, what is the probability of NOT drawing a Red marble (as a decimal)?',
          type: 'numeric',
          hint: '1 − 3/10 = 7/10.',
          verify(st, ans) { return Math.abs(Number(ans) - 0.7) < 0.001 ? { ok: true, msg: 'Exact! 7 non-red / 10 = 0.7!' } : { ok: false, msg: '(2 + 5)/10 = 7/10 = 0.7.' }; }
        }
      }
    ]
  };

  if (global.MathLabCore) global.MathLabCore.registerChapter('10-14', Ch10_14);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch10_14;
})(typeof window !== 'undefined' ? window : globalThis);
