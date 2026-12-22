/**
 * Class 7 — Part I, Chapter 2: Arithmetic Expressions (NCERT Ganita Prakash)
 * 5 Interactive Simulation Modules + Strict Expression Parser & Term Decomposer
 */
(function (global) {
  'use strict';

  function tokenize(exprStr) {
    const s = String(exprStr || '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    const tokens = [];
    let i = 0;
    while (i < s.length) {
      if (/\s/.test(s[i])) { i++; continue; }
      if (/\d/.test(s[i])) {
        let numStr = '';
        while (i < s.length && /\d/.test(s[i])) { numStr += s[i++]; }
        tokens.push({ type: 'num', val: parseInt(numStr, 10), raw: numStr });
        continue;
      }
      if ('+-*/()'.includes(s[i])) {
        tokens.push({ type: s[i] === '(' || s[i] === ')' ? 'paren' : 'op', val: s[i] });
        i++;
        continue;
      }
      return { ok: false, error: `Invalid character "${s[i]}". Only whole numbers, +, −, ×, ÷, and ( ) are allowed.` };
    }
    if (!tokens.length) return { ok: false, error: 'Expression is empty.' };
    return { ok: true, tokens };
  }

  function evaluateExpression(exprStr) {
    const tokRes = tokenize(exprStr);
    if (!tokRes.ok) return tokRes;
    const toks = tokRes.tokens;
    let pos = 0;
    const steps = [];
    const richSteps = [];
    const fmtTok = t => t.type === 'num' ? String(t.val) : (t.val === '*' ? '×' : t.val === '/' ? '÷' : t.val === '-' ? '−' : t.val);
    const fmtVal = v => {
      const r = Math.round(v * 10000) / 10000;
      return r < 0 ? `(−${Math.abs(r)})` : String(r);
    };

    // Clone tokens into an AST/reduce list or track live expression snapshot via node ranges
    function toksText(arr) {
      return arr.map(fmtTok).join(' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');
    }
    const workToks = toks.map(t => ({ ...t }));

    function peek() { return toks[pos] || null; }
    function consume() { return toks[pos++]; }

    function reduceTokens(idx, val) {
      // AST-based reduction on exprStr directly using exact step list works cleanly below
    }

    function parseExpr() {
      let left = parseTerm();
      while (peek() && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = consume().val;
        const right = parseTerm();
        const res = Math.round((op === '+' ? left + right : left - right) * 10000) / 10000;
        const sym = op === '-' ? '−' : '+';
        steps.push(`${left} ${sym} ${right} = ${res}`);
        richSteps.push({
          title: op === '+' ? 'Addition' : 'Subtraction',
          rule: op === '+' ? 'Add the terms left to right.' : 'Subtract the term from the current value.',
          eq: `${fmtVal(left)} ${sym} ${fmtVal(right)}`,
          res
        });
        left = res;
      }
      return left;
    }

    function parseTerm() {
      let left = parseFactor();
      while (peek() && peek().type === 'op' && (peek().val === '*' || peek().val === '/')) {
        const op = consume().val;
        const right = parseFactor();
        if (op === '/' && right === 0) throw new Error('Division by zero is undefined.');
        const res = Math.round((op === '*' ? left * right : left / right) * 10000) / 10000;
        const sym = op === '*' ? '×' : '÷';
        steps.push(`${left} ${sym} ${right} = ${res}`);
        richSteps.push({
          title: op === '*' ? 'Multiplication' : 'Division',
          rule: `Perform ${op === '*' ? 'multiplication (×)' : 'division (÷)'} before addition or subtraction (BODMAS).`,
          eq: `${fmtVal(left)} ${sym} ${fmtVal(right)}`,
          res
        });
        left = res;
      }
      return left;
    }

    function parseFactor() {
      const t = peek();
      if (!t) throw new Error('Incomplete expression — expected a number or "(".');
      if (t.type === 'op' && t.val === '-') {
        consume();
        return -parseFactor();
      }
      if (t.type === 'num') {
        consume();
        return t.val;
      }
      if (t.type === 'paren' && t.val === '(') {
        consume();
        if (peek() && peek().type === 'paren' && peek().val === ')') {
          throw new Error('Empty brackets "( )" are not valid.');
        }
        const val = parseExpr();
        if (!peek()) throw new Error('Missing closing bracket ")".');
        if (peek().val !== ')') {
          if (peek().type === 'num' || peek().val === '(') {
            throw new Error(`Missing operator (+, −, ×, ÷) before "${peek().val}".`);
          }
          throw new Error(`Unexpected "${peek().val}" inside brackets — expected operator or ")".`);
        }
        consume();
        return val;
      }
      throw new Error(`Unexpected token "${t.val}" — check operator placement.`);
    }

    try {
      const value = parseExpr();
      if (pos < toks.length) {
        throw new Error(`Unexpected extra "${toks[pos].val}" — check brackets or missing operator.`);
      }
      let curExpr = String(exprStr || '').trim();
      richSteps.forEach((rs, idx) => {
        const cleanOp = rs.eq.replace(/\s+/g, '\\s*').replace(/([×÷+−*()\-])/g, '\\$1');
        const nextExpr = curExpr.replace(new RegExp(`\\(\\s*${cleanOp}\\s*\\)|${cleanOp}`), String(rs.res));
        rs.calc = (nextExpr !== curExpr && idx < richSteps.length - 1)
          ? `${curExpr}  =  ${nextExpr}`
          : `${rs.eq} = ${rs.res}`;
        curExpr = nextExpr;
      });
      return { ok: true, value: Math.round(value * 10000) / 10000, steps, richSteps };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  function splitTopTerms(exprStr) {
    const s = String(exprStr || '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').trim();
    const terms = [];
    let depth = 0;
    let cur = '';
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      if (depth === 0 && i > 0 && (ch === '+' || ch === '-')) {
        const prev = s.slice(0, i).trim();
        if (prev && !'+-*/('.includes(prev[prev.length - 1])) {
          terms.push(cur.trim());
          cur = ch === '-' ? '-' : '';
          continue;
        }
      }
      cur += ch;
    }
    if (cur.trim()) terms.push(cur.trim());
    return terms;
  }

  const SITUATIONS = [
    { id: 'lunch', title: 'Mallika Lunch (5 days × ₹25)', expr: '5 × 25', note: 'Same value as 25 × 5; phrase reads 5 times 25.' },
    { id: 'irfan', title: 'Irfan Change (₹100 − ₹15 − ₹56)', expr: '100 - (15 + 56)', note: 'Buying biscuits (₹15) and dal (₹56) from ₹100 gives change = 100 − (15 + 56) = 29.' },
    { id: 'dosa', title: '4 Dosas (₹23) + ₹5 Tip', expr: '4 × 23 + 5', note: 'Two terms: food cost (4 × 23 = 92) and tip (+ 5), totalling ₹97.' },
    { id: 'dots', title: 'Picture Match: 5 × 2 + 3', expr: '5 × 2 + 3', note: '5 pairs plus 3 singles = 13 (whereas 5 × (2 + 3) = 25).' }
  ];

  const Ch7_2 = {
    num: 2,
    grade: 7,
    part: 1,
    title: 'Arithmetic Expressions',
    subtitle: 'Build expressions, identify terms, evaluate brackets & compare groupings using number properties',
    icon: '🧮',
    evaluateExpression,
    splitTopTerms,
    modules: [
      {
        id: '7.2.1',
        num: '2.1',
        shortTitle: 'Expression Builder',
        title: '2.1 Reading & Building Arithmetic Expressions',
        explore: 'Translate real-world situations into arithmetic expressions and verify syntax strictly—every valid expression evaluates to a unique number.',
        keyTerms: 'Arithmetic Expression, Value (=), Dot Arrangement, Syntax Validation.',
        instruction: 'Use the token buttons or type an expression directly. Invalid syntax is flagged clearly without silent guessing.',
        supportsUndo: true,
        initState() {
          return { expr: '5 × 2 + 3', sitIdx: 3 };
        },
        getReadout(st) {
          const ev = evaluateExpression(st.expr);
          return [
            { cls: 'blue', text: `Expression: ${st.expr}` },
            { cls: ev.ok ? 'green' : 'rose', text: ev.ok ? `Value = ${ev.value}` : 'Syntax Error' }
          ];
        },
        getSteps(st) {
          const ev = evaluateExpression(st.expr);
          if (!ev.ok) {
            return [{
              title: 'Expression Error',
              rule: 'Each bracket "(" needs a matching ")" and operators need numbers on both sides.',
              calc: `${st.expr}  →  ${ev.error}`,
              result: 'Fix Expression'
            }];
          }
          if (!ev.richSteps || !ev.richSteps.length) {
            return [{
              title: 'Constant Value',
              rule: 'A single constant number evaluates directly to itself.',
              calc: `${st.expr} = ${ev.value}`,
              result: String(ev.value)
            }];
          }
          return ev.richSteps.map(rs => ({
            title: rs.title,
            rule: rs.rule,
            calc: rs.calc,
            result: String(rs.res)
          }));
        },
        getObservation(st) {
          const ev = evaluateExpression(st.expr);
          if (!ev.ok) return `Invalid expression: ${ev.error}`;
          return `${st.expr} = ${ev.value}`;
        },
        renderStage(st, core, H) {
          const ev = evaluateExpression(st.expr);
          const sit = SITUATIONS.find(s => s.expr === st.expr);
          return `
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div style="background:var(--ml-surface);padding:18px;border-radius:12px;border:1.5px solid ${ev.ok ? 'var(--ml-blue)' : 'var(--ml-rose)'};">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                  <span style="font-size:0.72rem;font-weight:800;color:var(--ml-muted);text-transform:uppercase;">Live Arithmetic Expression</span>
                  <span class="ml-pill ${ev.ok ? 'green' : 'rose'}">${ev.ok ? `Value = ${ev.value}` : 'Invalid Syntax'}</span>
                </div>
                <div style="font-family:var(--font-mono);font-size:1.5rem;font-weight:800;margin-top:6px;color:var(--ml-ink);">${H.escapeHtml(st.expr || '—')}</div>
                ${!ev.ok ? `<div style="margin-top:8px;font-size:0.88rem;font-weight:700;color:var(--ml-rose);">${H.escapeHtml(ev.error)}</div>` : (sit ? `<div style="margin-top:8px;font-size:0.82rem;color:var(--ml-sub);">${H.escapeHtml(sit.note)}</div>` : '')}
              </div>
            </div>
          `;
        },
        renderControls(st, core, H) {
          const toks = ['1', '2', '3', '4', '5', '10', '25', '100', '+', '-', '×', '÷', '(', ')'];
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Type or Edit Expression</div>
              <input class="ml-input" type="text" aria-label="Type or Edit Expression" value="${H.escapeHtml(st.expr)}" onchange="MathLabCore.act('setExpr', this.value)">
              <div class="ml-btn-row" style="margin-top:4px;">
                ${toks.map(t => `<button class="ml-btn" style="padding:5px 9px;" onclick="MathLabCore.act('append','${t}')">${t}</button>`).join('')}
                <button class="ml-btn" onclick="MathLabCore.act('bksp')">⌫ Back</button>
              </div>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Story Presets</div>
              ${SITUATIONS.map((s, idx) => `
                <button class="ml-btn ${st.sitIdx === idx ? 'active' : ''}" onclick="MathLabCore.act('sit', ${idx})">${s.title}</button>
              `).join('')}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'setExpr') st.expr = String(val);
          else if (name === 'append') {
            const prev = st.expr.trimEnd();
            if (/^\d+$/.test(val) && /\d$/.test(prev)) {
              st.expr = prev + val;
            } else {
              st.expr = prev ? `${prev} ${val}` : val;
            }
          }
          else if (name === 'bksp') st.expr = st.expr.trim().slice(0, -1).trim();
          else if (name === 'sit') { st.sitIdx = Number(val); st.expr = SITUATIONS[st.sitIdx].expr; }
        }
      },

      {
        id: '7.2.2',
        num: '2.2',
        shortTitle: 'Terms & Order',
        title: '2.2 Terms in an Expression & Evaluation Order',
        explore: 'NCERT splits expressions into "terms" (numbers or products joined by + or − outside brackets). Evaluating each term before combining avoids ambiguity.',
        keyTerms: 'Terms of Expression, Swapping Terms (Commutativity of Addition).',
        instruction: 'Load or enter an expression and inspect its individual terms—each box evaluates independently before adding/subtracting!',
        initState() {
          return { expr: '30 + 5 × 4 - 2 × 3', reversed: false };
        },
        getReadout(st) {
          const terms = splitTopTerms(st.expr);
          const ev = evaluateExpression(st.expr);
          return [
            { cls: 'purple', text: `Terms Found: ${terms.length}` },
            { cls: ev.ok ? 'green' : 'rose', text: ev.ok ? `Total = ${ev.value}` : 'Invalid Syntax' }
          ];
        },
        getSteps(st) {
          const ev = evaluateExpression(st.expr);
          const terms = splitTopTerms(st.expr);
          const termVals = terms.map(t => {
            const te = evaluateExpression(t);
            return te.ok ? `${t} = ${te.value}` : t;
          });
          return [
            { title: 'Split Into Terms', rule: 'Terms are separated by top-level + or − signs (× stays inside a term).', calc: termVals.join('   |   ') || st.expr, result: `${terms.length} term(s)` },
            { title: 'Combine Terms', rule: 'Add or subtract the evaluated term values.', calc: ev.ok ? `${termVals.map(tv => tv.split(' = ').pop()).join(' + ')} = ${ev.value}` : 'Fix Syntax', result: ev.ok ? String(ev.value) : 'Error' }
          ];
        },
        getObservation(st) {
          const terms = splitTopTerms(st.expr);
          return `Every expression is a sum of terms (${terms.join(' , ')}). Swapping the order of signed terms keeps the final value identical!`;
        },
        renderStage(st, core, H) {
          let terms = splitTopTerms(st.expr);
          if (st.reversed) terms = [...terms].reverse();
          const cols = ['blue', 'orange', 'purple', 'green'];
          const termVals = terms.map(t => {
            const ev = evaluateExpression(t);
            return { raw: t, val: ev.ok ? ev.value : '?' };
          });
          const totalEv = evaluateExpression(terms.map(t => t.startsWith('-') ? `(${t})` : t).join(' + '));
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div style="font-size:0.8rem;font-weight:700;color:var(--ml-sub);">
                ${st.reversed ? 'Swapped Term Order:' : 'Original Term Decomposition:'}
              </div>
              <div class="ml-tile-row" style="gap:10px;">
                ${termVals.map((tv, idx) => `
                  <div class="ml-box ml-box-${cols[idx % cols.length]}" style="min-width:110px;text-align:center;">
                    <strong class="ml-box-lbl">Term ${idx + 1}</strong>
                    <div style="font-family:var(--font-mono);font-size:0.95rem;font-weight:800;">${H.escapeHtml(tv.raw)}</div>
                    <div style="font-size:0.8rem;margin-top:4px;">= <strong>${tv.val}</strong></div>
                  </div>
                `).join('')}
              </div>
              <div class="ml-box ml-box-green">
                <strong class="ml-box-lbl">Combine Evaluated Terms</strong>
                <span>${termVals.map(tv => tv.val).join(' + ')} = <strong>${totalEv.ok ? totalEv.value : 'Invalid'}</strong></span>
              </div>
            </div>
          `;
        },
        renderControls(st, core, H) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Expression Input</div>
              <input class="ml-input" type="text" aria-label="Expression Input" value="${H.escapeHtml(st.expr)}" onchange="MathLabCore.act('expr', this.value)">
              <button class="ml-btn ${st.reversed ? 'active' : ''}" onclick="MathLabCore.act('rev', ${!st.reversed})">Swap Term Order (Verify Equal Sum)</button>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">NCERT Examples</div>
              <button class="ml-btn" onclick="MathLabCore.act('expr','30 + 5 × 4 - 2 × 3')">30 + 5 × 4 − 2 × 3</button>
              <button class="ml-btn" onclick="MathLabCore.act('expr','83 - 14 + 6')">83 − 14 + 6</button>
              <button class="ml-btn" onclick="MathLabCore.act('expr','4 × (2 + 3) + 12')">4 × (2 + 3) + 12</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'expr') st.expr = String(val);
          else if (name === 'rev') st.reversed = !!val;
        }
      },

      {
        id: '7.2.3',
        num: '2.3',
        shortTitle: 'Brackets & Grouping',
        title: '2.3 Brackets & Removing Brackets Preceded by Minus',
        explore: 'Compare how changing brackets alters an expression value, and observe NCERT’s sign-flip rule when removing brackets preceded by a "−" sign.',
        keyTerms: 'Grouping Symbols, Sign Reversal Rule: a − (b + c) = a − b − c.',
        instruction: 'Switch between grouping presets or toggle bracket placement to compare values and explanations.',
        initState() {
          return { caseIdx: 0 };
        },
        cases: [
          { left: '100 - (15 + 56)', right: '100 - 15 - 56', wrong: '100 - 15 + 56', note: 'Subtracting the sum (15 + 56) means subtracting BOTH 15 and 56: 100 − 15 − 56 = 29, NOT 141!' },
          { left: '(12 + 8) × 5', right: '12 × 5 + 8 × 5', wrong: '12 + 8 × 5', note: 'Brackets group 12 + 8 first (= 20 × 5 = 100). Without brackets, 8 × 5 computes first (= 52).' },
          { left: '50 - (20 - 6)', right: '50 - 20 + 6', wrong: '50 - 20 - 6', note: 'Subtracting (20 − 6) = 14 from 50 gives 36. Notice the inner "−6" becomes "+6" when removing "−(" brackets!' }
        ],
        getReadout(st) {
          const c = this.cases[st.caseIdx];
          const l = evaluateExpression(c.left).value;
          const r = evaluateExpression(c.right).value;
          const w = evaluateExpression(c.wrong).value;
          return [
            { cls: 'blue', text: `${c.left} = ${l}` },
            { cls: 'green', text: `Correct Rewrite = ${r}` },
            { cls: 'rose', text: `Common Trap = ${w}` }
          ];
        },
        getObservation(st) { return this.cases[st.caseIdx].note; },
        renderStage(st) {
          const c = this.cases[st.caseIdx];
          const evL = evaluateExpression(c.left);
          const evR = evaluateExpression(c.right);
          const evW = evaluateExpression(c.wrong);
          return `
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">With Brackets</strong>
                <div style="font-family:var(--font-mono);font-size:1rem;font-weight:800;">${c.left}</div>
                <div style="font-size:1.1rem;font-weight:800;margin-top:6px;">= ${evL.value}</div>
              </div>
              <div class="ml-box ml-box-green">
                <strong class="ml-box-lbl">Equivalent Rewrite (Brackets Removed)</strong>
                <div style="font-family:var(--font-mono);font-size:1rem;font-weight:800;">${c.right}</div>
                <div style="font-size:1.1rem;font-weight:800;margin-top:6px;">= ${evR.value} ✓ Matches</div>
              </div>
              <div class="ml-box" style="background:var(--ml-rose-soft);border:1px solid rgba(244,63,94,0.35);color:var(--ml-rose-text);">
                <strong class="ml-box-lbl" style="color:var(--ml-rose);">If Signs Are Not Flipped</strong>
                <div style="font-family:var(--font-mono);font-size:1rem;font-weight:800;">${c.wrong}</div>
                <div style="font-size:1.1rem;font-weight:800;margin-top:6px;color:var(--ml-rose);">= ${evW.value} ✗ Different!</div>
              </div>
            </div>
          `;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Compare Grouping Cases</div>
              ${this.cases.map((c, i) => `
                <button class="ml-btn ${st.caseIdx === i ? 'active' : ''}" onclick="MathLabCore.act('pick', ${i})">${c.left}</button>
              `).join('')}
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'pick') st.caseIdx = Number(val);
        }
      },

      {
        id: '7.2.4',
        num: '2.4',
        shortTitle: 'Properties & Compare',
        title: '2.4 Comparing Without Computing & Distributive Property',
        explore: 'Use NCERT reasoning (balancing additions/subtractions and the Distributive Property) to compare expressions before calculating.',
        keyTerms: 'Compensating Terms, Distributive Property: a × (b + c) = a × b + a × c.',
        instruction: 'Adjust multiplier a, b, c to see the split rectangular dot model for the Distributive Property, or switch to compensation comparisons.',
        initState() {
          return { mode: 'dist', a: 4, b: 6, c: 3 };
        },
        getReadout(st) {
          if (st.mode === 'dist') {
            return [
              { cls: 'blue', text: `${st.a} × (${st.b} + ${st.c}) = ${st.a * (st.b + st.c)}` },
              { cls: 'orange', text: `${st.a}×${st.b} + ${st.a}×${st.c} = ${st.a * st.b} + ${st.a * st.c}` }
            ];
          }
          return [
            { cls: 'blue', text: '1023 + 125 = 1148' },
            { cls: 'orange', text: '1022 + 128 = 1150 (Greater by +2)' }
          ];
        },
        getObservation(st) {
          return st.mode === 'dist'
            ? `Multiplying a sum (${st.b} + ${st.c}) by ${st.a} produces the exact same dot total as summing the two partial grids ${st.a}×${st.b} and ${st.a}×${st.c}.`
            : 'In 1022 + 128 vs 1023 + 125: the first number drops by 1 while the second rises by 3, so the sum grows by +2 without adding full 4-digit numbers!';
        },
        renderSVG(st) {
          if (st.mode !== 'dist') {
            return `
              <rect x="70" y="90" width="240" height="75" rx="12" fill="var(--ml-blue-soft)" stroke="var(--ml-blue)" stroke-width="2" />
              <text x="190" y="122" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ml-ink)">1023 + 125</text>
              <text x="190" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ml-blue)">Value = 1148</text>
              <rect x="370" y="90" width="240" height="75" rx="12" fill="var(--ml-orange-soft)" stroke="var(--ml-orange)" stroke-width="2" />
              <text x="490" y="122" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ml-ink)">1022 + 128</text>
              <text x="490" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ml-orange)">Value = 1150 (−1, +3 ⇒ +2)</text>
              <text x="340" y="250" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ml-green)">1023 + 125  &lt;  1022 + 128 (by mental reasoning!)</text>
            `;
          }
          let out = '';
          const gap = 24;
          const totalW = (st.b + st.c) * gap + 18;
          const x0 = Math.max(40, 340 - totalW / 2);
          const y0 = Math.max(50, 195 - (st.a * gap) / 2);
          for (let r = 0; r < st.a; r++) {
            for (let c = 0; c < st.b + st.c; c++) {
              const cx = x0 + c * gap + (c >= st.b ? 18 : 0);
              const cy = y0 + r * gap;
              const col = c < st.b ? 'var(--ml-blue)' : 'var(--ml-orange)';
              out += `<circle cx="${cx}" cy="${cy}" r="8" fill="${col}" fill-opacity="0.85" />`;
            }
          }
          const divX = x0 + st.b * gap - 3;
          out += `<line x1="${divX}" y1="${y0 - 16}" x2="${divX}" y2="${y0 + (st.a - 1) * gap + 16}" stroke="var(--ml-purple)" stroke-width="2" stroke-dasharray="5,4" />
                  <text x="${x0 + ((st.b - 1) * gap) / 2}" y="${y0 - 22}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-blue)">${st.a} × ${st.b} = ${st.a * st.b}</text>
                  <text x="${x0 + st.b * gap + 18 + ((st.c - 1) * gap) / 2}" y="${y0 - 22}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ml-orange)">${st.a} × ${st.c} = ${st.a * st.c}</text>`;
          return out;
        },
        renderControls(st) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Reasoning Mode</div>
              <div class="ml-btn-row">
                <button class="ml-btn ${st.mode === 'dist' ? 'active' : ''}" onclick="MathLabCore.act('mode','dist')">Distributive Grid</button>
                <button class="ml-btn ${st.mode === 'comp' ? 'active' : ''}" onclick="MathLabCore.act('mode','comp')">Compare Compensation</button>
              </div>
            </div>
            ${st.mode === 'dist' ? `
              <div class="ml-ctrl-group">
                <div class="ml-ctrl-label">a = ${st.a}, b = ${st.b}, c = ${st.c}</div>
                <input type="range" min="2" max="7" value="${st.a}" oninput="MathLabCore.act('a', this.value)">
                <input type="range" min="1" max="8" value="${st.b}" oninput="MathLabCore.act('b', this.value)">
                <input type="range" min="1" max="8" value="${st.c}" oninput="MathLabCore.act('c', this.value)">
              </div>
            ` : ''}
          `;
        },
        action(st, name, val) {
          if (name === 'mode') st.mode = val;
          else if (name === 'a') st.a = Number(val);
          else if (name === 'b') st.b = Number(val);
          else if (name === 'c') st.c = Number(val);
        }
      },

      {
        id: '7.2.5',
        num: '2.5',
        shortTitle: 'Target Expression',
        title: '2.5 Create an Expression for a Target Value',
        explore: 'Practise composing valid arithmetic expressions to reach a specified target value under explicit rules for number usage and operations.',
        keyTerms: 'Allowed Operations (+, −, ×, ÷, Brackets), Single-Use vs Reuse Rules.',
        instruction: 'Use the provided numbers and allowed operations (+, −, ×, ÷, brackets) to construct an expression equal to the Target Value.',
        supportsUndo: true,
        initState() {
          return { nums: [2, 3, 4, 6], target: 24, allowReuse: false, expr: '(6 - 3) × 4 × 2' };
        },
        validateUsage(st, exprStr) {
          const ev = evaluateExpression(exprStr);
          if (!ev.ok) return { ok: false, msg: ev.error };
          const used = (String(exprStr).match(/\d+/g) || []).map(Number);
          const pool = [...st.nums];
          for (const u of used) {
            const idx = pool.indexOf(u);
            if (!st.allowReuse) {
              if (idx === -1) return { ok: false, msg: `Rule violation (Single-Use): "${u}" is not available or used more than allowed from [${st.nums.join(', ')}].`, val: ev.value };
              pool.splice(idx, 1);
            } else if (!st.nums.includes(u)) {
              return { ok: false, msg: `Number "${u}" is outside the allowed set [${st.nums.join(', ')}].`, val: ev.value };
            }
          }
          return { ok: true, val: ev.value, match: Math.abs(ev.value - st.target) < 1e-6 };
        },
        getReadout(st) {
          const chk = this.validateUsage(st, st.expr);
          return [
            { cls: 'purple', text: `Target: ${st.target}` },
            { cls: chk.ok && chk.match ? 'green' : 'orange', text: chk.val != null ? `Current = ${chk.val}` : 'Check Syntax' },
            { cls: 'blue', text: st.allowReuse ? 'Mode: Reuse Allowed' : 'Mode: Use Once Only' }
          ];
        },
        getObservation(st) {
          const chk = this.validateUsage(st, st.expr);
          if (!chk.ok) return chk.msg;
          return chk.match
            ? `Exact match! "${st.expr}" follows the rules and evaluates to ${st.target}.`
            : `Evaluates legally to ${chk.val}. Adjust grouping or operations to hit ${st.target}.`;
        },
        renderStage(st, core, H) {
          const chk = this.validateUsage(st, st.expr);
          return `
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="ml-box ml-box-blue">
                <strong class="ml-box-lbl">Explicit Rules</strong>
                Allowed numbers: <strong>${st.nums.join(', ')}</strong> &nbsp;|&nbsp;
                Allowed operations: <strong>+, −, ×, ÷, ( )</strong> &nbsp;|&nbsp;
                Usage: <strong>${st.allowReuse ? 'Numbers may be reused' : 'Each listed number at most once'}</strong>.
              </div>
              <div style="background:var(--ml-surface);padding:16px;border-radius:12px;border:1.5px solid ${chk.ok && chk.match ? 'var(--ml-green)' : 'var(--ml-border)'};">
                <div style="font-family:var(--font-mono);font-size:1.25rem;font-weight:800;">${H.escapeHtml(st.expr)}</div>
                <div style="margin-top:8px;font-weight:700;color:${!chk.ok ? 'var(--ml-rose)' : chk.match ? 'var(--ml-green)' : 'var(--ml-orange)'};">
                  ${!chk.ok ? H.escapeHtml(chk.msg) : chk.match ? `= ${chk.val} ✓ Matches Target (${st.target})` : `= ${chk.val} (Target is ${st.target})`}
                </div>
              </div>
            </div>
          `;
        },
        renderControls(st, core, H) {
          return `
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Your Expression</div>
              <input class="ml-input" type="text" aria-label="Your Expression" value="${H.escapeHtml(st.expr)}" onchange="MathLabCore.act('setExpr', this.value)">
              <label class="ml-toggle-line">
                <span>Allow Reusing Numbers</span>
                <input type="checkbox" ${st.allowReuse ? 'checked' : ''} onchange="MathLabCore.act('reuse', this.checked)">
              </label>
            </div>
            <div class="ml-ctrl-group">
              <div class="ml-ctrl-label">Example Challenge Sets</div>
              <button class="ml-btn" onclick="MathLabCore.act('challenge',{nums:[2,3,4,6],target:24,expr:'6 × 4'})">Target 24 from [2,3,4,6]</button>
              <button class="ml-btn" onclick="MathLabCore.act('challenge',{nums:[2,5,7,10],target:63,expr:'10 × 7 - (5 + 2)'})">Target 63 from [2,5,7,10]</button>
              <button class="ml-btn" onclick="MathLabCore.act('challenge',{nums:[3,5,8,10],target:29,expr:'3 × 8 + 10 - 5'})">Target 29 from [3,5,8,10]</button>
            </div>
          `;
        },
        action(st, name, val) {
          if (name === 'setExpr') st.expr = String(val);
          else if (name === 'reuse') st.allowReuse = !!val;
          else if (name === 'challenge') { st.nums = val.nums; st.target = val.target; st.expr = val.expr; }
        }
      }
    ]
  };

  if (global.MathLabCore) MathLabCore.registerChapter('7-2', Ch7_2);
  if (typeof module !== 'undefined' && module.exports) module.exports = Ch7_2;
})(typeof window !== 'undefined' ? window : globalThis);
