import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { sfx } from '../utils/audio';

const ARTIFACTS = [
  { year: '1989', title: 'First Web Proposal', emoji: '📄', desc: 'Tim Berners-Lee sketched "Information Management: A Proposal" — his boss wrote "Vague, but exciting."', hasSound: false },
  { year: '1991', title: 'First Website Ever', emoji: '🌐', desc: 'Plain black text on gray describing hyperlinks. Still online today at info.cern.ch!', hasSound: false },
  { year: '1995', title: '56k Dial-Up Modem', emoji: '📞', desc: 'Screeched like a robot arguing with a fax machine. Mom picking up the phone ended your download instantly.', hasSound: true },
  { year: '1996', title: 'Under Construction GIF', emoji: '🚧', desc: 'Every personal homepage proudly promised huge updates arriving "next week" since 1996.', hasSound: false },
  { year: '1997', title: 'Early Guestbooks', emoji: '✍️', desc: 'Signing strangers’ visitor counters felt like leaving a postcard in cyberspace.', hasSound: false },
  { year: '1999', title: 'Y2K Panic', emoji: '⏰', desc: 'Two-digit year fields sparked global worries that microwaves and banks would reset to 1900.', hasSound: false },
  { year: '2001', title: 'Desktop Skin Players', emoji: '🎵', desc: 'Custom metallic MP3 players with bouncy equalizer bars and llama slogans.', hasSound: false },
  { year: '2003', title: 'Profile Top 8 Drama', emoji: '👥', desc: 'Moving a friend from slot #3 to #7 sparked genuine cafeteria negotiations.', hasSound: false },
  { year: '2005', title: 'First Video Uploads', emoji: '📹', desc: 'Grainy 18-second clips about zoo elephants revolutionized global media.', hasSound: false },
  { year: '2007', title: 'Early Smartphone Era', emoji: '📱', desc: 'Pinch-to-zoom glass screens arrived; physical buttons began their slow nostalgic goodbye.', hasSound: false },
  { year: '2010', title: 'Rage & Nyan Memes', emoji: '🌈', desc: 'Pixelated cats with Pop-Tart bodies looped on millions of browser tabs.', hasSound: false },
  { year: '2013', title: 'Six-Second Loops', emoji: '🔁', desc: 'Short comedic loops laid the blueprint for every modern vertical video feed.', hasSound: false },
];

const InternetArtifacts: React.FC = () => {
  const [selected, setSelected] = useState(ARTIFACTS[2]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="font-display text-4xl font-bold">Internet Artifacts</h1>
        <p className="text-slate-600 text-sm mt-1">A pocket museum of nostalgic web milestones from 1989 to the smartphone era.</p>
      </div>

      {/* Featured Exhibit Plaque */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 shadow-2xl mb-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-28 h-28 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-6xl shrink-0">
          {selected.emoji}
        </div>
        <div className="flex-1 text-center sm:text-left">
          <div className="font-mono text-xs font-bold text-cyan-300">EXHIBIT • {selected.year}</div>
          <h2 className="font-display text-3xl font-bold mt-1">{selected.title}</h2>
          <p className="text-slate-200 text-sm sm:text-base mt-2">{selected.desc}</p>
          {selected.hasSound && (
            <button
              onClick={() => sfx.dialup()}
              className="mt-4 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 hover:bg-cyan-400"
            >
              <Volume2 className="w-4 h-4" /> Play Real Dial-Up Handshake Synth
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {ARTIFACTS.map((a) => (
          <button
            key={a.title}
            onClick={() => {
              setSelected(a);
              if (a.hasSound) sfx.dialup();
              else sfx.click();
            }}
            className={`p-4 rounded-2xl border-2 text-left transition ${
              selected.title === a.title
                ? 'border-blue-600 bg-blue-50'
                : 'border-slate-200 bg-white hover:border-slate-400'
            }`}
          >
            <div className="text-3xl mb-2">{a.emoji}</div>
            <div className="font-mono text-[11px] font-bold text-blue-700">{a.year}</div>
            <div className="font-bold text-xs leading-snug mt-0.5">{a.title}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default InternetArtifacts;
