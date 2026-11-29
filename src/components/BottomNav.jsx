import { NavLink } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  HomeIcon,
  JobsIcon,
  MyWorkIcon,
  KhataIcon,
  ProfileIcon,
} from './Icons';

const NAV_ITEMS = [
  { to: '/', labelKey: 'nav.home', Icon: HomeIcon, end: true },
  { to: '/jobs', labelKey: 'nav.jobs', Icon: JobsIcon },
  { to: '/my-work', labelKey: 'nav.myWork', Icon: MyWorkIcon },
  { to: '/khata', labelKey: 'nav.khata', Icon: KhataIcon },
  { to: '/profile', labelKey: 'nav.profile', Icon: ProfileIcon },
];

export default function BottomNav() {
  const { t } = useTranslation();

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 inset-x-0 z-30 bg-[#0A3D3D] border-t-4 border-[#F4A900] shadow-lg"
    >
      <div className="max-w-md mx-auto grid grid-cols-5">
        {NAV_ITEMS.map(({ to, labelKey, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `min-h-[64px] py-1.5 px-1 flex flex-col items-center justify-center gap-0.5 text-center transition-colors ${
                isActive
                  ? 'bg-[#0F5C5C] text-[#F4A900] font-extrabold border-b-4 border-[#D9381E]'
                  : 'text-[#FFF8EC] hover:bg-white/10 font-semibold'
              }`
            }
          >
            <Icon className="w-6 h-6 shrink-0" />
            <span className="text-[12px] leading-tight truncate max-w-full">
              {t(labelKey)}
            </span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
