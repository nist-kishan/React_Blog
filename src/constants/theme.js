export const COLORS = {
  cream: 'var(--color-cream)',
  forest: 'var(--color-forest)',
  ink: 'var(--color-ink)',
  surface: 'var(--color-surface)',
};

export const panelClass = 'spatial-panel spatial-inset';
export const panelHoverClass = 'spatial-panel spatial-panel-hover spatial-inset';

export const pageStackClass = 'grid gap-8 lg:gap-10';
export const sectionStackClass = 'grid gap-5 lg:gap-6';

export const primaryButtonClass =
  'inline-flex min-h-11 items-center justify-center rounded-2xl border border-[var(--color-forest)] bg-[var(--color-forest)] px-6 font-bold text-[var(--color-surface)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0';

export const secondaryButtonClass =
  'inline-flex min-h-11 items-center justify-center rounded-2xl border border-[color-mix(in_srgb,var(--color-ink)_14%,transparent)] bg-[var(--color-surface)] px-6 font-bold text-[var(--color-ink)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-surface)] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0';

export const fieldClass =
  'min-h-11 w-full rounded-2xl border border-[color-mix(in_srgb,var(--color-ink)_14%,transparent)] bg-[var(--color-surface)] px-4 text-[var(--color-ink)] outline-none transition duration-200 focus:border-[var(--color-forest)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--color-forest)_12%,transparent)]';

export const labelClass = 'text-sm font-bold text-muted';

export const eyebrowClass = 'text-xs font-black uppercase tracking-[0.2em] text-[var(--color-forest)]';

export const headingClass = 'text-[var(--color-ink)] font-black';

export const bodyTextClass = 'leading-7 text-muted';

export const mutedTextClass = 'text-sm text-muted';

export const linkClass = 'font-bold text-[var(--color-forest)] transition hover:text-[var(--color-ink)]';

export const toggleClass =
  'min-h-11 rounded-2xl border border-[color-mix(in_srgb,var(--color-ink)_14%,transparent)] bg-[var(--color-surface)] font-bold text-[var(--color-ink)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-surface)]';

export const activeToggleClass =
  'min-h-11 rounded-2xl border border-[var(--color-forest)] bg-[var(--color-forest)] font-bold text-[var(--color-surface)]';

export const chipClass =
  'rounded-2xl border border-[color-mix(in_srgb,var(--color-ink)_10%,transparent)] bg-[color-mix(in_srgb,var(--color-cream)_55%,transparent)] px-4 py-3';

export const statChipClass =
  'rounded-2xl border border-[color-mix(in_srgb,var(--color-ink)_10%,transparent)] bg-[color-mix(in_srgb,var(--color-surface)_80%,transparent)] px-5 py-4 spatial-inset';

export const messageBoxClass =
  'rounded-2xl border border-[color-mix(in_srgb,var(--color-ink)_12%,transparent)] bg-[color-mix(in_srgb,var(--color-cream)_70%,transparent)] px-4 py-3 text-[var(--color-ink)]';

export const avatarClass =
  'rounded-full border border-[color-mix(in_srgb,var(--color-ink)_12%,transparent)] object-cover shadow-md';

export const dividerClass = 'border-[color-mix(in_srgb,var(--color-ink)_10%,transparent)]';

export const navLinkClass = ({ isActive }) =>
  [
    'rounded-2xl px-4 py-2.5 text-sm font-bold transition duration-200',
    isActive
      ? 'bg-[color-mix(in_srgb,var(--color-forest)_12%,transparent)] text-[var(--color-forest)]'
      : 'text-muted hover:bg-[color-mix(in_srgb,var(--color-cream)_70%,transparent)] hover:text-[var(--color-ink)]',
  ].join(' ');
