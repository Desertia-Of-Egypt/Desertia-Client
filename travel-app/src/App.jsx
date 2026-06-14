import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LangProvider } from './context/LangContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import DesertDetail from './pages/DesertDetail';
import HiddenGems from './pages/HiddenGems';
import Stays from './pages/Stays';
import Experiences from './pages/Experiences';
import Payments from './pages/Payments';
import PlanTrip from './pages/PlanTrip';
import Notifications from './pages/Notifications';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/globals.css';

function LayoutWrapper() {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <BrowserRouter>
          <Routes>
            {/* Auth pages — standalone (no Navbar/Footer) */}
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />

            {/* Main app pages inside layout */}
            <Route element={<LayoutWrapper />}>
              <Route path="/"              element={<Home />} />
              <Route path="/explore"       element={<Explore />} />
              <Route path="/desert/:slug"  element={<DesertDetail />} />
              <Route path="/hidden-gems"   element={<HiddenGems />} />
              <Route path="/stays"         element={<Stays />} />
              <Route path="/experiences"   element={<Experiences />} />
              <Route path="/payments"      element={<Payments />} />
              <Route path="/plan-trip"     element={<PlanTrip />} />
              <Route path="/notifications" element={<Notifications />} />
              {/* Legacy */}
              <Route path="/destinations"  element={<Explore />} />
              <Route path="/about"         element={<PlanTrip />} />
              <Route path="/contact"       element={<PlanTrip />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LangProvider>
    </ThemeProvider>
  );
}
