import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import MainPage from './pages/MainPage';
import User from './components/User/user';
import Resources from './components/Resources/resources';
import Mentorship from './components/Mentorship/mentorship';
import Analytics from './components/Analytics/analytics';
import Event from './components/Event/event';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route path="/admin" element={<MainPage />}>
          <Route path="user" element={<User />} />
          <Route path="resources" element={<Resources />} />
          <Route path="event" element={<Event />} />
          <Route path="mentorship" element={<Mentorship />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;
