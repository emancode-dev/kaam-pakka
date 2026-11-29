import { useTranslation } from 'react-i18next';
import { EmptyState } from '../components/StateBanner';

export default function MyWork() {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-extrabold text-[#0A3D3D]">
          {t('pages.myWork.title')}
        </h1>
        <p className="text-base text-[#4B5563]">{t('pages.myWork.subtitle')}</p>
      </header>

      <EmptyState
        title={t('pages.myWork.title')}
        description={t('pages.myWork.empty')}
      />
    </div>
  );
}
