import { Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import TopBar from './TopBar';
import BottomNav from './BottomNav';

const ROUTE_READ_KEYS = {
  '/': 'pages.home.readSummary',
  '/jobs': 'pages.jobs.readSummary',
  '/my-work': 'pages.myWork.readSummary',
  '/khata': 'pages.khata.readSummary',
  '/profile': 'pages.profile.readSummary',
};

export default function Layout() {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  const readKey = ROUTE_READ_KEYS[pathname] || 'pages.home.readSummary';

  return (
    <div className="min-h-dvh bg-[#FFF8EC] text-[#1B1F22] flex flex-col">
      <TopBar readText={t(readKey)} />
      <main className="flex-1 w-full max-w-md mx-auto px-4 pt-4 pb-24">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
