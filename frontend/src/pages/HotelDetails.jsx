import { CalendarCheck, CheckCircle2, Mail, MapPinned, Phone, Star, Wifi } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getHotel } from '../api/client.js';

const formatUsd = (value) => `USD ${Number(value).toLocaleString()}`;

export default function HotelDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getHotel(id).then(setData);
  }, [id]);

  if (!data) return <main className="container-page py-16">Loading...</main>;
  const { hotel, reviews } = data;
  const gallery = [hotel.cover_image, ...(hotel.gallery || [])];
  const highlights = hotel.policies?.highlights || hotel.highlights || [];
  const contact = hotel.policies?.contact || hotel.contact || {};
  const tier = hotel.policies?.tierCategory || hotel.tier_category || hotel.hotel_type;

  return (
    <main className="container-page py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 font-semibold text-coral"><MapPinned size={18} /> {hotel.address}</p>
          <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white sm:text-5xl">{hotel.name}</h1>
          <p className="mt-2 font-bold text-slate-500 dark:text-slate-400">{tier}</p>
        </div>
        <div className="rounded-lg bg-gold/18 px-4 py-3 font-black text-amber-700 dark:text-amber-300">
          <Star size={18} className="inline" fill="currentColor" /> {hotel.review_score} - {hotel.review_count} reviews
        </div>
      </div>

      <section className="grid gap-3 md:grid-cols-[1.4fr_.8fr]">
        <img className="h-full min-h-80 w-full rounded-lg object-cover" src={gallery[0]} alt={hotel.name} />
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
          {gallery.slice(1, 3).map((image) => <img key={image} className="h-44 w-full rounded-lg object-cover md:h-full" src={image} alt="" />)}
        </div>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-8">
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="section-title">Hotel description</h2>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{hotel.description}</p>
            {highlights.length > 0 && (
              <div className="mt-6 grid gap-3 md:grid-cols-3">
                {highlights.map((highlight) => (
                  <div key={highlight} className="rounded-lg bg-slate-50 p-4 text-sm font-semibold leading-6 text-slate-700 dark:bg-slate-950 dark:text-slate-200">
                    <CheckCircle2 className="mb-2 text-lagoon" size={18} />
                    {highlight}
                  </div>
                ))}
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-2">
              {hotel.amenities?.map((amenity) => <span key={amenity} className="rounded-full bg-lagoon/10 px-3 py-2 text-sm font-semibold text-lagoon"><Wifi size={15} className="mr-1 inline" /> {amenity}</span>)}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="section-title">Available rooms</h2>
            <div className="mt-5 grid gap-4">
              {hotel.rooms?.map((room) => (
                <div key={room.id} className="grid gap-4 rounded-lg border border-slate-200 p-4 dark:border-slate-800 md:grid-cols-[160px_1fr_auto]">
                  <img className="h-36 w-full rounded-lg object-cover md:h-full" src={room.images?.[0]} alt={room.name} />
                  <div>
                    <Link to={`/rooms/${room.id}`} className="text-xl font-black text-slate-950 hover:text-coral dark:text-white">{room.name}</Link>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{room.description}</p>
                    <p className="mt-2 text-sm font-semibold text-slate-500">{room.size_sqm} sqm - {room.bed_type} - up to {room.max_guests} guests</p>
                  </div>
                  <div className="grid content-between justify-items-start md:justify-items-end">
                    <p className="text-2xl font-black text-slate-950 dark:text-white">{formatUsd(room.price_per_night)}</p>
                    <Link className="btn-primary" to={`/booking/${room.id}`} state={{ hotel, room }}>Book</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="section-title">Reviews</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {reviews.map((review) => (
                <div key={review.title} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
                  <p className="font-bold text-slate-950 dark:text-white">{review.title}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{review.body}</p>
                  <p className="mt-3 text-sm font-semibold text-coral">{review.full_name} - {review.rating}/5</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="h-max rounded-lg border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <CalendarCheck className="mb-4 text-coral" size={28} />
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Ready to stay here?</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Secure checkout supports card payments today, PayPal order creation, invoice generation, and mobile money readiness.</p>
          <Link className="btn-primary mt-5 w-full" to={`/booking/${hotel.rooms?.[0]?.id}`} state={{ hotel, room: hotel.rooms?.[0] }}>Book now</Link>
          <div className="mt-5 rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
            <p className="text-sm font-black text-slate-950 dark:text-white">Contact</p>
            <div className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
              <p className="flex gap-2"><Phone size={16} className="shrink-0 text-coral" /> {contact.phone || 'Contact property upon booking request'}</p>
              <p className="flex gap-2"><Mail size={16} className="shrink-0 text-coral" /> {contact.email || 'Contact property upon booking request'}</p>
              {contact.website && <p className="truncate font-semibold text-lagoon">{contact.website}</p>}
            </div>
          </div>
          <div className="mt-5 h-56 rounded-lg bg-slate-100 p-4 dark:bg-slate-950">
            <p className="text-sm font-bold text-slate-500">Location reference</p>
            <p className="mt-2 text-sm text-slate-500">{hotel.latitude || '4.8594'}, {hotel.longitude || '31.5713'}</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
