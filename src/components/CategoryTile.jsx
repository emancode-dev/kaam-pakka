import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { CategoryIcon } from './Icons';

export default function CategoryTile({ id, accentBg = 'bg-[#FFF1C2]' }) {
  const { t } = useTranslation();

  return (
    <Link
      to={`/jobs?category=${id}`}
      className="tap-target truck-art-card rounded-2xl p-3 flex flex-col items-center justify-center text-center gap-1.5 hover:bg-[#FFFDF7] active:translate-y-0.5 transition-transform"
    >
      <span
        className={`w-14 h-14 rounded-2xl ${accentBg} border-2 border-[#0F5C5C] text-[#0F5C5C] flex items-center justify-center`}
      >
        <CategoryIcon id={id} className="w-8 h-8" />
      </span>
      <span className="text-base font-extrabold text-[#0A3D3D] leading-snug">
        {t(`categories.${id}.ur`)}
      </span>
      <span className="text-xs font-bold text-[#4B5563] leading-tight">
        {t(`categories.${id}.en`)}
      </span>
    </Link>
  );
}
