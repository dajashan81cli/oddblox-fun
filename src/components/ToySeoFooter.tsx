import React from 'react';
import { TOY_CATALOG, ToyMeta } from '../toys/catalog';

interface ToySeoFooterProps {
  toy: ToyMeta;
  onOpenToy: (id: string) => void;
}

const CUSTOM_ABOUT: Record<string, { heading: string; body: string; tip: string }> = {
  'build-a-samsung': {
    heading: 'How Build a Samsung Phone Works',
    body: 'Build a Samsung Phone is a free browser parody configurator inspired by classic smartphone designer toys. Start with a Galaxy S26 Ultra, Z Fold, Z Flip, or Note throwback frame, pick titanium or custom colors, and snap on 41 realistic and chaotic parts — from 200MP camera rings, 100× Periscope zoom, and S Pen to a removable battery, headphone jack, or cup holder. When you finish, launch your custom Unpacked Keynote or drop test your exact creation.',
    tip: 'Pro tip: Click any attached part to resize, rotate, tint, duplicate, or reorder layers — then use Share Build to send specs to friends.',
  },
  'phone-drop-test': {
    heading: 'About the Phone Drop Test Simulator',
    body: 'Drop Test automatically imports the exact custom Galaxy phone you designed in Build a Samsung Phone — complete with its durability score, weight, MSRP, and parts like the 3310 Armor Bumper or Rescue Propeller. Choose drop heights from Pocket (1.1 m) to Low Earth Orbit (400,000 m) and test surfaces from Plush Carpet to Volcano Lava.',
    tip: 'Pro tip: Attach the Rescue Propeller in Build a Samsung Phone and watch your phone gently hover down from orbit.',
  },
  'perfect-circle': {
    heading: 'How to Score Higher on Draw a Perfect Circle',
    body: 'Our Draw a Perfect Circle test uses arc-length resampling and 72-bucket angular tracking to measure how closely your freehand loop matches an ideal circle around the white center dot. Both slow and fast strokes work smoothly, clockwise or counter-clockwise, with live percentage feedback and a cyan dashed best-fit ring after you release.',
    tip: 'Pro tip: Try keeping your wrist steady and pivoting from your elbow or shoulder for 95%+ scores.',
  },
  'infinite-craft': {
    heading: 'Play Infinite Craft in Your Browser',
    body: 'Start with Water, Fire, Wind, and Earth, then combine any two elements to unlock over 130 hand-crafted recipes (including Samsung Galaxy, Galaxy AI, Foldable, Black Hole, and Pizza) plus endless deterministic procedural discoveries saved locally in your browser.',
    tip: 'Pro tip: Click the same element twice on the board to combine it with itself (like Water + Water = Lake!).',
  },
  'password-game': {
    heading: 'About The Password Game (18 Rules)',
    body: 'Can you satisfy 18 escalating, hilarious, and conflicting password rules? From summing digits to 25 and multiplying Roman numerals to 35, to keeping Paul the egg safe and feeding him caterpillars while fighting fires with an extinguisher emoji — every rule checks live as you type.',
    tip: 'Pro tip: Watch out for stray capital I, V, X, L, C, D, or M letters — they count toward your Roman numeral product!',
  },
};

export const ToySeoFooter: React.FC<ToySeoFooterProps> = ({ toy, onOpenToy }) => {
  const copy = CUSTOM_ABOUT[toy.id] || {
    heading: `About ${toy.title}`,
    body: `${toy.title} is a free, instant-play browser experiment on oddblox.fun in the ${toy.category} collection. ${toy.subtitle} Everything runs directly inside your browser with zero downloads, zero logins, and optional synthesized Web Audio effects.`,
    tip: 'Tip: Hit the heart icon in the top bar to save favorites, or click Surprise Me to jump to a random toy.',
  };

  const related = TOY_CATALOG.filter((t) => t.id !== toy.id)
    .sort((a, b) => Number(b.category === toy.category) - Number(a.category === toy.category))
    .slice(0, 4);

  return (
    <section className="max-w-5xl mx-auto px-4 pt-10 pb-4">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <h2 className="font-display text-lg font-bold text-[#111318]">{copy.heading}</h2>
        <p className="text-sm text-slate-600 leading-relaxed mt-2">{copy.body}</p>
        <p className="text-xs font-medium text-slate-500 mt-2">{copy.tip}</p>

        <div className="mt-5 pt-4 border-t border-slate-100">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2.5">
            Try Next on oddblox.fun
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
            {related.map((item) => (
              <a
                key={item.id}
                href={`/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenToy(item.id);
                }}
                className="p-3 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-slate-900 transition text-left"
              >
                <div className="font-display font-bold text-xs text-[#111318] leading-snug">{item.title}</div>
                <div className="text-[10px] text-slate-500 mt-0.5 line-clamp-2">{item.subtitle}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
