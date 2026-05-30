import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import EventPage from './pages/EventPage'
import LobbyPage from './pages/LobbyPage'
import WaitingRoomPage from './pages/WaitingRoomPage'
import QueuePage from './pages/QueuePage'
import SeatsPage from './pages/SeatsPage'
import CaptchaPage from './pages/CaptchaPage'
import SecuringPage from './pages/SecuringPage'
import ConfirmationPage from './pages/ConfirmationPage'
import PaymentPage from './pages/PaymentPage'
import FinishPage from './pages/FinishPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/event" element={<EventPage />} />
      <Route path="/lobby" element={<LobbyPage />} />
      <Route path="/waiting-room" element={<WaitingRoomPage />} />
      <Route path="/queue" element={<QueuePage />} />
      <Route path="/seats" element={<SeatsPage />} />
      <Route path="/captcha" element={<CaptchaPage />} />
      <Route path="/securing" element={<SecuringPage />} />
      <Route path="/confirmation" element={<ConfirmationPage />} />
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="/finish" element={<FinishPage />} />
    </Routes>
  )
}
