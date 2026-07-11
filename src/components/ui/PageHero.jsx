import { memo } from 'react';
import SpatialCard from './SpatialCard';
import { eyebrowClass, statChipClass } from '../../constants/theme';

function PageHero({ eyebrow, title, description, actions, stats }) {
  return (
    <SpatialCard className="relative overflow-hidden p-8 sm:p-10 lg:p-12">
      <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[color-mix(in_srgb,var(--color-forest)_12%,transparent)] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-[color-mix(in_srgb,var(--color-forest)_8%,transparent)] blur-2xl" />
      <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          {eyebrow && <p className={`${eyebrowClass} mb-4`}>{eyebrow}</p>}
          <h1 className="mb-5 max-w-3xl text-4xl font-black leading-[1.05] text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl text-base leading-8 text-muted">
              {description}
            </p>
          )}
          {actions && <div className="mt-8 flex flex-wrap gap-4">{actions}</div>}
        </div>
        {stats && (
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((stat) => (
              <div key={stat.label} className={statChipClass}>
                <span className="block text-3xl font-black text-[var(--color-ink)]">{stat.value}</span>
                <p className="text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </SpatialCard>
  );
}

export default memo(PageHero);
