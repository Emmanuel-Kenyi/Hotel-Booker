import { GitCompare, Share2, Trash2 } from 'lucide-react';
import HotelCard from '../components/HotelCard.jsx';
import { hotels } from '../data/mockData.js';

export default function Wishlist() {
  return (
    <main className="container-page py-8">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="font-bold text-coral">Wishlist</p>
          <h1 className="section-title">Saved hotels and comparisons</h1>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button className="btn-soft"><Share2 size={16} /> Share</button>
          <button className="btn-soft"><GitCompare size={16} /> Compare</button>
          <button className="btn-soft"><Trash2 size={16} /> Clear</button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {hotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)}
      </div>
    </main>
  );
}
