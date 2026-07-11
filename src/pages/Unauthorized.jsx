import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import SpatialCard from '../components/ui/SpatialCard';
import { bodyTextClass, linkClass, pageStackClass, primaryButtonClass, secondaryButtonClass } from '../constants/theme';

export default function Unauthorized() {
  return (
    <div className={pageStackClass}>
      <PageHero
        eyebrow="Access restricted"
        title="You do not have permission to view this page."
        description="Blog creation is available to authors and admins. Register as an author or sign in with an author account."
      />

      <SpatialCard className="mx-auto w-full max-w-lg p-8 sm:p-10">
        <p className={`mb-8 ${bodyTextClass}`}>
          If you believe this is a mistake, try signing in with a different account or contact the site owner.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link className={primaryButtonClass} to="/login">Sign in</Link>
          <Link className={secondaryButtonClass} to="/login" state={{ register: true }}>Register as author</Link>
          <Link className={`${linkClass} inline-flex min-h-11 items-center px-2`} to="/">
            Back to blog
          </Link>
        </div>
      </SpatialCard>
    </div>
  );
}
