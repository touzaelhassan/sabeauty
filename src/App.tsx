import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import AdminLayout from './components/admin/AdminLayout'
import Layout from './components/Layout'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminReservationsPage from './pages/admin/AdminReservationsPage'
import BookPage from './pages/BookPage'
import HomePage from './pages/HomePage'
import ThankYouPage from './pages/ThankYouPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dahsboadr" replace />} />
          <Route path="dahsboadr" element={<AdminDashboardPage />} />
          <Route path="reservations" element={<AdminReservationsPage />} />
          <Route path="*" element={<Navigate to="/admin/dahsboadr" replace />} />
        </Route>

        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
