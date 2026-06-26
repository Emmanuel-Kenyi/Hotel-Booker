import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="container-page grid min-h-[70vh] place-items-center py-12 text-center">
      <div>
        <p className="text-7xl font-black text-coral">404</p>
        <h1 className="mt-4 text-3xl font-black text-slate-950 dark:text-white">This stay is not available</h1>
        <p className="mt-3 text-slate-500">The page may have moved or the listing is no longer active.</p>
        <Link className="btn-primary mt-6" to="/search">Browse hotels</Link>
      </div>
    </main>
  );
}
