import SpatialCard from './SpatialCard';
import { bodyTextClass, headingClass } from '../../constants/theme';

export default function LoadingState({ message = 'Loading...' }) {
  return (
    <SpatialCard className="flex min-h-56 flex-col items-center justify-center gap-4 p-10">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[color-mix(in_srgb,var(--color-forest)_20%,transparent)] border-t-[var(--color-forest)]" />
      <p className={`${headingClass} text-[var(--color-forest)]`}>{message}</p>
      <p className={bodyTextClass}>Please wait a moment.</p>
    </SpatialCard>
  );
}
