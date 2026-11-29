import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import CategoryTile from '../components/CategoryTile';
import { PlusCircleIcon, SearchIcon } from '../components/Icons';

const WORK_CATEGORIES = [
  { id: 'maid', accentBg: 'bg-[#FFF1C2]' },
  { id: 'cook', accentBg: 'bg-[#FEE2E2]' },
  { id: 'babysitter', accentBg: 'bg-[#DCFCE7]' },
  { id: 'tutor', accentBg: 'bg-[#FFF1C2]' },
  { id: 'driver', accentBg: 'bg-[#DCFCE7]' },
  { id: 'rider', accentBg: 'bg-[#FEE2E2]' },
  { id: 'mistri', accentBg: 'bg-[#FFF1C2]' },
  { id: 'labourer', accentBg: 'bg-[#FEE2E2]' },
];

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="space-y-5">
      {/* Truck-art hero card */}
      <section className="rounded-3xl overflow-hidden border-2 border-[#0F5C5C] bg-[#0F5C5C] text-white shadow-md">
        <div className="truck-art-diamond-border h-4" aria-hidden="true" />
        <div className="p-5 space-y-3">
          <h1 className="text-2xl font-extrabold text-[#F4A900]">
            {t('pages.home.title')}
          </h1>
          <p className="text-base text-[#FFF8EC] leading-relaxed">
            {t('pages.home.subtitle')}
          </p>
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 pt-1">
            <Link
              to="/jobs?action=post"
              className="tap-target px-4 py-3 rounded-2xl bg-[#F4A900] text-[#0A3D3D] font-extrabold text-base flex items-center justify-center gap-2 border-2 border-[#FFF8EC] hover:bg-[#eab308]"
            >
              <PlusCircleIcon className="w-6 h-6 shrink-0" />
              <span>{t('pages.home.postJob')}</span>
            </Link>
            <Link
              to="/jobs"
              className="tap-target px-4 py-3 rounded-2xl bg-[#D9381E] text-white font-extrabold text-base flex items-center justify-center gap-2 border-2 border-[#FFF8EC] hover:bg-[#b82d16]"
            >
              <SearchIcon className="w-6 h-6 shrink-0" />
              <span>{t('pages.home.findWork')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Big picture category tiles */}
      <section aria-labelledby="categories-heading" className="space-y-3">
        <h2
          id="categories-heading"
          className="text-xl font-extrabold text-[#0A3D3D]"
        >
          {t('categories.title')}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {WORK_CATEGORIES.map((category) => (
            <CategoryTile
              key={category.id}
              id={category.id}
              accentBg={category.accentBg}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
