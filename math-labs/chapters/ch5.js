/**
 * Chapter 5 — Prime Time (NCERT Class 6 Ganita Prakash)
 * 7 Interactive Simulation Modules
 */
(function (global) {
  'use strict';

  const Chapter5 = {
    num: 5,
    title: 'Prime Time',
    subtitle: 'Explore factors, multiples, prime & composite numbers, Sieve of Eratosthenes, co-primes, factor trees & divisibility tests',
    icon: '🧩',
    modules: [
      // 5.1 Factors and Multiples
      {
        id: '5.1',
        num: '5.1',
        shortTitle: 'Factors & Multiples',
        title: '5.1 Factors and Multiples',
        explore: 'Inspect rectangular factor-pair arrays, list factors in ascending order, generate multiples, and compare common factors/multiples of two numbers.',
        keyTerms: 'Factor (divides evenly, remainder 0), Factor Pair, Multiple (skip-counting products).',
        instruction: 'Enter Number A (and optional Number B for common factors/multiples) or pick a factor pair to visualise its rectangle.',
        initState() {
          return { a: 12, b: 18, multLimit: 8, compareMode: false };
        },
        getReadout(st, H) {
          const fa = H.getFactors(st.a);
          return [
            { cls: 'blue', text: `Factors of ${st.a}: ${fa.join(', ')}` },
            { cls: 'purple', text: `Factor Count: ${fa.length}` }
          ];
        },
        getSteps(st, H) {
          const fa = H.getFactors(st.a);
          const pairs = fa.filter(f => f * f <= st.a).map(f => `${f} × ${st.a / f}`);
          return [
            { title: '1. Find Factor Pairs Dividing Without Remainder', formula: pairs.join('  |  '), sub: `Check divisors d from 1 up to √${st.a}: every exact division produces two factors (d, ${st.a}÷d).`, result: `${pairs.length} pairs` },
            { title: '2. List All Factors in Ascending Order', formula: `Factors(${st.a}) = { ${fa.join(', ')} }`, sub: `1 divides every number, and ${st.a} is always its own largest factor.`, result: `${fa.length} factors` }
          ];
        },
        getObservation(st, H) {
          const fa = H.getFactors(st.a);
          if (st.compareMode) {
            const fb = H.getFactors(st.b);
            const commonF = fa.filter(x => fb.includes(x));
            const lcm = H.lcm(st.a, st.b);
            return `Common factors of ${st.a} & ${st.b}: [${commonF.join(', ')}] (Greatest = ${commonF[commonF.length - 1]}). First common multiple (LCM) = ${lcm}.`;
          }
          if (st.a === 1) return `1 has only ONE factor (itself: 1), while multiples of 1 are every counting number 1, 2, 3... Notice factors are <= ${st.a} and finite; multiples are >= ${st.a} and endless!`;
          return `Factors of ${st.a} divide ${st.a} exactly with 0 remainder. Multiples are formed by multiplying ${st.a} by 1, 2, 3, ...`;
        },
        renderStage(st, core, H) {
          const fa = H.getFactors(st.a);
          const pairs = H.getFactorPairs(st.a);
          const mults = Array.from({ length: st.multLimit }, (_, i) => st.a * (i + 1));
          let compareHtml = '';
          if (st.compareMode) {
            const fb = H.getFactors(st.b);
            const commonF = fa.filter(x => fb.includes(x));
            const mb = Array.from({ length: st.multLimit }, (_, i) => st.b * (i + 1));
            const commonM = mults.filter(x => mb.includes(x));
            compareHtml = `
              <div class="ml-box ml-box-purple">
                <strong class="ml-box-lbl">Comparing ${st.a} &amp; ${st.b}</strong>
                <div>Factors of ${st.b}: ${fb.join(', ')}</div>
                <div><strong>Common Factors:</strong> ${commonF.join(', ')} (HCF = ${H.gcd(st.a, st.b)})</div>
                <div><strong>First Common Multiples:</strong> ${commonM.length ? commonM.join(', ') : `LCM = ${H.lcm(st.a, st.b)}`}</div>
              </div>
            `;
          }
          return `
            <div class="ml-box ml-box-blue">
              <strong class="ml-box-lbl">Factor Pairs of ${st.a} (${pairs.length} pairs)</strong>
              <div class="ml-tile-row" style="margin-top:6px;">
                ${pairs.map(([x, y]) => `<span class="ml-pill blue">${x} × ${y} = ${st.a}</span>`).join('')}
              </div>
            </div>
            <div class="ml-box ml-box-orange">
              <strong class="ml-box-lbl">First ${st.multLimit} Multiples of ${st.a}</strong>
              <div class="ml-tile-row" style="margin-top:6px;">
                ${mults.map(m => `<span class="ml-pill orange">${m}</span>`).join('')}
              </div>
            </div>
            ${compareHtml}
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Number A (1–144)</span><span class="ml-ctrl-val">${st.a}</span></div>
              <input type="number" class="ml-input" min="1" max="144" value="${st.a}" onchange="MathLabCore.act('a', this.value)">
              <div class="ml-ctrl-label" style="margin-top:4px;"><span>Multiples Count</span><span class="ml-ctrl-val">${st.multLimit}</span></div>
              <input type="range" class="ml-slider" min="4" max="12" value="${st.multLimit}" oninput="MathLabCore.act('lim', this.value)">
              <label class="ml-toggle-line">
                <span>Compare with Number B</span>
                <input type="checkbox" ${st.compareMode ? 'checked' : ''} onchange="MathLabCore.act('cmp', this.checked)">
              </label>
              ${st.compareMode ? `
                <div class="ml-ctrl-label"><span>Number B (1–144)</span><span class="ml-ctrl-val">${st.b}</span></div>
                <input type="number" class="ml-input" min="1" max="144" value="${st.b}" onchange="MathLabCore.act('b', this.value)">
              ` : ''}
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'a') {
            const r = H.parseIntSafe(val, 1, 144, st.a);
            st.a = r.val;
            if (!r.ok) return r.msg;
          }
          if (name === 'b') {
            const r = H.parseIntSafe(val, 1, 144, st.b);
            st.b = r.val;
            if (!r.ok) return r.msg;
          }
          if (name === 'lim') st.multLimit = Number(val);
          if (name === 'cmp') st.compareMode = !!val;
        }
      },

      // 5.2 Prime and Composite Numbers
      {
        id: '5.2',
        num: '5.2',
        shortTitle: 'Prime & Composite',
        title: '5.2 Prime and Composite Numbers',
        explore: 'Classify any positive integer by counting its exact positive factors: Prime (exactly 2), Composite (more than 2), or 1 (Neither!).',
        keyTerms: 'Prime (2 factors: 1 & itself), Composite (3+ factors), Unit 1 (Neither).',
        instruction: 'Enter any positive integer from 1 to 150 or click quick examples (1, 2, 9, 17, 24) to see all rectangular factor arrangements.',
        initState() {
          return { n: 17 };
        },
        classify(n, H) {
          if (n === 1) return { label: 'NEITHER Prime nor Composite', cls: 'orange' };
          return H.isPrime(n) ? { label: 'PRIME Number (Exact 2 Factors)', cls: 'green' } : { label: 'COMPOSITE Number (3+ Factors)', cls: 'purple' };
        },
        getReadout(st, H) {
          const factors = H.getFactors(st.n);
          const c = this.classify(st.n, H);
          return [
            { cls: 'blue', text: `Number: ${st.n} (${factors.length} factor${factors.length === 1 ? '' : 's'})` },
            { cls: c.cls, text: c.label }
          ];
        },
        getSteps(st, H) {
          const f = H.getFactors(st.n);
          const cls = st.n === 1 ? 'Neither Prime nor Composite (only 1 factor)' : f.length === 2 ? 'Prime Number (exact 2 factors: 1 & itself)' : 'Composite Number (more than 2 factors)';
          return [
            { title: '1. List All Exact Divisors', formula: `Factors(${st.n}) = { ${f.join(', ')} }`, sub: `Only numbers with zero remainder belong in the factor list.`, result: `Count = ${f.length}` },
            { title: '2. Apply Definition of Prime vs Composite', formula: cls, sub: `A prime number has EXACTLY two distinct factors (1 and itself). Note why 1 is excluded!`, result: H.isPrime(st.n) ? 'PRIME ✓' : (st.n === 1 ? 'Unit (1)' : 'COMPOSITE') }
          ];
        },
        getObservation(st, H) {
          const f = H.getFactors(st.n);
          if (st.n === 1) return 'Important rule: 1 has ONLY 1 factor ([1]), so 1 is NEITHER prime nor composite! A prime must have exact 2 distinct factors.';
          if (H.isPrime(st.n)) return `${st.n} has only 1 factor pair (1 × ${st.n}), making just 2 factors [1, ${st.n}]. No other rectangle can hold ${st.n} dots cleanly!`;
          return `${st.n} has ${f.length} factors [${f.join(', ')}], so it can be arranged into more than one rectangle and is Composite.`;
        },
        renderStage(st, core, H) {
          const pairs = H.getFactorPairs(st.n);
          const factors = H.getFactors(st.n);
          return `
            <div class="ml-box ${st.n === 1 ? 'ml-box-orange' : H.isPrime(st.n) ? 'ml-box-green' : 'ml-box-purple'}">
              <strong class="ml-box-lbl">Positive Factors of ${st.n}:</strong>
              <div class="ml-tile-row" style="margin-top:6px;">
                ${factors.map(x => `<span class="ml-tile blue">${x}</span>`).join('')}
              </div>
            </div>
            <div style="font-size:0.82rem;font-weight:700;color:var(--ml-sub);">Possible Rectangular Arrays:</div>
            <div class="ml-tile-row">
              ${pairs.map(([r, c]) => `<span class="ml-pill">${r} × ${c}</span>`).join('')}
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Enter Integer (1–150)</span><span class="ml-ctrl-val">${st.n}</span></div>
              <input type="number" class="ml-input" min="1" max="150" value="${st.n}" onchange="MathLabCore.act('n', this.value)">
              <div class="ml-btn-row">
                ${[1, 2, 9, 17, 24].map(x => `<button class="ml-btn ${st.n === x ? 'primary' : ''}" onclick="MathLabCore.act('n',${x})">${x}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'n') {
            const r = H.parseIntSafe(val, 1, 150, st.n);
            st.n = r.val;
            if (!r.ok) return r.msg;
          }
        }
      },

      // 5.3 Sieve of Eratosthenes (1 to 100)
      {
        id: '5.3',
        num: '5.3',
        shortTitle: 'Sieve of Eratosthenes',
        title: '5.3 Sieve of Eratosthenes (1 to 100)',
        explore: 'Discover all prime numbers from 1 to 100 by crossing out multiples of 2, 3, 5, and 7 step-by-step.',
        keyTerms: 'Sieve, Cross Out Multiples, Prime List (25 primes up to 100).',
        instruction: 'Click "Next Sieve Step" (or "Auto Play") to mark multiples of each prime, and watch 1 stay neutral.',
        initState() {
          return { stepIdx: 0, running: false }; // 0: initial, 1: cross 1, 2..5: p=2,3,5,7, 6: done!
        },
        sievingPrimes: [2, 3, 5, 7],
        getStatuses(stepIdx, H) {
          // status: 'neither' (1), 'prime', 'crossed', 'unmarked'
          const crossedBy = {};
          const markedPrimes = [];
          const activeCount = Math.max(0, stepIdx - 1);
          for (let k = 0; k < Math.min(4, activeCount); k++) {
            const p = this.sievingPrimes[k];
            markedPrimes.push(p);
            for (let m = p * 2; m <= 100; m += p) {
              if (!crossedBy[m]) crossedBy[m] = p;
            }
          }
          const done = stepIdx >= 6;
          if (done) {
            H.primesUpTo(100).forEach(p => { if (!markedPrimes.includes(p)) markedPrimes.push(p); });
          }
          return { crossedBy, markedPrimes, done };
        },
        getReadout(st, H) {
          const { crossedBy, done } = this.getStatuses(st.stepIdx, H);
          const pCount = done ? 25 : Math.min(4, Math.max(0, st.stepIdx - 1));
          return [
            { cls: 'blue', text: `Grid: 1 to 100` },
            { cls: 'orange', text: `Crossed Composite: ${Object.keys(crossedBy).length}` },
            { cls: done ? 'green' : 'purple', text: done ? 'All 25 Primes Found!' : `Step ${st.stepIdx}/6 (${pCount} sieve primes)` }
          ];
        },
        getObservation(st) {
          if (st.stepIdx === 0) return 'Step 0: Number grid 1 to 100 ready. First, remember 1 is neither prime nor composite.';
          if (st.stepIdx === 1) return 'Step 1: Set aside 1 (Neither prime nor composite). Next prime is 2!';
          if (st.stepIdx >= 2 && st.stepIdx <= 5) {
            const p = this.sievingPrimes[st.stepIdx - 2];
            return `Keeping prime ${p}, we cross out all multiples of ${p} (${p * 2}, ${p * 3}, ${p * 4}...) as composite!`;
          }
          return 'Done! Why stop after prime 7? Because 11 × 11 = 121 > 100 — every remaining uncrossed number <= 100 (all 25 of them) is guaranteed Prime!';
        },
        renderStage(st, core, H) {
          const { crossedBy, markedPrimes, done } = this.getStatuses(st.stepIdx, H);
          let cells = '<div style="display:grid;grid-template-columns:repeat(10,minmax(26px,1fr));gap:4px;">';
          for (let n = 1; n <= 100; n++) {
            const is1 = n === 1;
            const cr = crossedBy[n];
            const isPrime = !is1 && (markedPrimes.includes(n) || (done && !cr));
            const bg = is1 ? 'var(--ml-orange-soft)' : (isPrime ? 'var(--ml-green-soft)' : (cr ? 'var(--ml-rose-soft)' : 'var(--ml-surface)'));
            const col = is1 ? 'var(--ml-orange)' : (isPrime ? 'var(--ml-green)' : (cr ? 'var(--ml-muted)' : 'var(--ml-ink)'));
            const deco = cr ? 'text-decoration:line-through;' : '';
            const tag = is1 ? '×1' : (isPrime ? '★' : '');
            cells += `<div style="padding:5px 2px;border-radius:6px;border:1px solid ${isPrime ? 'var(--ml-green)' : 'var(--ml-border-soft)'};background:${bg};color:${col};text-align:center;font-family:var(--font-mono,monospace);font-size:0.75rem;font-weight:800;${deco}" title="${is1 ? '1 is neither' : cr ? `Multiple of ${cr}` : isPrime ? 'Prime' : 'Unmarked'}">${n}${tag ? `<span style="font-size:0.55rem;">${tag}</span>` : ''}</div>`;
          }
          cells += '</div>';
          return `
            <div style="font-size:0.76rem;color:var(--ml-sub);">
              <strong style="color:var(--ml-orange);">×1 Orange = Neither (1)</strong> •
              <strong style="color:var(--ml-green);">★ Green = Prime</strong> •
              <strong style="color:var(--ml-rose);">Strikethrough = Composite Multiple</strong>
            </div>
            ${cells}
            ${done ? `<div class="ml-box ml-box-green"><strong class="ml-box-lbl">Verified 25 Primes (1–100):</strong> ${H.primesUpTo(100).join(', ')}</div>` : ''}
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Sieve Controls</span><span class="ml-ctrl-val">Step ${st.stepIdx}/6</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn primary" ${st.stepIdx >= 6 ? 'disabled' : ''} onclick="MathLabCore.act('next')">Next Sieve Step →</button>
                <button class="ml-btn purple" onclick="MathLabCore.act('auto')">${st.running ? '⏸ Pause' : '▶ Auto Play'}</button>
              </div>
              <button class="ml-btn" onclick="MathLabCore.act('jumpDone')">Complete All Steps</button>
            </div>
          `;
        },
        action(st, name, val, core) {
          if (name === 'next' && st.stepIdx < 6) st.stepIdx++;
          if (name === 'jumpDone') { core.cancelTimers(); st.running = false; st.stepIdx = 6; }
          if (name === 'auto') {
            if (st.running) { core.cancelTimers(); st.running = false; return; }
            st.running = true;
            core.runInterval(700, () => {
              if (st.stepIdx >= 6) { st.running = false; return false; }
              st.stepIdx++;
              return st.stepIdx < 6;
            });
          }
        }
      },

      // 5.4 Co-Prime Numbers
      {
        id: '5.4',
        num: '5.4',
        shortTitle: 'Co-Prime Numbers',
        title: '5.4 Co-Prime Numbers (HCF = 1)',
        explore: 'Compare the factors of two numbers side by side and discover that Co-Prime pairs share ONLY 1 as a common factor (even when neither number is prime!).',
        keyTerms: 'Common Factor, HCF (Highest Common Factor), Co-Prime Pair (HCF = 1).',
        instruction: 'Enter any two numbers 1–100 or test the composite co-prime preset (8 & 9, or 4 & 15).',
        initState() {
          return { a: 8, b: 9 };
        },
        getReadout(st, H) {
          const hcf = H.gcd(st.a, st.b);
          const co = hcf === 1;
          return [
            { cls: 'blue', text: `Pair: (${st.a}, ${st.b})` },
            { cls: 'purple', text: `HCF: ${hcf}` },
            { cls: co ? 'green' : 'rose', text: co ? 'CO-PRIME (HCF = 1) ✓' : `NOT Co-Prime (Common Factor ${hcf})` }
          ];
        },
        getSteps(st, H) {
          const fa = H.getFactors(st.a), fb = H.getFactors(st.b);
          const common = fa.filter(x => fb.includes(x));
          const hcf = H.gcd(st.a, st.b);
          return [
            { title: '1. Find Factors of Both Numbers', formula: `F(${st.a}) = {${fa.join(', ')}}  |  F(${st.b}) = {${fb.join(', ')}}`, sub: 'Compare the two factor lists to locate shared divisors.', result: `${common.length} common` },
            { title: '2. Pick Greatest Common Factor (HCF)', formula: `Common = {${common.join(', ')}} → HCF = ${hcf}`, sub: hcf === 1 ? `${st.a} and ${st.b} share ONLY 1 — therefore they are Co-Prime!` : `${hcf} divides both > 1, so they are NOT Co-Prime.`, result: hcf === 1 ? 'CO-PRIME' : `HCF = ${hcf}` }
          ];
        },
        getObservation(st, H) {
          const hcf = H.gcd(st.a, st.b);
          const bothComp = !H.isPrime(st.a) && st.a > 1 && !H.isPrime(st.b) && st.b > 1;
          if (hcf === 1) {
            return `${st.a} and ${st.b} share ONLY 1 as a common factor, so they ARE Co-Prime!${bothComp ? ` Notice BOTH ${st.a} and ${st.b} are Composite themselves — numbers do NOT need to be prime to be co-prime!` : ''}`;
          }
          return `${st.a} and ${st.b} share common factor(s) besides 1 (HCF = ${hcf}), so they are NOT co-prime.`;
        },
        renderStage(st, core, H) {
          const fa = H.getFactors(st.a);
          const fb = H.getFactors(st.b);
          const common = fa.filter(x => fb.includes(x));
          const renderList = (num, list) => list.map(f => `<span class="ml-tile ${common.includes(f) ? 'green' : 'blue'}">${f}</span>`).join('');
          return `
            <div class="ml-box ml-box-blue">
              <strong class="ml-box-lbl">Factors of ${st.a} (${H.isPrime(st.a) ? 'Prime' : st.a === 1 ? 'Unit 1' : 'Composite'})</strong>
              <div class="ml-tile-row" style="margin-top:6px;">${renderList(st.a, fa)}</div>
            </div>
            <div class="ml-box ml-box-orange">
              <strong class="ml-box-lbl">Factors of ${st.b} (${H.isPrime(st.b) ? 'Prime' : st.b === 1 ? 'Unit 1' : 'Composite'})</strong>
              <div class="ml-tile-row" style="margin-top:6px;">${renderList(st.b, fb)}</div>
            </div>
            <div class="ml-box ${common.length === 1 ? 'ml-box-green' : 'ml-box-purple'}">
              <strong class="ml-box-lbl">Common Factors Highlighted (Green)</strong>
              <div>${common.join(', ')} → HCF = <strong>${common[common.length - 1]}</strong></div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>First Number (1–100)</span></div>
              <input type="number" class="ml-input" min="1" max="100" value="${st.a}" onchange="MathLabCore.act('a', this.value)">
              <div class="ml-ctrl-label"><span>Second Number (1–100)</span></div>
              <input type="number" class="ml-input" min="1" max="100" value="${st.b}" onchange="MathLabCore.act('b', this.value)">
              <div class="ml-btn-row" style="margin-top:4px;">
                <button class="ml-btn" onclick="MathLabCore.act('pre',[8,9])">8 &amp; 9</button>
                <button class="ml-btn" onclick="MathLabCore.act('pre',[4,15])">4 &amp; 15</button>
                <button class="ml-btn" onclick="MathLabCore.act('pre',[12,18])">12 &amp; 18</button>
              </div>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'a') { const r = H.parseIntSafe(val, 1, 100, st.a); st.a = r.val; if (!r.ok) return r.msg; }
          if (name === 'b') { const r = H.parseIntSafe(val, 1, 100, st.b); st.b = r.val; if (!r.ok) return r.msg; }
          if (name === 'pre') { st.a = val[0]; st.b = val[1]; }
        }
      },

      // 5.5 Prime Factorisation (Interactive Factor Tree)
      {
        id: '5.5',
        num: '5.5',
        shortTitle: 'Factor Tree',
        title: '5.5 Prime Factorisation (Factor Tree)',
        explore: 'Break down any composite number > 1 step-by-step into prime leaves using different factor-pair split paths.',
        keyTerms: 'Prime Factorisation, Factor Tree, Prime Leaf, Unique Sorted Product.',
        instruction: 'Select any composite node on the tree, choose any non-trivial factor pair to split it, and see different paths reach the same prime product!',
        initState() {
          return this.buildDefault(36);
        },
        buildDefault(n) {
          return {
            n,
            tree: { id: 1, val: n, left: null, right: null },
            nextId: 2,
            selectedId: 1
          };
        },
        findNode(node, id) {
          if (!node) return null;
          if (node.id === id) return node;
          return this.findNode(node.left, id) || this.findNode(node.right, id);
        },
        collectLeaves(node, out = []) {
          if (!node.left && !node.right) { out.push(node); return out; }
          if (node.left) this.collectLeaves(node.left, out);
          if (node.right) this.collectLeaves(node.right, out);
          return out;
        },
        getReadout(st, H) {
          const leaves = this.collectLeaves(st.tree);
          const allPrime = leaves.every(l => H.isPrime(l.val));
          const prod = leaves.reduce((a, b) => a * b.val, 1);
          const sorted = leaves.map(l => l.val).sort((a, b) => a - b);
          return [
            { cls: 'blue', text: `Root: ${st.n}` },
            { cls: allPrime ? 'green' : 'purple', text: allPrime ? `${st.n} = ${sorted.join(' × ')}` : `Click composite node to split` },
            { cls: 'orange', text: `Leaf Product = ${prod}` }
          ];
        },
        getSteps(st, H) {
          const leaves = this.collectLeaves(st.tree).map(l => l.val).sort((a, b) => a - b);
          const allPrime = leaves.every(v => H.isPrime(v));
          const prod = leaves.reduce((a, b) => a * b, 1);
          return [
            { title: '1. Split Composite Branches Into Factor Pairs', formula: `Current Leaves = ${leaves.join(' × ')}`, sub: 'Every branch splits n into two factors > 1 until no composite leaf remains.', result: `Product = ${prod}` },
            { title: '2. Check All Leaves Are Prime', formula: allPrime ? `Unique Prime Factorisation: ${st.n} = ${leaves.join(' × ')}` : 'Click highlighted composite leaf to split further!', sub: 'No matter how you split first, sorting the final prime leaves yields the exact same result!', result: allPrime ? 'All Prime ✓' : 'In Progress' }
          ];
        },
        getObservation(st, H) {
          const leaves = this.collectLeaves(st.tree);
          const allPrime = leaves.every(l => H.isPrime(l.val));
          const sorted = leaves.map(l => l.val).sort((a, b) => a - b);
          if (allPrime) {
            return `Complete! All leaves are prime and multiply cleanly back to ${st.n} = ${sorted.join(' × ')}. Try resetting and picking a DIFFERENT first split (like 4×9 vs 6×6) to prove you still reach the exact same prime factors!`;
          }
          const comp = leaves.filter(l => !H.isPrime(l.val)).map(l => l.val);
          return `Composite leaf/leaves remaining: ${comp.join(', ')}. Select a composite node and split it using any factor pair.`;
        },
        renderSVG(st, core, H) {
          // Simple clean layout: assign depth & leaf x coordinates
          const leaves = this.collectLeaves(st.tree);
          const leafSpan = Math.min(82, 580 / Math.max(1, leaves.length));
          let idx = 0;
          const posMap = {};
          const assign = (node, depth) => {
            if (!node.left && !node.right) {
              const x = 340 - ((leaves.length - 1) * leafSpan) / 2 + idx * leafSpan;
              idx++;
              posMap[node.id] = { x, y: 55 + depth * 72 };
            } else {
              assign(node.left, depth + 1);
              assign(node.right, depth + 1);
              posMap[node.id] = {
                x: (posMap[node.left.id].x + posMap[node.right.id].x) / 2,
                y: 55 + depth * 72
              };
            }
          };
          assign(st.tree, 0);

          let lines = '', nodes = '';
          const walk = (node) => {
            const p = posMap[node.id];
            if (node.left) {
              const lp = posMap[node.left.id];
              lines += `<line x1="${p.x}" y1="${p.y}" x2="${lp.x}" y2="${lp.y}" stroke="var(--ml-sub)" stroke-width="2.2" />`;
              walk(node.left);
            }
            if (node.right) {
              const rp = posMap[node.right.id];
              lines += `<line x1="${p.x}" y1="${p.y}" x2="${rp.x}" y2="${rp.y}" stroke="var(--ml-sub)" stroke-width="2.2" />`;
              walk(node.right);
            }
            const isLeaf = !node.left && !node.right;
            const isPr = H.isPrime(node.val);
            const isSel = node.id === st.selectedId;
            const col = isPr ? 'var(--ml-green)' : (isLeaf ? 'var(--ml-orange)' : 'var(--ml-blue)');
            nodes += `
              <g data-drag="node_${node.id}" style="cursor:pointer;">
                <circle cx="${p.x}" cy="${p.y}" r="21" fill="var(--ml-card)" stroke="${isSel ? 'var(--ml-cyan)' : col}" stroke-width="${isSel ? 3.2 : 2.4}" />
                <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-size="13.5" font-weight="800" fill="${col}">${node.val}</text>
              </g>
            `;
          };
          walk(st.tree);
          return `${lines}${nodes}`;
        },
        onCanvasClick(st, pos, target) {
          const g = target.closest && target.closest('[data-drag]');
          if (g) {
            const m = /^node_(\d+)$/.exec(g.getAttribute('data-drag'));
            if (m) st.selectedId = Number(m[1]);
          }
        },
        renderControls(st, core, H) {
          const sel = this.findNode(st.tree, st.selectedId);
          const pairs = sel && !sel.left && !H.isPrime(sel.val)
            ? H.getFactorPairs(sel.val).filter(([a]) => a > 1)
            : [];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Number > 1 (2–360)</span></div>
              <input type="number" class="ml-input" min="2" max="360" value="${st.n}" onchange="MathLabCore.act('setN', this.value)">
              <div class="ml-btn-row">
                ${[24, 36, 48, 60].map(x => `<button class="ml-btn" onclick="MathLabCore.act('setN',${x})">${x}</button>`).join('')}
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Split Selected Node: ${sel ? sel.val : '—'}</span></div>
              ${pairs.length ? `
                <div class="ml-btn-row">
                  ${pairs.map(([a, b]) => `<button class="ml-btn primary" onclick="MathLabCore.act('split',[${a},${b}])">${a} × ${b}</button>`).join('')}
                </div>
              ` : `<div style="font-size:0.76rem;color:var(--ml-sub);">${sel && H.isPrime(sel.val) ? `${sel.val} is Prime (leaf complete!).` : 'Click any orange composite leaf in the tree to split it.'}</div>`}
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'setN') {
            const r = H.parseIntSafe(val, 2, 360, st.n);
            if (!r.ok) return r.msg;
            Object.assign(st, this.buildDefault(r.val));
          }
          if (name === 'split') {
            const node = this.findNode(st.tree, st.selectedId);
            if (!node || node.left || H.isPrime(node.val)) return;
            node.left = { id: st.nextId++, val: val[0], left: null, right: null };
            node.right = { id: st.nextId++, val: val[1], left: null, right: null };
            const leaves = this.collectLeaves(st.tree);
            const nxt = leaves.find(l => !H.isPrime(l.val));
            if (nxt) st.selectedId = nxt.id;
          }
        }
      },

      // 5.6 Divisibility Tests (2, 3, 4, 5, 6, 8, 9, 10)
      {
        id: '5.6',
        num: '5.6',
        shortTitle: 'Divisibility Tests',
        title: '5.6 Divisibility Tests (2, 3, 4, 5, 6, 8, 9, 10)',
        explore: 'Test quick digit shortcuts against exact division and remainders for divisors 2, 3, 4, 5, 6, 8, 9, and 10.',
        keyTerms: 'Last Digit, Digit Sum, Last 2/3 Digits, Remainder = 0.',
        instruction: 'Enter any number and click a divisor to see both the textbook digit rule AND exact division remainder proof.',
        initState() {
          return { num: 432, div: 6 };
        },
        testDiv(n, d) {
          const s = String(n);
          const digits = s.split('').map(Number);
          const sum = digits.reduce((a, b) => a + b, 0);
          const last1 = n % 10;
          const last2 = n % 100;
          const last3 = n % 1000;
          const q = Math.floor(n / d);
          const rem = n % d;
          const ok = rem === 0;
          let ruleExplain = '';
          if (d === 2) ruleExplain = `Last digit is ${last1} (${last1 % 2 === 0 ? 'even → divisible by 2' : 'odd → NOT divisible by 2'}).`;
          else if (d === 3) ruleExplain = `Digit sum = ${digits.join('+')} = ${sum} (${sum % 3 === 0 ? 'divisible by 3' : 'NOT divisible by 3'}).`;
          else if (d === 4) ruleExplain = `Last 2 digits = ${String(last2).padStart(2, '0')} (${last2} ÷ 4 remainder ${last2 % 4}).`;
          else if (d === 5) ruleExplain = `Last digit is ${last1} (must be 0 or 5 → ${ok ? 'matches' : 'fails'}).`;
          else if (d === 6) ruleExplain = `Must pass BOTH ÷2 (last digit ${last1}: ${n % 2 === 0 ? 'PASS' : 'FAIL'}) AND ÷3 (digit sum ${sum}: ${n % 3 === 0 ? 'PASS' : 'FAIL'}).`;
          else if (d === 8) ruleExplain = `Last 3 digits = ${String(last3).padStart(3, '0')} (${last3} ÷ 8 remainder ${last3 % 8}).`;
          else if (d === 9) ruleExplain = `Digit sum = ${digits.join('+')} = ${sum} (${sum % 9 === 0 ? 'divisible by 9' : 'NOT divisible by 9'}).`;
          else if (d === 10) ruleExplain = `Last digit is ${last1} (must be 0 → ${ok ? 'matches' : 'fails'}).`;
          return { ok, q, rem, ruleExplain };
        },
        getReadout(st) {
          const res = this.testDiv(st.num, st.div);
          return [
            { cls: 'blue', text: `Testing ${st.num} ÷ ${st.div}` },
            { cls: res.ok ? 'green' : 'rose', text: res.ok ? `DIVISIBLE (Remainder = 0)` : `NOT Divisible (Remainder = ${res.rem})` }
          ];
        },
        getSteps(st) {
          const res = this.testDiv(st.num, st.div);
          const q = Math.floor(st.num / st.div);
          return [
            { title: '1. Apply Divisibility Shortcut Rule', formula: `Rule Check (${st.div}) on ${st.num}`, sub: res.reason || `Check remainder of ${st.num} ÷ ${st.div}.`, result: res.ok ? 'Rule Passes ✓' : 'Rule Fails ✗' },
            { title: '2. Verify Euclidean Division', formula: `${st.num} = ${st.div} × ${q} + ${res.rem}`, sub: `Zero remainder proves ${st.div} is an exact factor of ${st.num}.`, result: `Rem = ${res.rem}` }
          ];
        },
        getObservation(st) {
          const res = this.testDiv(st.num, st.div);
          return `${res.ruleExplain} Verification: ${st.num} = ${res.q} × ${st.div} + ${res.rem}.`;
        },
        renderStage(st) {
          const res = this.testDiv(st.num, st.div);
          const s = String(st.num);
          const hlCount = st.div === 4 ? 2 : st.div === 8 ? 3 : (st.div === 2 || st.div === 5 || st.div === 10) ? 1 : s.length;
          return `
            <div class="ml-tile-row" style="justify-content:center;">
              ${s.split('').map((ch, idx) => {
                const isHl = idx >= s.length - hlCount;
                return `<span class="ml-tile ${isHl ? 'orange' : ''}">${ch}</span>`;
              }).join('')}
            </div>
            <div class="ml-box ${res.ok ? 'ml-box-green' : 'ml-box-rose'}">
              <strong class="ml-box-lbl">Rule Check for ÷ ${st.div}</strong>
              <div>${res.ruleExplain}</div>
              <div style="margin-top:4px;font-family:var(--font-mono,monospace);">Exact Division: ${st.num} ÷ ${st.div} = ${res.q}, Remainder = <strong>${res.rem}</strong></div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Enter Number (1–99999)</span></div>
              <input type="number" class="ml-input" min="1" max="99999" value="${st.num}" onchange="MathLabCore.act('num', this.value)">
              <div class="ml-btn-row">
                ${[432, 125, 1024, 345].map(x => `<button class="ml-btn" onclick="MathLabCore.act('num',${x})">${x}</button>`).join('')}
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Select Divisor Test</span></div>
              <div class="ml-btn-row">
                ${[2, 3, 4, 5, 6, 8, 9, 10].map(d => `<button class="ml-btn ${st.div === d ? 'primary' : ''}" onclick="MathLabCore.act('div',${d})">÷ ${d}</button>`).join('')}
              </div>
            </div>
          `;
        },
        action(st, name, val, core, H) {
          if (name === 'num') { const r = H.parseIntSafe(val, 1, 99999, st.num); st.num = r.val; if (!r.ok) return r.msg; }
          if (name === 'div') st.div = Number(val);
        }
      },

      // 5.7 Fun with Numbers (Idli-Vada Common Multiples & Even Sum of Primes)
      {
        id: '5.7',
        num: '5.7',
        shortTitle: 'Fun with Numbers',
        title: '5.7 Number Relationships Explorer',
        explore: 'Explore NCERT Class 5–style common-multiple patterns (like "Idli-Vada" for multiples of a & b) and Prime Sums of even numbers.',
        keyTerms: 'Shared Multiples, Idli-Vada Cycle, Sum of Two Primes.',
        instruction: 'Choose divisors a & b to watch where their multiples coincide on 1–48, or test Goldbach prime-sum pairs for an even number.',
        initState() {
          return { mode: 'idli', a: 3, b: 5, evenN: 24 };
        },
        getReadout(st, H) {
          if (st.mode === 'idli') {
            return [
              { cls: 'blue', text: `A: ×${st.a} | B: ×${st.b}` },
              { cls: 'purple', text: `First Common Multiple (LCM): ${H.lcm(st.a, st.b)}` }
            ];
          }
          return [
            { cls: 'blue', text: `Even Number: ${st.evenN}` },
            { cls: 'green', text: `Find Prime Pairs p + q = ${st.evenN}` }
          ];
        },
        getObservation(st, H) {
          if (st.mode === 'idli') {
            const lcm = H.lcm(st.a, st.b);
            return `Numbers divisible by BOTH ${st.a} and ${st.b} repeat every ${lcm} steps (${lcm}, ${lcm * 2}, ${lcm * 3}...) — highlighted in Purple!`;
          }
          return `Every even number greater than 2 shown here can be written as a sum of two prime numbers.`;
        },
        renderStage(st, core, H) {
          if (st.mode === 'idli') {
            let cells = '<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:5px;">';
            for (let n = 1; n <= 48; n++) {
              const ma = n % st.a === 0, mb = n % st.b === 0;
              const cls = (ma && mb) ? 'ml-box-purple' : (ma ? 'ml-box-blue' : (mb ? 'ml-box-orange' : ''));
              const tag = (ma && mb) ? 'A+B' : (ma ? 'A' : (mb ? 'B' : ''));
              cells += `<div class="${cls}" style="padding:6px 2px;border-radius:7px;border:1px solid var(--ml-border-soft);background:${!cls ? 'var(--ml-surface)' : ''};text-align:center;font-family:var(--font-mono,monospace);font-size:0.78rem;font-weight:800;">${n}${tag ? `<div style="font-size:0.62rem;">${tag}</div>` : ''}</div>`;
            }
            cells += '</div>';
            return cells;
          }
          const pairs = [];
          for (let p = 2; p <= st.evenN / 2; p++) {
            if (H.isPrime(p) && H.isPrime(st.evenN - p)) pairs.push([p, st.evenN - p]);
          }
          return `
            <div class="ml-box ml-box-green">
              <strong class="ml-box-lbl">Prime Pairs Summing to ${st.evenN} (${pairs.length} ways)</strong>
              <div class="ml-tile-row" style="margin-top:8px;">
                ${pairs.map(([p, q]) => `<span class="ml-pill green">${p} + ${q} = ${st.evenN}</span>`).join('')}
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label"><span>Exploration</span></div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.mode === 'idli' ? 'primary' : ''}" onclick="MathLabCore.act('mode','idli')">Common Multiples</button>
                <button class="ml-btn ${st.mode === 'gold' ? 'primary' : ''}" onclick="MathLabCore.act('mode','gold')">Prime Sums</button>
              </div>
            </div>
            ${st.mode === 'idli' ? `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label"><span>Multiple A (2–9)</span><span class="ml-ctrl-val">${st.a}</span></div>
                <input type="range" class="ml-slider" min="2" max="9" value="${st.a}" oninput="MathLabCore.act('a', this.value)">
                <div class="ml-ctrl-label"><span>Multiple B (2–9)</span><span class="ml-ctrl-val">${st.b}</span></div>
                <input type="range" class="ml-slider" min="2" max="9" value="${st.b}" oninput="MathLabCore.act('b', this.value)">
              </div>
            ` : `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label"><span>Even Integer (4–100)</span><span class="ml-ctrl-val">${st.evenN}</span></div>
                <input type="range" class="ml-slider" min="4" max="100" step="2" value="${st.evenN}" oninput="MathLabCore.act('evenN', this.value)">
              </div>
            `}
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          if (name === 'a') st.a = Number(val);
          if (name === 'b') st.b = Number(val);
          if (name === 'evenN') st.evenN = Number(val);
        }
      }
    ]
  };

  MathLabCore.registerChapter(5, Chapter5);
  if (typeof module !== 'undefined' && module.exports) module.exports = Chapter5;
})(typeof window !== 'undefined' ? window : globalThis);
