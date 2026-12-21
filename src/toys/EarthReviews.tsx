import React, { useState } from 'react';
import { ThumbsUp } from 'lucide-react';
import { loadStorage, saveStorage } from '../utils/storage';
import { sfx } from '../utils/audio';

interface Review {
  id: string;
  author: string;
  species: string;
  stars: number;
  text: string;
  votes: number;
}

const DEFAULT_REVIEWS: Review[] = [
  { id: 'r1', author: 'Zorg-99', species: 'Alien Tourist', stars: 4, text: 'Gorgeous oceans and pizza. Subtracted 1 star for the baffling lack of universal phone chargers and humidity in August.', votes: 412 },
  { id: 'r2', author: 'Barnaby', species: 'Pigeon', stars: 5, text: 'Unlimited discarded french fries. Statues placed specifically for strategic loafing. 10/10 would coo again.', votes: 289 },
  { id: 'r3', author: 'Whiskers', species: 'House Cat', stars: 3, text: 'Gravity works TOO well when I push cups off tables. Warm laptops redeem the planet slightly.', votes: 530 },
  { id: 'r4', author: 'Dave_2026', species: 'Human', stars: 4, text: 'Great graphics, smooth sunset lighting, way too many subscription pop-ups in the mid-game.', votes: 194 },
  { id: 'r5', author: 'Chronos', species: 'Time Traveler', stars: 2, text: 'Visited during the dinosaurs — wildly loud. Returned for Wi-Fi — still waiting for my printer to connect.', votes: 378 },
];

const EarthReviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(() => loadStorage('earth_reviews', DEFAULT_REVIEWS));
  const [author, setAuthor] = useState('');
  const [species, setSpecies] = useState('Human');
  const [stars, setStars] = useState(5);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('All');

  const avg = (reviews.reduce((s, r) => s + r.stars, 0) / Math.max(1, reviews.length)).toFixed(1);

  const post = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const next: Review[] = [
      { id: `u-${Date.now()}`, author: author.trim() || 'Anonymous Being', species, stars, text: text.trim(), votes: 1 },
      ...reviews,
    ];
    setReviews(next);
    saveStorage('earth_reviews', next);
    setAuthor('');
    setText('');
    sfx.success();
  };

  const upvote = (id: string) => {
    const next = reviews.map((r) => (r.id === id ? { ...r, votes: r.votes + 1 } : r));
    setReviews(next);
    saveStorage('earth_reviews', next);
    sfx.pop();
  };

  const shown = filter === 'All' ? reviews : reviews.filter((r) => r.species === filter);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-sky-600 to-emerald-600 text-white rounded-3xl p-6 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <span className="text-6xl">🌍</span>
          <div>
            <h1 className="font-display text-3xl font-bold">Planet Earth</h1>
            <p className="text-sky-100 text-xs">3rd Rock from the Sun • Mildly recommended</p>
          </div>
        </div>
        <div className="text-center sm:text-right">
          <div className="font-mono text-4xl font-extrabold">{avg} ★</div>
          <div className="text-xs text-sky-100">{reviews.length} cosmic reviews</div>
        </div>
      </div>

      <form onSubmit={post} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm mb-6 space-y-3">
        <div className="font-display font-bold text-base">Leave Your Review</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Your name" className="px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none" />
          <select value={species} onChange={(e) => setSpecies(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            {['Human', 'Alien Tourist', 'Pigeon', 'House Cat', 'Time Traveler'].map((sp) => <option key={sp}>{sp}</option>)}
          </select>
          <select value={stars} onChange={(e) => setStars(Number(e.target.value))} className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white">
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'⭐'.repeat(n)} ({n}/5)</option>)}
          </select>
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} placeholder="How's the weather, gravity, and Wi-Fi?" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none" />
        <button type="submit" className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs">
          Post Review
        </button>
      </form>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {['All', 'Human', 'Alien Tourist', 'Pigeon', 'House Cat', 'Time Traveler'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full text-xs font-bold ${filter === f ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {shown.map((r) => (
          <div key={r.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-bold text-sm">{r.author}</span>
                <span className="ml-2 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">{r.species}</span>
              </div>
              <span className="text-sm">{'⭐'.repeat(r.stars)}</span>
            </div>
            <p className="text-sm text-slate-700 mt-2">{r.text}</p>
            <button onClick={() => upvote(r.id)} className="mt-3 text-xs font-bold text-slate-500 hover:text-sky-700 inline-flex items-center gap-1">
              <ThumbsUp className="w-3.5 h-3.5" /> Helpful ({r.votes})
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EarthReviews;
