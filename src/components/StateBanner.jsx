import { useTranslation } from 'react-i18next';

export function LoadingState({ message }) {
  const { t } = useTranslation();
  return (
    <div
      role="status"
      aria-live="polite"
      className="truck-art-card rounded-2xl p-5 flex items-center gap-4 bg-white"
    >
      <span
        className="w-7 h-7 rounded-full border-4 border-[#F4A900] border-t-[#0F5C5C] animate-spin shrink-0"
        aria-hidden="true"
      />
      <p className="text-base font-semibold text-[#1B1F22]">
        {message || t('app.loading')}
      </p>
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  const { t } = useTranslation();
  return (
    <div className="truck-art-card rounded-2xl p-6 text-center bg-[#FFFDF7]">
      <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-[#FFF1C2] border-2 border-[#F4A900] flex items-center justify-center text-2xl font-bold text-[#0F5C5C]">
        !
      </div>
      <h2 className="text-xl font-bold text-[#0A3D3D] mb-2">
        {title || t('app.emptyTitle')}
      </h2>
      {description && (
        <p className="text-base text-[#4B5563] mb-4">{description}</p>
      )}
      {action}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  const { t } = useTranslation();
  return (
    <div
      role="alert"
      className="rounded-2xl p-5 bg-[#FEE2E2] border-2 border-[#D9381E] text-[#1B1F22]"
    >
      <h2 className="text-xl font-bold text-[#B91C1C] mb-1">
        {t('app.errorTitle')}
      </h2>
      <p className="text-base mb-4">{message || t('app.errorMessage')}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="tap-target px-5 py-3 rounded-xl bg-[#D9381E] text-white font-bold text-base cursor-pointer hover:bg-[#b52c16]"
        >
          {t('app.retry')}
        </button>
      )}
    </div>
  );
}
