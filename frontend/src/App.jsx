import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Auth from './pages/Auth.jsx';
import Booking from './pages/Booking.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Home from './pages/Home.jsx';
import HotelDetails from './pages/HotelDetails.jsx';
import NotFound from './pages/NotFound.jsx';
import RoomDetails from './pages/RoomDetails.jsx';
import Search from './pages/Search.jsx';
import Wishlist from './pages/Wishlist.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<Search />} />
        <Route path="hotels/:id" element={<HotelDetails />} />
        <Route path="rooms/:roomId" element={<RoomDetails />} />
        <Route path="booking/:roomId" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
        <Route path="login" element={<Auth />} />
        <Route path="wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
        <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
