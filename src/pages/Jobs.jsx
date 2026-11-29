import { useTranslation } from 'react-i18next';
import { EmptyState } from '../components/StateBanner';

export default function Jobs() {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-extrabold text-[#0A3D3D]">
          {t('pages.jobs.title')}
        </h1>
        <p className="text-base text-[#4B5563]">{t('pages.jobs.subtitle')}</p>
      </header>

      <EmptyState
        title={t('pages.jobs.title')}
        description={t('pages.jobs.empty')}
      />
    </div>
  );
}
