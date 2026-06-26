import { CreditCard, ReceiptText } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import { hotels } from '../data/mockData.js';

const formatUsd = (value) => `USD ${Number(value).toLocaleString()}`;

export default function Booking() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const hotel = state?.hotel || hotels[0];
  const room = state?.room || hotel.rooms[0];
  const [confirmed, setConfirmed] = useState(null);
  const { register, watch, handleSubmit } = useForm({
    defaultValues: { checkIn: new Date().toISOString().slice(0, 10), checkOut: new Date(Date.now() + 172800000).toISOString().slice(0, 10), guests: 2, promoCode: 'JUBA10' }
  });

  const values = watch();
  const totals = useMemo(() => {
    const nights = Math.max(1, Math.ceil((new Date(values.checkOut) - new Date(values.checkIn)) / 86400000));
    const subtotal = nights * Number(room.price_per_night);
    const discount = values.promoCode ? subtotal * 0.1 : 0;
    const taxes = subtotal * 0.12;
    const service = subtotal * 0.05;
    return { nights, subtotal, discount, taxes, service, total: subtotal + taxes + service - discount };
  }, [room.price_per_night, values]);

  async function onSubmit(form) {
    try {
      const { data } = await api.post('/bookings', { ...form, roomId: room.id });
      setConfirmed(data.booking);
      toast.success('Booking request confirmed');
    } catch {
      toast.error('Booking failed. Please confirm the backend is running and try again.');
    }
  }

  if (confirmed) {
    return (
      <main className="container-page grid min-h-[70vh] place-items-center py-12">
        <div className="max-w-xl rounded-lg border border-slate-200 bg-white p-8 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <ReceiptText className="mx-auto text-lagoon" size={42} />
          <h1 className="mt-4 text-3xl font-black text-slate-950 dark:text-white">Booking request confirmed</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Your stay at {hotel.name} has been recorded. Reference HB-{String(confirmed.id).slice(0, 8).toUpperCase()} is ready in your dashboard.</p>
          <button className="btn-primary mt-6" onClick={() => navigate('/dashboard')}>Open dashboard</button>
        </div>
      </main>
    );
  }

  return (
    <main className="container-page py-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <form onSubmit={handleSubmit(onSubmit)} className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="section-title">Complete your booking</h1>
          <p className="mt-2 text-slate-500">{hotel.name} - {room.name}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Check-in<input className="input mt-2" type="date" {...register('checkIn')} /></label>
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Check-out<input className="input mt-2" type="date" {...register('checkOut')} /></label>
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Guests<input className="input mt-2" min="1" max={room.max_guests} type="number" {...register('guests')} /></label>
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Promo code<input className="input mt-2" {...register('promoCode')} /></label>
          </div>
          <label className="mt-4 block text-sm font-semibold text-slate-600 dark:text-slate-300">Special requests<textarea className="input mt-2 min-h-28" {...register('specialRequests')} /></label>
          <div className="mt-6 rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
            <p className="mb-3 font-bold text-slate-950 dark:text-white">Settlement options</p>
            <div className="grid gap-3 md:grid-cols-3">
              {['Card integration', 'PayPal integration', 'Mobile money ready'].map((item) => <button key={item} type="button" className="btn-soft"><CreditCard size={16} /> {item}</button>)}
            </div>
          </div>
          <button className="btn-primary mt-6 w-full" type="submit">Confirm booking request</button>
        </form>
        <aside className="h-max rounded-lg border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
          <img className="mb-4 h-44 w-full rounded-lg object-cover" src={hotel.cover_image} alt={hotel.name} />
          <h2 className="text-xl font-black text-slate-950 dark:text-white">{room.name}</h2>
          <div className="mt-5 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            <p className="flex justify-between"><span>{totals.nights} nights</span><strong>{formatUsd(totals.subtotal)}</strong></p>
            <p className="flex justify-between"><span>Taxes</span><strong>{formatUsd(totals.taxes)}</strong></p>
            <p className="flex justify-between"><span>Service charge</span><strong>{formatUsd(totals.service)}</strong></p>
            <p className="flex justify-between text-lagoon"><span>Discount</span><strong>-{formatUsd(totals.discount)}</strong></p>
            <p className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-lg font-black text-slate-950 dark:border-slate-800 dark:text-white"><span>Total</span><strong>{formatUsd(totals.total)}</strong></p>
          </div>
        </aside>
      </div>
    </main>
  );
}
