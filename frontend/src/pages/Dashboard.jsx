import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js';
import { BedDouble, Bell, CalendarCheck, CreditCard, DollarSign, Hotel, MessageSquare, Star, Users } from 'lucide-react';
import { Bar, Line } from 'react-chartjs-2';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend);

const chartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    { label: 'Revenue', data: [12000, 19000, 16000, 24000, 27000, 33000], backgroundColor: '#ef6f61', borderColor: '#ef6f61' },
    { label: 'Bookings', data: [45, 63, 54, 71, 88, 103], backgroundColor: '#0f766e', borderColor: '#0f766e' }
  ]
};

function CustomerDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={CalendarCheck} label="Upcoming bookings" value="3" />
        <StatCard icon={Star} label="Favorite hotels" value="12" tone="gold" />
        <StatCard icon={CreditCard} label="Payment history" value="USD 559" tone="lagoon" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_.8fr]">
        <Panel title="Bookings">
          {['Radisson Blu Hotel, Juba', 'The Pyramid Continental Hotel', 'Royal Palace Hotel'].map((item, index) => (
            <Row key={item} title={item} detail={index === 0 ? 'Upcoming · confirmed' : 'Past stay · invoice ready'} />
          ))}
        </Panel>
        <Panel title="Notifications and messages">
          <Row title="Payment success" detail="Receipt sent to your email" />
          <Row title="Hotel message" detail="Early check-in request received" />
          <Row title="Saved search" detail="Juba luxury hotels under USD 87" />
        </Panel>
      </div>
    </div>
  );
}

function ManagerDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={DollarSign} label="Revenue" value="USD 14.6K" />
        <StatCard icon={BedDouble} label="Occupancy" value="78%" tone="lagoon" />
        <StatCard icon={CalendarCheck} label="Today's arrivals" value="14" tone="gold" />
        <StatCard icon={Hotel} label="Rooms available" value="32" tone="plum" />
      </div>
      <Panel title="Hotel performance">
        <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
      </Panel>
      <Panel title="Recent bookings">
        {['Amina Booker · Radisson Blu Hotel, Juba', 'Sara A. · Acacia Village', 'Omar K. · AFEX Rivercamp'].map((item) => <Row key={item} title={item} detail="Confirm, reject, message, or adjust room allocation" />)}
      </Panel>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={Users} label="Users" value="18,420" />
        <StatCard icon={Hotel} label="Hotels" value="1,284" tone="lagoon" />
        <StatCard icon={CalendarCheck} label="Bookings" value="42,910" tone="gold" />
        <StatCard icon={DollarSign} label="Revenue" value="USD 3.7M" tone="plum" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_.8fr]">
        <Panel title="Growth analytics">
          <Line data={chartData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
        </Panel>
        <Panel title="Admin controls">
          {['Manage users and suspensions', 'Moderate reviews and reports', 'Configure commissions and advertisements', 'Export revenue and occupancy reports'].map((item) => <Row key={item} title={item} detail="Available to administrator role" />)}
        </Panel>
      </div>
    </div>
  );
}

function Panel({ title, children }) {
  return <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><h2 className="mb-4 text-xl font-black text-slate-950 dark:text-white">{title}</h2>{children}</section>;
}

function Row({ title, detail }) {
  return <div className="flex items-center justify-between gap-4 border-t border-slate-100 py-4 first:border-t-0 dark:border-slate-800"><div><p className="font-bold text-slate-950 dark:text-white">{title}</p><p className="text-sm text-slate-500">{detail}</p></div><button className="btn-soft">Open</button></div>;
}

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <main className="container-page py-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-bold text-coral">Dashboard</p>
          <h1 className="section-title">Welcome, {user?.fullName || user?.email}</h1>
        </div>
        <div className="flex gap-2">
          <Link className="btn-soft" to="/wishlist"><Bell size={16} /> Notifications</Link>
          <Link className="btn-soft" to="/search"><MessageSquare size={16} /> Messages</Link>
        </div>
      </div>
      {user?.role === 'admin' ? <AdminDashboard /> : user?.role === 'manager' ? <ManagerDashboard /> : <CustomerDashboard />}
    </main>
  );
}
