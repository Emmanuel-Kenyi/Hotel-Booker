import { Hotel, LockKeyhole } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Auth() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const { register: field, handleSubmit } = useForm({ defaultValues: { email: 'customer@hotelbooker.test', password: 'Password123!', fullName: 'Amina Booker' } });

  async function onSubmit(values) {
    await (mode === 'login' ? login(values) : register(values));
    navigate('/dashboard');
  }

  return (
    <main className="container-page grid min-h-[calc(100vh-4rem)] place-items-center py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[.9fr_1fr]">
        <div className="relative hidden min-h-[560px] lg:block">
          <img className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85" alt="Resort lobby" />
          <div className="absolute inset-0 bg-slate-950/45" />
          <div className="absolute bottom-0 p-8 text-white">
            <Hotel size={34} />
            <h1 className="mt-4 text-4xl font-black">Manage every stay from one place.</h1>
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-10">
          <LockKeyhole className="mb-5 text-coral" size={30} />
          <h1 className="text-3xl font-black text-slate-950 dark:text-white">{mode === 'login' ? 'Sign in' : 'Create account'}</h1>
          <p className="mt-2 text-sm text-slate-500">Use the seeded preview accounts to review customer, hotel manager, and administrator workflows.</p>
          <div className="mt-7 grid gap-4">
            {mode === 'register' && <label className="text-sm font-semibold">Full name<input className="input mt-2" {...field('fullName')} /></label>}
            <label className="text-sm font-semibold">Email<input className="input mt-2" type="email" {...field('email')} /></label>
            <label className="text-sm font-semibold">Password<input className="input mt-2" type="password" {...field('password')} /></label>
            {mode === 'register' && (
              <label className="text-sm font-semibold">Account type<select className="input mt-2" {...field('role')}><option value="customer">Customer</option><option value="manager">Hotel manager</option></select></label>
            )}
          </div>
          <button className="btn-primary mt-6 w-full" type="submit">{mode === 'login' ? 'Sign in' : 'Create account'}</button>
          <button className="mt-4 text-sm font-bold text-coral" type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Create a new account' : 'Already have an account'}
          </button>
        </form>
      </div>
    </main>
  );
}
