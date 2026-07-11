import { useCallback, useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { IoMenu } from 'react-icons/io5';
import { RxCross2 } from 'react-icons/rx';
import { useAuth } from '../useContext/AuthContext';
import { navLinkClass, primaryButtonClass } from '../constants/theme';

export default function HeaderUI() {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, logout, hasRole } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    navigate('/');
  }, [logout, navigate]);

  return (
    <header className="sticky top-0 z-50 border-b border-[color-mix(in_srgb,var(--color-ink)_10%,transparent)] spatial-glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          className="flex h-10 w-28 items-center justify-start border-0 bg-transparent p-0 sm:h-11 sm:w-32"
          onClick={() => navigate('/')}
          aria-label="Go to home"
        >
          <img src="/images/logo.png" alt="MyBlog logo" className="block max-h-full max-w-full object-contain" />
        </button>

        <nav className={`${isMenuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-[color-mix(in_srgb,var(--color-ink)_10%,transparent)] spatial-glass px-5 py-4 sm:static sm:flex sm:flex-row sm:gap-1 sm:border-0 sm:bg-transparent sm:p-0`}>
          <NavLink to="/" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
          <NavLink to="/category" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Category</NavLink>
          {hasRole(['author', 'admin']) && (
            <NavLink to="/createBlog" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Create</NavLink>
          )}
          <NavLink to="/about" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden max-w-48 truncate text-sm font-bold text-muted sm:block">
                {currentUser.name} · {currentUser.role}
              </span>
              <button type="button" onClick={handleLogout} className={`${primaryButtonClass} min-h-10 px-4 text-sm`}>
                Logout
              </button>
            </>
          ) : (
            <button type="button" onClick={() => navigate('/login')} className={`${primaryButtonClass} min-h-10 px-4 text-sm`}>
              Login
            </button>
          )}

          <button
            type="button"
            className="rounded-2xl p-2.5 text-[var(--color-ink)] transition hover:bg-[color-mix(in_srgb,var(--color-cream)_70%,transparent)] sm:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <RxCross2 className="text-2xl" /> : <IoMenu className="text-2xl" />}
          </button>
        </div>
      </div>
    </header>
  );
}
