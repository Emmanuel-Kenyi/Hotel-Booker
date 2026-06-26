import { ArrowLeft, BedDouble, Maximize2, Users } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { hotels } from '../data/mockData.js';

const formatUsd = (value) => `USD ${Number(value).toLocaleString()}`;

export default function RoomDetails() {
  const { roomId } = useParams();
  const hotel = hotels.find((item) => item.rooms.some((room) => room.id === roomId)) || hotels[0];
  const room = hotel.rooms.find((item) => item.id === roomId) || hotel.rooms[0];

  return (
    <main className="container-page py-8">
      <Link className="btn-soft mb-6" to={`/hotels/${hotel.id}`}><ArrowLeft size={16} /> Back to hotel</Link>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <section>
          <img className="h-[420px] w-full rounded-lg object-cover" src={room.images?.[0]} alt={room.name} />
          <h1 className="mt-6 text-4xl font-black text-slate-950 dark:text-white">{room.name}</h1>
          <p className="mt-3 leading-8 text-slate-600 dark:text-slate-300">{room.description}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Info icon={Maximize2} label={`${room.size_sqm} sqm`} />
            <Info icon={BedDouble} label={room.bed_type} />
            <Info icon={Users} label={`Up to ${room.max_guests} guests`} />
          </div>
          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-black text-slate-950 dark:text-white">Facilities</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {room.facilities.map((item) => <span key={item} className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item}</span>)}
            </div>
          </div>
        </section>
        <aside className="h-max rounded-lg border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">{hotel.name}</p>
          <p className="mt-1 text-3xl font-black text-slate-950 dark:text-white">{formatUsd(room.price_per_night)}<span className="text-sm font-semibold text-slate-500"> / night</span></p>
          <div className="my-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-950">Availability calendar ready for live inventory and manager-controlled room blocks.</div>
          <Link className="btn-primary w-full" to={`/booking/${room.id}`} state={{ hotel, room }}>Book room</Link>
        </aside>
      </div>
    </main>
  );
}

function Info({ icon: Icon, label }) {
  return <div className="rounded-lg border border-slate-200 bg-white p-4 font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"><Icon className="mb-3 text-coral" size={22} /> {label}</div>;
}
