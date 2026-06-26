import { Heart, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const formatUsd = (value) => `USD ${Number(value).toLocaleString()}`;

export default function HotelCard({ hotel }) {
  const tier = hotel.policies?.tierCategory || hotel.tier_category || hotel.hotel_type;

  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img className="h-full w-full object-cover" src={hotel.cover_image} alt={hotel.name} loading="lazy" />
        <button className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-coral shadow" aria-label="Save hotel">
          <Heart size={18} />
        </button>
      </div>
      <div className="grid gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">{hotel.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400"><MapPin size={15} /> {hotel.city}, {hotel.country}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-normal text-coral">{tier}</p>
          </div>
          <span className="flex items-center gap-1 rounded-lg bg-gold/18 px-2 py-1 text-sm font-bold text-amber-700 dark:text-amber-300">
            <Star size={15} fill="currentColor" /> {hotel.star_rating}
          </span>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{hotel.description}</p>
        <div className="flex flex-wrap gap-2">
          {hotel.amenities?.slice(0, 4).map((amenity) => (
            <span key={amenity} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{amenity}</span>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
          <p className="text-sm text-slate-500"><span className="text-xl font-black text-slate-950 dark:text-white">{formatUsd(hotel.base_price)}</span> / night</p>
          <Link className="btn-primary px-4 py-2" to={`/hotels/${hotel.id}`}>View</Link>
        </div>
      </div>
    </article>
  );
}
