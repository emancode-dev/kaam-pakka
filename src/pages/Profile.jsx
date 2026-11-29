import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { isSupabaseConfigured } from '../lib/supabase';

export default function Profile() {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-extrabold text-[#0A3D3D]">
          {t('pages.profile.title')}
        </h1>
        <p className="text-base text-[#4B5563]">{t('pages.profile.subtitle')}</p>
      </header>

      <div className="truck-art-card rounded-2xl p-5 space-y-4">
        {!isSupabaseConfigured && (
          <p className="rounded-xl bg-[#FEF3C7] text-[#B45309] border border-[#F4A900] px-4 py-3 text-sm font-semibold">
            {t('app.supabasePending')}
          </p>
        )}

        <Link
          to="/login"
          className="tap-target w-full px-5 py-3.5 rounded-2xl bg-[#0F5C5C] text-white font-extrabold text-base flex items-center justify-center border-2 border-[#F4A900] hover:bg-[#0A3D3D]"
        >
          {t('pages.profile.goToLogin')}
        </Link>
      </div>
    </div>
  );
}
