import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { sfx } from '../utils/audio';
import { Confetti } from '../components/Confetti';
import { ShareButton } from '../components/ShareButton';

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const SPONSORS = ['samsung', 'galaxy', 'pepsi', 'shell'];
const ELEMENTS = ['he', 'li', 'be', 'fe', 'au', 'ag', 'cu', 'ne', 'ar', 'kr', 'xe', 'pt', 'na', 'cl', 'si'];
const COUNTRIES = ['japan', 'india', 'france', 'brazil', 'canada', 'korea', 'egypt', 'italy', 'spain', 'peru', 'chile', 'kenya'];
const ROMAN_VAL: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

function romanProduct(pw: string): number {
  const tokens = pw.match(/[IVXLCDM]+/g) || [];
  let prod = 1;
  let found = false;
  for (const t of tokens) {
    let val = 0;
    for (let i = 0; i < t.length; i++) {
      const cur = ROMAN_VAL[t[i]];
      const nxt = ROMAN_VAL[t[i + 1]] || 0;
      val += cur < nxt ? -cur : cur;
    }
    if (val > 0) {
      prod *= val;
      found = true;
    }
  }
  return found ? prod : 0;
}

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

interface RuleDef {
  id: number;
  text: string;
  hint?: string;
  check: (pw: string) => boolean;
}

const PasswordGame: React.FC = () => {
  const [pw, setPw] = useState('');
  const [maxUnlocked, setMaxUnlocked] = useState(1);
  const [won, setWon] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  const captcha = '7K9P';

  const rules: RuleDef[] = useMemo(
    () => [
      { id: 1, text: 'Your password must be at least 5 characters.', check: (s) => s.length >= 5 },
      { id: 2, text: 'Your password must include a number.', check: (s) => /\d/.test(s) },
      { id: 3, text: 'Your password must include an uppercase letter.', check: (s) => /[A-Z]/.test(s) },
      { id: 4, text: 'Your password must include a special character (!@#$%^&*).', check: (s) => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(s) },
      {
        id: 5,
        text: 'The digits in your password must add up to 25.',
        hint: `Current sum: ${(pw.match(/\d/g) || []).reduce((a, b) => a + Number(b), 0)}`,
        check: (s) => (s.match(/\d/g) || []).reduce((a, b) => a + Number(b), 0) === 25,
      },
      { id: 6, text: 'Your password must include a month of the year.', check: (s) => MONTHS.some((m) => s.toLowerCase().includes(m)) },
      { id: 7, text: 'Your password must include a Roman numeral (I, V, X, L, C, D, M).', check: (s) => /[IVXLCDM]/.test(s) },
      {
        id: 8,
        text: 'Your password must include one of our sponsors: Samsung, Galaxy, Pepsi, or Shell.',
        check: (s) => SPONSORS.some((sp) => s.toLowerCase().includes(sp)),
      },
      {
        id: 9,
        text: 'The Roman numerals in your password should multiply to 35.',
        hint: `Tip: V × VII = 35 (watch stray capital I/V/X/L/C/D/M!). Current: ${romanProduct(pw)}`,
        check: (s) => romanProduct(s) === 35,
      },
      { id: 10, text: `Your password must include this CAPTCHA: ${captcha}`, check: (s) => s.includes(captcha) },
      { id: 11, text: 'Your password must include a leap year (e.g. 2024, 2000).', check: (s) => (s.match(/\d{4}/g) || []).some((y) => { const n = Number(y); return (n % 4 === 0 && n % 100 !== 0) || n % 400 === 0; }) },
      { id: 12, text: 'This is Paul 🥚 — keep him safe in your password!', check: (s) => s.includes('🥚') },
      { id: 13, text: 'Your password must include a two-letter element symbol (He, Au, Fe, Cu, Na, Si...).', check: (s) => ELEMENTS.some((el) => s.toLowerCase().includes(el)) },
      { id: 14, text: 'Include a real country name (Korea, Japan, India, France, Brazil, Egypt...).', check: (s) => COUNTRIES.some((c) => s.toLowerCase().includes(c)) },
      { id: 15, text: 'Oh no! A fire 🔥 broke out — include a fire extinguisher 🧯!', check: (s) => s.includes('🧯') },
      { id: 16, text: 'Include your favorite moon phase emoji: 🌑 🌒 🌓 🌔 🌕 🌖 🌗 🌘', check: (s) => /[🌑🌒🌓🌔🌕🌖🌗🌘]/.test(s) },
      { id: 17, text: 'Paul hatched! Feed him at least 2 caterpillars 🐛🐛 so he doesn’t starve.', check: (s) => (s.match(/🐛/g) || []).length >= 2 },
      {
        id: 18,
        text: 'The length of your password must be a prime number.',
        hint: `Current length: ${[...pw].length} (${isPrime([...pw].length) ? 'PRIME ✓' : 'not prime'})`,
        check: (s) => isPrime([...s].length),
      },
    ],
    [pw]
  );

  const visibleRules = rules.slice(0, maxUnlocked);
  const results = rules.map((r) => r.check(pw));

  const onChange = (val: string) => {
    setPw(val);
    let u = maxUnlocked;
    while (u < rules.length && rules.slice(0, u).every((r) => r.check(val))) {
      u++;
      sfx.success();
    }
    if (u > maxUnlocked) setMaxUnlocked(u);
    if (u === rules.length && rules.every((r) => r.check(val)) && !won) {
      setWon(true);
      setConfettiKey((k) => k + 1);
      sfx.keynote();
    }
  };

  const insertEmoji = (e: string) => {
    onChange(pw + e);
    sfx.pop();
  };

  const reset = () => {
    setPw('');
    setMaxUnlocked(1);
    setWon(false);
    sfx.click();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Confetti burstKey={confettiKey} count={70} />
      <div className="text-center mb-8">
        <h1 className="font-display text-4xl font-bold tracking-tight">The Password Game</h1>
        <p className="text-slate-600 text-sm mt-1">
          Just pick a simple, secure password. How hard could 18 rules be?
        </p>
      </div>

      <div className="bg-white border-2 border-slate-900 rounded-2xl p-4 shadow-[6px_6px_0_#111318] mb-4">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1.5">
          <span>Please choose a password</span>
          <span className="font-mono">{[...pw].length} chars</span>
        </div>
        <textarea
          value={pw}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          placeholder="Start typing..."
          className="w-full font-mono text-lg font-bold outline-none resize-none bg-transparent text-slate-900"
        />
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-400 mr-1">Quick emoji:</span>
          {['🥚', '🧯', '🐛', '🌕', '🔥'].map((em) => (
            <button
              key={em}
              onClick={() => insertEmoji(em)}
              className="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm"
            >
              {em}
            </button>
          ))}
          <button
            onClick={reset}
            className="ml-auto px-2.5 py-1 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-100 flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
      </div>

      {won && (
        <div className="mb-5 p-5 rounded-2xl bg-emerald-600 text-white text-center shadow-lg animate-pop-in">
          <div className="font-display text-2xl font-bold">🎉 Password Accepted!</div>
          <p className="text-sm text-emerald-100 mt-1">
            You survived all 18 rules, kept Paul fed, and avoided an office fire. Go drink some water.
          </p>
          <div className="mt-3">
            <ShareButton
              label="Share Victory"
              text="I survived all 18 absurd rules of The Password Game on oddblox.fun!"
              className="bg-white text-emerald-900 hover:bg-emerald-50"
            />
          </div>
        </div>
      )}

      {/* Show failing rules first, then passing rules (newest first) */}
      <div className="space-y-3">
        {[...visibleRules]
          .reverse()
          .sort((a, b) => Number(results[a.id - 1]) - Number(results[b.id - 1]))
          .map((rule) => {
            const ok = results[rule.id - 1];
            return (
              <div
                key={rule.id}
                style={{
                  backgroundColor: ok ? '#ecfdf5' : '#fef2f2',
                  borderColor: ok ? '#34d399' : '#f87171',
                  color: ok ? '#022c22' : '#450a0a',
                }}
                className="rounded-2xl border-2 p-4"
              >
                <div className="flex items-start gap-2.5">
                  {ok ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="text-xs font-black uppercase tracking-wider opacity-70">Rule {rule.id}</div>
                    <div className="text-sm font-bold mt-0.5">{rule.text}</div>
                    {rule.hint && !ok && <div className="text-xs opacity-80 font-mono mt-1">{rule.hint}</div>}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default PasswordGame;
