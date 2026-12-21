import React from 'react';
import { SITE_CONFIG, AFFILIATE_CONFIG } from '../config';

export type LegalPageId = 'about' | 'privacy' | 'terms' | 'contact';

export const LEGAL_META: Record<LegalPageId, { title: string; description: string }> = {
  about: {
    title: `About — ${SITE_CONFIG.name}`,
    description: `Learn about ${SITE_CONFIG.name}, a free playground of 36 interactive web toys, mini-games, simulations, and the Build a Samsung Phone parody lab.`,
  },
  privacy: {
    title: `Privacy Policy — ${SITE_CONFIG.name}`,
    description: `Privacy policy covering local browser storage, third-party advertising cookies, and affiliate disclosures on ${SITE_CONFIG.name}.`,
  },
  terms: {
    title: `Terms of Service — ${SITE_CONFIG.name}`,
    description: `Terms of service and parody disclaimer for ${SITE_CONFIG.name}.`,
  },
  contact: {
    title: `Contact — ${SITE_CONFIG.name}`,
    description: `How to reach ${SITE_CONFIG.name} for feedback, bug reports, or new web toy ideas.`,
  },
};

export const LegalPage: React.FC<{ page: LegalPageId; onGoHome: () => void }> = ({ page, onGoHome }) => {
  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-5 text-sm leading-relaxed text-slate-700">
        {page === 'about' && (
          <>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111318]">About {SITE_CONFIG.name}</h1>
            <p>
              <strong>{SITE_CONFIG.name}</strong> is a free, browser-based arcade of <strong>36 interactive web toys, creative-coding experiments, physics sandboxes, and mini-games</strong>. Everything runs right inside your browser with no accounts, no downloads, and no logins.
            </p>
            <p>
              Our flagship experience, <strong>Build a Samsung Phone</strong>, lets you customize Galaxy Ultra, Fold, Flip, and Note-style chassis with 41 realistic and absurd hardware parts, inspect live specs, unveil your creation in an Unpacked Keynote showcase, and send it directly into the linked <strong>Phone Drop Test</strong> simulator.
            </p>
            <p>
              All audio effects are synthesized live using the Web Audio API, and personal high scores, favorites, custom phone builds, and checklist milestones stay saved privately in your own browser&apos;s local storage.
            </p>
            <p className="text-xs text-slate-500 border-t border-slate-100 pt-4">
              {SITE_CONFIG.name} is an independent fan-made parody and creative web playground. It is not affiliated with, endorsed by, or sponsored by Samsung Electronics or any brands referenced inside satirical experiments.
            </p>
          </>
        )}

        {page === 'privacy' && (
          <>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111318]">Privacy Policy</h1>
            <p className="text-xs font-mono text-slate-400">Last updated: December 2026</p>
            <h2 className="font-display text-lg font-bold text-[#111318] pt-2">1. Local Storage</h2>
            <p>
              {SITE_CONFIG.name} does not require logins or collect personal accounts on its own servers. Progress such as your saved Samsung phone designs, Infinite Craft discoveries, checklist milestones, favorites, and personal best scores are stored exclusively in your browser&apos;s <code>localStorage</code> and can be cleared anytime from your browser settings.
            </p>
            <h2 className="font-display text-lg font-bold text-[#111318] pt-2">2. Third-Party Advertising</h2>
            <p>
              To keep all 36 experiments free, this site may display third-party advertising (such as Adsterra or, in the future, Google AdSense). Third-party ad networks may use cookies, web beacons, or device identifiers to deliver and measure ads in accordance with their own privacy policies.
            </p>
            <h2 className="font-display text-lg font-bold text-[#111318] pt-2">3. Affiliate Links</h2>
            <p>
              Certain pages (including Build a Samsung Phone and Phone Drop Test) include clearly labeled outbound affiliate links. {AFFILIATE_CONFIG.disclosure}
            </p>
            <h2 className="font-display text-lg font-bold text-[#111318] pt-2">4. External Links</h2>
            <p>
              Some toys link out to external sites (such as Google Maps coordinates inside Wonders of Street View). We are not responsible for the privacy practices of external websites.
            </p>
          </>
        )}

        {page === 'terms' && (
          <>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111318]">Terms of Service</h1>
            <p className="text-xs font-mono text-slate-400">Last updated: December 2026</p>
            <p>
              By accessing {SITE_CONFIG.name}, you agree to use the interactive experiments for personal, non-commercial entertainment and educational purposes.
            </p>
            <h2 className="font-display text-lg font-bold text-[#111318] pt-2">Parody &amp; Trademark Disclaimer</h2>
            <p>
              Build a Samsung Phone, Phone Drop Test, Draw Logos From Memory, Earth Reviews, and satirical references to public companies, products, or people are fan-made parodies and simulations. All trademarks belong to their respective owners. Simulated prices, specs, impact calculations, and reviews are fictional and for entertainment only.
            </p>
            <h2 className="font-display text-lg font-bold text-[#111318] pt-2">Availability</h2>
            <p>
              All experiments are provided &ldquo;as is&rdquo; without warranties of any kind. Features and content may change or be updated over time.
            </p>
          </>
        )}

        {page === 'contact' && (
          <>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111318]">Contact</h1>
            <p>
              Found a bug, have an idea for a new mini-game, or want to suggest a funny new Samsung phone part?
            </p>
            {SITE_CONFIG.contactEmail ? (
              <p>
                Email us at{' '}
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-bold text-blue-700 hover:underline">
                  {SITE_CONFIG.contactEmail}
                </a>
                .
              </p>
            ) : (
              <p>
                Open an issue on our public repository:{' '}
                <a
                  href={`${SITE_CONFIG.githubUrl}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue-700 hover:underline"
                >
                  github.com/dajashan81cli/oddblox-fun/issues
                </a>
              </p>
            )}
          </>
        )}

        <div className="pt-4 border-t border-slate-100">
          <button
            onClick={onGoHome}
            className="px-4 py-2 rounded-xl bg-[#111318] text-white text-xs font-bold hover:opacity-90 transition"
          >
            ← Back to all 36 toys
          </button>
        </div>
      </div>
    </article>
  );
};
