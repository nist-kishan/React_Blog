import SpatialCard from '../components/ui/SpatialCard';
import { eyebrowClass, linkClass } from '../constants/theme';

export default function FooterUI() {
  return (
    <footer className="mt-4 border-t border-[color-mix(in_srgb,var(--color-ink)_10%,transparent)] px-5 py-10 sm:px-6 lg:px-8">
      <SpatialCard className="mx-auto max-w-7xl p-8 text-center">
        <p className="text-sm text-muted">
          &copy; 2026 MyBlog ·
          {' '}
          <a className={linkClass} href="/privacy">Privacy</a>
          {' '}
          ·
          {' '}
          <a className={linkClass} href="/rules">Terms</a>
        </p>
        <p className="mt-3 text-sm text-muted">
          Contact:
          {' '}
          <a className={linkClass} href="mailto:kishanrajrby2@gmail.com">
            kishanrajrby2@gmail.com
          </a>
        </p>
        <p className={`${eyebrowClass} mt-6`}>
          Built with React · Face API · Spatial UI
        </p>
      </SpatialCard>
    </footer>
  );
}
