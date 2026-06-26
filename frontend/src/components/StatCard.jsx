export default function StatCard({ icon: Icon, label, value, tone = 'coral' }) {
  const tones = {
    coral: 'bg-coral/12 text-coral',
    lagoon: 'bg-lagoon/12 text-lagoon',
    gold: 'bg-gold/20 text-amber-700',
    plum: 'bg-plum/12 text-plum'
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className={`mb-4 grid h-11 w-11 place-items-center rounded-lg ${tones[tone]}`}>
        <Icon size={20} />
      </div>
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-black text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}
