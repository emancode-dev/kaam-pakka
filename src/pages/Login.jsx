import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import TopBar from '../components/TopBar';

export default function Login() {
  const { t } = useTranslation();
  const [isAdult, setIsAdult] = useState(false);

  return (
    <div className="min-h-dvh bg-[#FFF8EC] text-[#1B1F22] flex flex-col">
      <TopBar readText={t('pages.login.readSummary')} />

      <main className="flex-1 w-full max-w-md mx-auto px-4 py-6 space-y-5">
        <header className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[#0A3D3D]">
            {t('pages.login.title')}
          </h1>
          <p className="text-base text-[#4B5563]">{t('pages.login.subtitle')}</p>
        </header>

        <section className="truck-art-card rounded-2xl p-5 space-y-4">
          <label className="tap-target flex items-center gap-3 p-3 rounded-xl bg-[#FFF1C2] border-2 border-[#F4A900] cursor-pointer">
            <input
              type="checkbox"
              checked={isAdult}
              onChange={(event) => setIsAdult(event.target.checked)}
              className="w-6 h-6 accent-[#0F5C5C] shrink-0"
            />
            <span className="text-base font-bold text-[#0A3D3D]">
              {t('pages.login.ageConfirm')}
            </span>
          </label>

          <p className="text-base text-[#4B5563]">
            {t('pages.login.placeholderNote')}
          </p>

          <Link
            to="/"
            className="tap-target w-full px-5 py-3.5 rounded-2xl bg-[#0F5C5C] text-white font-extrabold text-base flex items-center justify-center hover:bg-[#0A3D3D]"
          >
            {t('pages.login.backHome')}
          </Link>
        </section>
      </main>
    </div>
  );
}
