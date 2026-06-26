import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, BarChart3, Globe2, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDestinations, getFeaturedHotels } from '../api/client.js';
import HotelCard from '../components/HotelCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { reviews } from '../data/mockData.js';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    getFeaturedHotels().then(setFeatured);
    getDestinations().then(setPlaces);
  }, []);

  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85" alt="Premium resort pool at sunset" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/78 via-slate-950/44 to-coral/20" />
        </div>
        <div className="container-page relative grid min-h-[calc(100vh-4rem)] content-center pb-20 pt-16">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl text-white">
            <p className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">South Sudan stays in Juba only</p>
            <h1 className="text-4xl font-black tracking-normal sm:text-6xl lg:text-7xl">Hotel Booker</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/86">A focused booking platform for Juba hotels, business travelers, NGO teams, visiting delegations, families, and long-stay guests.</p>
          </motion.div>
          <div className="mt-10 max-w-6xl">
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="container-page -mt-12 relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Verified Juba stays', ShieldCheck],
          ['Booking requests', BadgeCheck],
          ['USD pricing', Globe2],
          ['Hotel partner tools', Sparkles]
        ].map(([label, Icon]) => (
          <div key={label} className="glass rounded-lg p-5">
            <Icon className="mb-3 text-coral" size={24} />
            <p className="font-bold text-slate-950 dark:text-white">{label}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Built for secure, practical travel planning in Juba.</p>
          </div>
        ))}
      </section>

      <section className="container-page py-16">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="font-bold text-coral">Juba coverage</p>
            <h2 className="section-title">Hotels travelers are comparing now</h2>
          </div>
          <Link className="btn-soft" to="/search">Explore <ArrowRight size={16} /></Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {places.map((place) => (
            <Link to={`/search?destination=${place.name}`} key={place.name} className="group relative min-h-72 overflow-hidden rounded-lg">
              <img className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" src={place.image_url} alt={place.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
              <div className="absolute bottom-0 p-5 text-white">
                <h3 className="text-2xl font-black">{place.name}</h3>
                <p>{place.country} - {place.hotel_count} Juba hotels from USD {Number(place.starting_price).toLocaleString()}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-slate-950">
        <div className="container-page">
          <div className="mb-7">
            <p className="font-bold text-coral">Featured hotels</p>
            <h2 className="section-title">Luxury, business, and unique stays in Juba</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)}
          </div>
        </div>
      </section>

      <section className="container-page grid gap-8 py-16 lg:grid-cols-[1fr_.8fr]">
        <div className="rounded-lg bg-slate-950 p-8 text-white">
          <p className="font-bold text-gold">For hotel managers</p>
          <h2 className="mt-2 text-3xl font-black">A direct Juba booking channel built around local hotel operations.</h2>
          <p className="mt-4 text-slate-300">Showcase rooms, contacts, business facilities, offers, booking requests, revenue dashboards, and guest communication without losing control of your property profile.</p>
          <Link className="btn-primary mt-6 bg-white text-slate-950 hover:bg-slate-200" to="/dashboard"><BarChart3 size={18} /> View manager tools</Link>
        </div>
        <div className="grid gap-4">
          {reviews.map((review) => (
            <div key={review.title} className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-bold text-slate-950 dark:text-white">{review.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{review.body}</p>
              <p className="mt-3 text-sm font-semibold text-coral">{review.full_name} - {review.rating}/5</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
        <div className="container-page grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-xl font-black text-slate-950 dark:text-white">Hotel Booker</p>
            <p className="mt-2 text-sm text-slate-500">A focused booking and hotel management platform for Juba.</p>
          </div>
          <div className="grid gap-2 text-sm text-slate-500">
            <Link to="/search">Advanced search</Link>
            <Link to="/dashboard">Dashboards</Link>
            <Link to="/wishlist">Wishlist</Link>
          </div>
          <form className="flex gap-2">
            <input className="input" placeholder="Email for travel offers" />
            <button className="btn-primary" type="button">Join</button>
          </form>
        </div>
      </footer>
    </main>
  );
}
