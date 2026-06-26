import { SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchHotels } from '../api/client.js';
import HotelCard from '../components/HotelCard.jsx';
import SearchBar from '../components/SearchBar.jsx';

const amenities = ['Breakfast', 'Free cancellation', 'Parking', 'Pool', 'WiFi', 'Air conditioning', 'Gym', 'Spa', 'Restaurant', 'Airport shuttle', 'Business center'];
const tiers = ['Luxury & Five-Star', 'Premium & Business', 'Resort & Unique Stays'];

export default function Search() {
  const [params] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [selected, setSelected] = useState([]);
  const [tier, setTier] = useState('');
  const destination = params.get('destination') || '';

  useEffect(() => {
    searchHotels({ destination, amenities: selected.join(','), sort: params.get('sort') || 'rating' }).then((items) => {
      setHotels(tier ? items.filter((hotel) => (hotel.policies?.tierCategory || hotel.tier_category) === tier) : items);
    });
  }, [destination, params, selected, tier]);

  const filters = useMemo(() => amenities.map((item) => ({ item, active: selected.includes(item) })), [selected]);

  return (
    <main className="container-page py-8">
      <SearchBar compact />
      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="h-max rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal className="text-coral" size={20} />
            <h2 className="font-black text-slate-950 dark:text-white">Advanced filters</h2>
          </div>
          <div className="grid gap-4">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Price range<input className="input mt-2" placeholder="USD 50 - 400" /></label>
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Rating<select className="input mt-2"><option>4 stars and up</option><option>5 stars only</option></select></label>
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Property tier<select className="input mt-2" value={tier} onChange={(event) => setTier(event.target.value)}><option value="">Any tier</option>{tiers.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Room type<select className="input mt-2"><option>Any</option><option>Suite</option><option>Business</option><option>Unique stay</option></select></label>
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Sort by<select className="input mt-2"><option>Rating</option><option>Price</option><option>Popularity</option><option>Newest</option><option>Distance</option></select></label>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {filters.map(({ item, active }) => (
              <button key={item} className={`rounded-full border px-3 py-2 text-xs font-bold ${active ? 'border-coral bg-coral text-white' : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'}`} onClick={() => setSelected((list) => active ? list.filter((x) => x !== item) : [...list, item])}>
                {item}
              </button>
            ))}
          </div>
        </aside>
        <section>
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="font-bold text-coral">{hotels.length} stays found</p>
              <h1 className="section-title">{destination ? `Hotels in ${destination}` : 'Browse Juba hotels'}</h1>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {hotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)}
          </div>
        </section>
      </div>
    </main>
  );
}
