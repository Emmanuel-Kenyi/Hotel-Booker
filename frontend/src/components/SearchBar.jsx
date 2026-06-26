import { CalendarDays, MapPin, Search, Users } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

export default function SearchBar({ compact = false }) {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      destination: '',
      checkIn: new Date().toISOString().slice(0, 10),
      checkOut: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
      guests: 2
    }
  });

  function onSubmit(values) {
    const params = new URLSearchParams(values);
    navigate(`/search?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`glass grid gap-3 rounded-xl p-3 ${compact ? 'lg:grid-cols-5' : 'lg:grid-cols-[1.5fr_1fr_1fr_.8fr_auto]'}`}>
      <label className="relative">
        <MapPin className="pointer-events-none absolute left-3 top-3.5 text-slate-400" size={18} />
        <input className="input pl-10" placeholder="Destination" {...register('destination')} />
      </label>
      <label className="relative">
        <CalendarDays className="pointer-events-none absolute left-3 top-3.5 text-slate-400" size={18} />
        <input className="input pl-10" type="date" {...register('checkIn')} />
      </label>
      <label className="relative">
        <CalendarDays className="pointer-events-none absolute left-3 top-3.5 text-slate-400" size={18} />
        <input className="input pl-10" type="date" {...register('checkOut')} />
      </label>
      <label className="relative">
        <Users className="pointer-events-none absolute left-3 top-3.5 text-slate-400" size={18} />
        <input className="input pl-10" min="1" type="number" {...register('guests')} />
      </label>
      <button className="btn-primary" type="submit"><Search size={18} /> Search</button>
    </form>
  );
}
