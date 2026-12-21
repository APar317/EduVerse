/**
 * Class 9 — Part I, Chapter 7: The Mathematics of Maybe – Introduction to Probability (NCERT Ganita Manjari)
 * 4 Interactive Random-Experiment Simulation Modules
 */
(function (global) {
  'use strict';

  function expProb(count, total) {
    return total > 0 ? Math.round((count / total) * 1000) / 1000 : 0;
  }

  const Ch9_7 = {
    num: 7, displayNum: 7, grade: 9, part: 1,
    title: 'The Mathematics of Maybe – Introduction to Probability',
    subtitle: 'Run random coin, dice, spinner & card experiments (10 to 1,000 trials) and watch experimental frequencies converge to theory',
    icon: '🎲',
    expProb,
    modules: [
      {
        id: '9.7.1', num: '7.1', shortTitle: 'Coin Toss Lab',
        title: '7.1 Fair Coin Toss: Experimental vs Theoretical Convergence',
        explore: 'Tossing a fair coin gives Heads or Tails with equal theoretical probability P(H) = 0.5. Small samples bounce around, while 500–1000 genuine random trials converge close to 0.5!',
        realWorld: 'Quality-control inspectors and weather models rely on large trial counts so random noise settles toward true probability.',
        keyTerms: 'Random Experiment, Equally Likely Outcomes, Experimental P(E) = freq/N, Theoretical P(E) = 1/2.',
        instruction: 'Click Toss 1, +10, +50, +100, or +500 trials to observe live Heads vs Tails frequency convergence.',
        initState() { return { heads: 0, tails: 0, last: '—' }; },
        getReadout(st) {
          const tot = st.heads + st.tails;
          return [
            { cls: 'blue', text: `Total Trials N = ${tot}` },
            { cls: 'green', text: `P_exp(H) = ${expProb(st.heads, tot).toFixed(3)}` },
            { cls: 'purple', text: `Theory P(H) = 0.500` }
          ];
        },
        getSteps(st) {
          const tot = st.heads + st.tails;
          const exp = tot ? (st.heads / tot).toFixed(3) : '0.000';
          return [
            { title: '1. Count Trial Outcomes', formula: `Heads = ${st.heads},  Tails = ${st.tails},  Total Tosses N = ${tot}`, sub: 'Experimental probability divides favourable observed counts by total trials performed.', result: `N = ${tot}` },
            { title: '2. Compare Experimental vs Theoretical Probability', formula: `P_exp(H) = ${st.heads}/${tot || 1} = ${exp}   vs   P_theory(H) = 1/2 = 0.500`, sub: tot < 20 ? 'Small trial counts fluctuate wildly; run 100+ tosses to watch Law of Large Numbers converge!' : `Deviation from 0.500: ${Math.abs(Number(exp) - 0.5).toFixed(3)}.`, result: `P_exp = ${exp}` }
          ];
        },
        getObservation(st) {
          const tot = st.heads + st.tails;
          if (!tot) return 'No coin tossed yet — run 10, 100, or 500 random trials to compare P_exp(H) against 0.500!';
          return `Out of ${tot} genuine random tosses: ${st.heads} Heads (${(expProb(st.heads, tot) * 100).toFixed(1)}%) and ${st.tails} Tails (${(expProb(st.tails, tot) * 100).toFixed(1)}%).`;
        },
        renderStage(st) {
          const tot = st.heads + st.tails;
          const hPct = tot ? Math.round((st.heads / tot) * 100) : 50;
          const tPct = tot ? 100 - hPct : 50;
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div style="display:flex;justify-content:center;gap:12px;align-items:center;">
                <div class="ml-tile blue">Last Toss: ${st.last}</div>
                <div class="ml-tile green">Heads: ${st.heads}</div>
                <div class="ml-tile orange">Tails: ${st.tails}</div>
              </div>
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Live Distribution (${tot} trials)</strong>
                <div style="height:26px;border-radius:8px;overflow:hidden;display:flex;border:1px solid var(--ml-border);margin-top:6px;">
                  <div style="width:${hPct}%;background:var(--ml-green);transition:width 0.2s;"></div>
                  <div style="width:${tPct}%;background:var(--ml-orange);transition:width 0.2s;"></div>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-top:5px;font-weight:700;">
                  <span>Heads: ${hPct}% (Theory 50%)</span>
                  <span>Tails: ${tPct}% (Theory 50%)</span>
                </div>
              </div>
            </div>
          `;
        },
        renderControls() {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Run Random Coin Trials</div>
              <div class="ml-btn-row">
                <button class="ml-btn primary" onclick="MathLabCore.act('toss',1)">Toss 1</button>
                <button class="ml-btn" onclick="MathLabCore.act('toss',10)">+10</button>
                <button class="ml-btn" onclick="MathLabCore.act('toss',50)">+50</button>
                <button class="ml-btn" onclick="MathLabCore.act('toss',100)">+100</button>
                <button class="ml-btn" onclick="MathLabCore.act('toss',500)">+500</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'toss') {
            const k = Number(val);
            for (let i = 0; i < k; i++) {
              if (Math.random() < 0.5) { st.heads++; st.last = 'Heads'; }
              else { st.tails++; st.last = 'Tails'; }
            }
          }
        },
        challenge: {
          prompt: 'Run at least 200 coin tosses and verify how close |P_exp(Heads) − 0.5| gets!',
          type: 'state',
          hint: 'Use +100 or +500 buttons to build a large sample!',
          verify(st) {
            const tot = st.heads + st.tails;
            const diff = Math.abs(expProb(st.heads, tot) - 0.5);
            return tot >= 200
              ? { ok: true, msg: `Recorded ${tot} tosses! Experimental P(H) = ${expProb(st.heads, tot).toFixed(3)} (within ${diff.toFixed(3)} of 0.5).` }
              : { ok: false, msg: `Currently ${tot} tosses. Run at least 200 trials!` };
          }
        }
      },

      {
        id: '9.7.2', num: '7.2', shortTitle: 'Dice Simulator',
        title: '7.2 Fair Die Simulator: Sample Space {1, 2, 3, 4, 5, 6} & Events',
        explore: 'Roll a fair 6-sided die repeatedly and examine compound events like Even {2, 4, 6}, Prime {2, 3, 5}, or Greater than 4 {5, 6}!',
        realWorld: 'Board games and Monte Carlo simulations estimate compound event odds by counting favorable rolls out of N trials.',
        keyTerms: 'Sample Space S = {1..6}, Event Frequency, Theoretical vs Experimental.',
        instruction: 'Roll 10, 100, or 600 dice and switch target events to compare live proportions.',
        initState() { return { counts: [0, 0, 0, 0, 0, 0], event: 'even', last: '—' }; },
        getEventSet(ev) {
          if (ev === 'prime') return [2, 3, 5];
          if (ev === 'gt4') return [5, 6];
          return [2, 4, 6];
        },
        getReadout(st) {
          const tot = st.counts.reduce((a, b) => a + b, 0);
          const set = this.getEventSet(st.event);
          const hits = set.reduce((s, f) => s + st.counts[f - 1], 0);
          return [
            { cls: 'blue', text: `Rolls N = ${tot}` },
            { cls: 'green', text: `P_exp = ${expProb(hits, tot).toFixed(3)}` },
            { cls: 'purple', text: `Theory = ${set.length}/6 (${(set.length / 6).toFixed(3)})` }
          ];
        },
        getObservation(st) {
          const tot = st.counts.reduce((a, b) => a + b, 0);
          const set = this.getEventSet(st.event);
          return `Event {${set.join(', ')}} has theoretical probability ${set.length}/6 = ${(set.length / 6).toFixed(3)}. Across ${tot} rolls, last die landed on ${st.last}.`;
        },
        renderStage(st) {
          const tot = st.counts.reduce((a, b) => a + b, 0) || 1;
          const set = this.getEventSet(st.event);
          const maxC = Math.max(1, ...st.counts);
          return `
            <div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;align-items:end;height:210px;padding:10px;background:var(--ml-surface);border-radius:10px;border:1px solid var(--ml-border);">
              ${st.counts.map((c, idx) => {
                const face = idx + 1;
                const inEv = set.includes(face);
                const h = Math.round((c / maxC) * 135);
                return `
                  <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
                    <span style="font-size:0.74rem;font-weight:800;">${c}</span>
                    <div style="width:70%;height:${Math.max(4, h)}px;border-radius:6px 6px 0 0;background:${inEv ? 'var(--ml-green)' : 'var(--ml-blue)'};opacity:${inEv ? 0.9 : 0.45};"></div>
                    <span style="font-size:0.78rem;font-weight:800;color:${inEv ? 'var(--ml-green)' : 'var(--ml-sub)'};">🎲 ${face}</span>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Roll Fair Die</div>
              <div class="ml-btn-row">
                <button class="ml-btn primary" onclick="MathLabCore.act('roll',1)">Roll 1</button>
                <button class="ml-btn" onclick="MathLabCore.act('roll',60)">+60</button>
                <button class="ml-btn" onclick="MathLabCore.act('roll',300)">+300</button>
                <button class="ml-btn" onclick="MathLabCore.act('roll',600)">+600</button>
              </div>
              <div class="ml-ctrl-label" style="margin-top:6px;">Target Event</div>
              <button class="ml-btn ${st.event === 'even' ? 'active' : ''}" onclick="MathLabCore.act('ev','even')">Even {2, 4, 6} — 3/6</button>
              <button class="ml-btn ${st.event === 'prime' ? 'active' : ''}" onclick="MathLabCore.act('ev','prime')">Prime {2, 3, 5} — 3/6</button>
              <button class="ml-btn ${st.event === 'gt4' ? 'active' : ''}" onclick="MathLabCore.act('ev','gt4')">Greater than 4 {5, 6} — 2/6</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'ev') st.event = val;
          else if (name === 'roll') {
            const k = Number(val);
            for (let i = 0; i < k; i++) {
              const f = Math.floor(Math.random() * 6);
              st.counts[f] += 1;
              st.last = f + 1;
            }
          }
        },
        challenge: {
          prompt: 'What is the exact theoretical probability (as a simplified decimal to 2 places, or 0.5 / 0.33) of rolling a number STRICTLY GREATER than 4 on a fair 6-sided die?',
          type: 'numeric',
          placeholder: 'e.g. 0.33...',
          hint: 'Outcomes > 4 are {5, 6}, which is 2 out of 6 = 1/3 ≈ 0.333.',
          verify(st, ans) {
            return Math.abs(Number(ans) - 1 / 3) <= 0.02
              ? { ok: true, msg: 'Exact! 2/6 = 1/3 ≈ 0.333.' }
              : { ok: false, msg: 'Count favorable faces {5, 6} divided by 6 total faces.' };
          }
        }
      },

      {
        id: '9.7.3', num: '7.3', shortTitle: 'Spinner & Cards',
        title: '7.3 Multi-Sector Spinner & Standard 52-Card Deck Draws',
        explore: 'Compare unequal vs equal sector spinners and standard 52-card random draws (Aces = 4/52, Hearts = 13/52, Face Cards = 12/52)!',
        realWorld: 'Board spinners, lottery wheels, and card probability calculations model non-uniform vs uniform outcomes.',
        keyTerms: 'Spinner Sector Fraction, 52-Card Deck (4 Suits × 13 Ranks), Complementary Event (1 − P).',
        instruction: 'Spin the weighted sector wheel or draw random cards with replacement across 50–500 trials.',
        initState() { return { mode: 'spinner', rCount: 0, bCount: 0, gCount: 0, cardHits: 0, cardTot: 0, lastCard: '—' }; },
        getReadout(st) {
          if (st.mode === 'spinner') {
            const tot = st.rCount + st.bCount + st.gCount;
            return [
              { cls: 'blue', text: `Spins N = ${tot}` },
              { cls: 'orange', text: `Blue (50%): ${expProb(st.bCount, tot).toFixed(2)}` },
              { cls: 'green', text: `Green (25%): ${expProb(st.gCount, tot).toFixed(2)}` }
            ];
          }
          return [
            { cls: 'blue', text: `Card Draws = ${st.cardTot}` },
            { cls: 'green', text: `Face Card (12/52 ≈ 0.231): Exp ${expProb(st.cardHits, st.cardTot).toFixed(3)}` }
          ];
        },
        getObservation(st) {
          return st.mode === 'spinner'
            ? 'Spinner sectors span Blue 180° (1/2), Red 90° (1/4), Green 90° (1/4) — probabilities follow central angle fraction θ/360°!'
            : `Last draw: ${st.lastCard}. A 52-card deck contains 12 face cards (J, Q, K × 4 suits), so P(Face) = 12/52 = 3/13 ≈ 0.231.`;
        },
        renderSVG(st) {
          if (st.mode === 'spinner') {
            const tot = st.rCount + st.bCount + st.gCount;
            return `
              <circle cx="240" cy="210" r="120" fill="var(--ml-blue)" fill-opacity="0.28" stroke="var(--ml-blue)" stroke-width="2.5" />
              <path d="M 240 210 L 240 90 A 120 120 0 0 1 360 210 Z" fill="var(--ml-rose)" fill-opacity="0.5" stroke="var(--ml-rose)" stroke-width="2" />
              <path d="M 240 210 L 360 210 A 120 120 0 0 1 240 330 Z" fill="var(--ml-green)" fill-opacity="0.5" stroke="var(--ml-green)" stroke-width="2" />
              <text x="180" y="215" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-ink)">Blue ½ (${st.bCount})</text>
              <text x="292" y="160" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">Red ¼ (${st.rCount})</text>
              <text x="292" y="265" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ml-ink)">Green ¼ (${st.gCount})</text>
              <text x="510" y="210" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ml-cyan)">Total Spins: ${tot}</text>
            `;
          }
          return `
            <rect x="240" y="110" width="200" height="190" rx="16" fill="var(--ml-surface)" stroke="var(--ml-cyan)" stroke-width="2.5" />
            <text x="340" y="195" text-anchor="middle" font-size="26" font-weight="800" fill="var(--ml-ink)">${st.lastCard}</text>
            <text x="340" y="235" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ml-sub)">Face Card Hits: ${st.cardHits} / ${st.cardTot}</text>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-btn-row">
                <button class="ml-btn ${st.mode === 'spinner' ? 'active' : ''}" onclick="MathLabCore.act('mode','spinner')">Spinner</button>
                <button class="ml-btn ${st.mode === 'cards' ? 'active' : ''}" onclick="MathLabCore.act('mode','cards')">52-Card Deck</button>
              </div>
              <div class="ml-btn-row">
                <button class="ml-btn primary" onclick="MathLabCore.act('run',1)">Run 1</button>
                <button class="ml-btn" onclick="MathLabCore.act('run',50)">+50</button>
                <button class="ml-btn" onclick="MathLabCore.act('run',200)">+200</button>
              </div>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          else if (name === 'run') {
            const k = Number(val);
            const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
            const suits = ['♠', '♥', '♦', '♣'];
            for (let i = 0; i < k; i++) {
              if (st.mode === 'spinner') {
                const u = Math.random();
                if (u < 0.5) st.bCount++;
                else if (u < 0.75) st.rCount++;
                else st.gCount++;
              } else {
                const r = ranks[Math.floor(Math.random() * 13)];
                const s = suits[Math.floor(Math.random() * 4)];
                st.lastCard = r + s;
                st.cardTot++;
                if (r === 'J' || r === 'Q' || r === 'K') st.cardHits++;
              }
            }
          }
        },
        challenge: {
          prompt: 'If one card is drawn at random from a 52-card deck, what is P(Ace) expressed as a simplified decimal (to 3 decimal places, e.g., 4/52)?',
          type: 'numeric',
          placeholder: 'Enter 4/52...',
          hint: 'There are 4 Aces in 52 cards: 4/52 = 1/13 ≈ 0.077.',
          verify(st, ans) {
            return Math.abs(Number(ans) - 1 / 13) <= 0.005
              ? { ok: true, msg: 'Exact! 4/52 = 1/13 ≈ 0.077.' }
              : { ok: false, msg: 'Compute 4 ÷ 52 to 3 decimals!' };
          }
        }
      },

      {
        id: '9.7.4', num: '7.4', shortTitle: 'Tree Diagrams',
        title: '7.4 Tree Diagrams & Counting Sample Spaces',
        explore: 'When two independent experiments happen in sequence (such as tossing 2 coins, or 1 coin + 1 spinner/die), a Tree Diagram enumerates every equally likely outcome!',
        realWorld: 'Genetics Punnett trees and multi-stage decision reliability trace combined branch outcomes.',
        keyTerms: 'Tree Diagram, Compound Event, Counting Principle (n₁ × n₂).',
        instruction: 'Select an event filter on the 2-Coin or Coin+3-Spinner tree to count matching branches.',
        initState() { return { exp: 'twoCoins', filter: 'atLeastOneH' }; },
        getReadout(st) {
          const total = st.exp === 'twoCoins' ? 4 : 6;
          const fav = st.exp === 'twoCoins' ? (st.filter === 'allH' ? 1 : 3) : 2;
          return [
            { cls: 'blue', text: `Total Outcomes = ${total}` },
            { cls: 'green', text: `Favorable = ${fav} → P = ${fav}/${total}` }
          ];
        },
        getSteps(st, H) {
          const total = st.exp === 'twoCoins' ? 4 : 6;
          const fav = st.exp === 'twoCoins' ? (st.filter === 'allH' ? 1 : 3) : 2;
          const s = H.simplifyFrac(fav, total);
          return [
            { title: '1. Multiply Outcomes Across Stages (Counting Principle)', formula: st.exp === 'twoCoins' ? '2 × 2 = 4 branches: {HH, HT, TH, TT}' : '2 × 3 = 6 branches: {HA, HB, HC, TA, TB, TC}', sub: 'Each stage multiplies the total number of equally likely tree branches.', result: `n(S) = ${total}` },
            { title: '2. Compute Favorable Event Probability Ratio', formula: `P(E) = n(E) / n(S) = ${fav} / ${total} = ${s.n}/${s.d}`, sub: 'Count highlighted branches and divide by total sample space size.', result: `${s.n}/${s.d}` }
          ];
        },
        getObservation(st) {
          return st.exp === 'twoCoins'
            ? 'Two coins give 2 × 2 = 4 equally likely outcomes: {HH, HT, TH, TT}. Notice {HT} and {TH} are two distinct outcomes!'
            : '1 Coin (2) followed by 3-way Spinner (A, B, C) gives 2 × 3 = 6 branches!';
        },
        renderStage(st) {
          const branches = st.exp === 'twoCoins'
            ? [
                { out: 'H, H', match: true },
                { out: 'H, T', match: st.filter !== 'allH' },
                { out: 'T, H', match: st.filter !== 'allH' },
                { out: 'T, T', match: false }
              ]
            : ['H, A', 'H, B', 'H, C', 'T, A', 'T, B', 'T, C'].map(x => ({ out: x, match: x.endsWith('A') }));
          return `
            <div class="ml-tile-row" style="justify-content:center;gap:10px;">
              ${branches.map(b => `
                <div class="ml-box ${b.match ? 'ml-box-green' : ''}" style="min-width:92px;text-align:center;opacity:${b.match ? 1 : 0.52};">
                  <strong>(${b.out})</strong>
                  <div style="font-size:0.72rem;">${b.match ? '✓ In Event' : 'Outside'}</div>
                </div>
              `).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Tree Experiment</div>
              <button class="ml-btn ${st.exp === 'twoCoins' ? 'active' : ''}" onclick="MathLabCore.act('exp','twoCoins')">2 Fair Coins (4 branches)</button>
              <button class="ml-btn ${st.exp === 'coinSpin' ? 'active' : ''}" onclick="MathLabCore.act('exp','coinSpin')">Coin + 3-Way (6 branches)</button>
              ${st.exp === 'twoCoins' ? `
                <div class="ml-ctrl-label" style="margin-top:6px;">Highlight Event</div>
                <button class="ml-btn ${st.filter === 'atLeastOneH' ? 'active' : ''}" onclick="MathLabCore.act('f','atLeastOneH')">At least 1 Head (3/4)</button>
                <button class="ml-btn ${st.filter === 'allH' ? 'active' : ''}" onclick="MathLabCore.act('f','allH')">Exactly 2 Heads (1/4)</button>
              ` : ''}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'exp') st.exp = val;
          if (name === 'f') st.filter = val;
        },
        challenge: {
          prompt: 'When tossing 3 fair coins together, how many total equally likely outcomes are in the sample space?',
          type: 'numeric',
          placeholder: 'Enter number of outcomes...',
          hint: 'Each coin has 2 outcomes: 2 × 2 × 2.',
          verify(st, ans) {
            return Number(ans) === 8
              ? { ok: true, msg: 'Exact! 2 × 2 × 2 = 8 total outcomes!' }
              : { ok: false, msg: 'Multiply 2 outcomes per coin across 3 coins!' };
          }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('9-7', Ch9_7);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch9_7;
})(typeof window !== 'undefined' ? window : globalThis);
