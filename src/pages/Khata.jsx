import { useTranslation } from 'react-i18next';
import { EmptyState } from '../components/StateBanner';

export default function Khata() {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-extrabold text-[#0A3D3D]">
          {t('pages.khata.title')}
        </h1>
        <p className="text-base text-[#4B5563]">{t('pages.khata.subtitle')}</p>
      </header>

      {/* Status color legend */}
      <div className="grid grid-cols-3 gap-2 text-center text-sm font-bold">
        <div className="rounded-xl px-2 py-2.5 bg-[#DCFCE7] text-[#15803D] border border-[#15803D]/30">
          {t('status.good')}
        </div>
        <div className="rounded-xl px-2 py-2.5 bg-[#FEF3C7] text-[#B45309] border border-[#B45309]/30">
          {t('status.dueSoon')}
        </div>
        <div className="rounded-xl px-2 py-2.5 bg-[#FEE2E2] text-[#B91C1C] border border-[#B91C1C]/30">
          {t('status.overdue')}
        </div>
      </div>

      <EmptyState
        title={t('pages.khata.title')}
        description={t('pages.khata.empty')}
      />
    </div>
  );
}
