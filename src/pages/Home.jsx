import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import RecentCard from '../UI/RecentCard';
import PageHero from '../components/ui/PageHero';
import SpatialCard from '../components/ui/SpatialCard';
import LoadingState from '../components/ui/LoadingState';
import useDebounce from '../hooks/useDebounce';
import { useData } from '../useContext/DataContext';
import { useAuth } from '../useContext/AuthContext';
import {
  eyebrowClass,
  fieldClass,
  headingClass,
  labelClass,
  mutedTextClass,
  pageStackClass,
  primaryButtonClass,
  secondaryButtonClass,
  sectionStackClass,
} from '../constants/theme';

const PAGE_SIZE_OPTIONS = [6, 9, 12];

const initialFilters = {
  searchTerm: '',
  selectedCategory: 'all',
  sortBy: 'newest',
  pageSize: 6,
  currentPage: 1,
};

function filterReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, searchTerm: action.value, currentPage: 1 };
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.value, currentPage: 1 };
    case 'SET_SORT':
      return { ...state, sortBy: action.value, currentPage: 1 };
    case 'SET_PAGE_SIZE':
      return { ...state, pageSize: action.value, currentPage: 1 };
    case 'SET_PAGE':
      return { ...state, currentPage: action.value };
    default:
      return state;
  }
}

export default function Home() {
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { allBlog, isLoading, error } = useData();
  const { isAuthenticated, hasRole } = useAuth();
  const [filters, dispatch] = useReducer(filterReducer, {
    ...initialFilters,
    selectedCategory: location.state?.category || initialFilters.selectedCategory,
  });
  const debouncedSearch = useDebounce(filters.searchTerm, 250);

  useEffect(() => {
    if (location.state?.category) {
      dispatch({ type: 'SET_CATEGORY', value: location.state.category });
    }
  }, [location.state?.category]);

  const categories = useMemo(
    () => [...new Set(allBlog.map((blog) => blog.category).filter(Boolean))].sort(),
    [allBlog],
  );

  const filteredBlogs = useMemo(() => {
    const normalizedSearch = debouncedSearch.trim().toLowerCase();

    return allBlog
      .filter((blog) => {
        const matchesCategory = filters.selectedCategory === 'all' || blog.category === filters.selectedCategory;
        const searchableText = `${blog.heading} ${blog.description} ${blog.content} ${blog.author?.name} ${blog.category}`.toLowerCase();
        return matchesCategory && (!normalizedSearch || searchableText.includes(normalizedSearch));
      })
      .sort((firstBlog, secondBlog) => {
        if (filters.sortBy === 'oldest') {
          return new Date(firstBlog.date) - new Date(secondBlog.date);
        }

        if (filters.sortBy === 'title') {
          return firstBlog.heading.localeCompare(secondBlog.heading);
        }

        return new Date(secondBlog.date) - new Date(firstBlog.date);
      });
  }, [allBlog, debouncedSearch, filters.selectedCategory, filters.sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / filters.pageSize));
  const startIndex = (filters.currentPage - 1) * filters.pageSize;
  const visibleBlogs = filteredBlogs.slice(startIndex, startIndex + filters.pageSize);
  const resultStart = filteredBlogs.length === 0 ? 0 : startIndex + 1;
  const resultEnd = Math.min(startIndex + filters.pageSize, filteredBlogs.length);

  useEffect(() => {
    if (filters.currentPage > totalPages) {
      dispatch({ type: 'SET_PAGE', value: totalPages });
    }
  }, [filters.currentPage, totalPages]);

  const handleCreateBlog = useCallback(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/createBlog' } } });
      return;
    }

    if (!hasRole(['author', 'admin'])) {
      navigate('/unauthorized');
      return;
    }

    navigate('/createBlog');
  }, [hasRole, isAuthenticated, navigate]);

  const handleSearchBlog = useCallback(() => {
    searchRef.current?.focus();
  }, []);

  if (isLoading) {
    return (
      <div className={pageStackClass}>
        <PageHero
          eyebrow="Spatial blog workspace"
          title="Loading your library..."
          description="Fetching posts and categories from the blog collection."
        />
        <LoadingState message="Loading blogs..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className={pageStackClass}>
        <PageHero eyebrow="Spatial blog workspace" title="Library unavailable" description={error} />
        <SpatialCard className="p-10 text-center">
          <p className="mb-6 text-muted">{error}</p>
          <button type="button" className={primaryButtonClass} onClick={() => window.location.reload()}>
            Retry
          </button>
        </SpatialCard>
      </div>
    );
  }

  return (
    <div className={pageStackClass}>
      <PageHero
        eyebrow="Spatial blog workspace"
        title="Read, filter, and publish with depth and clarity."
        description="Browse posts by category, search by topic or author, sort the library, and sign in with password or Face API."
        actions={(
          <>
            <button type="button" className={primaryButtonClass} onClick={handleCreateBlog}>Create Blog</button>
            <button type="button" className={secondaryButtonClass} onClick={handleSearchBlog}>Focus Search</button>
          </>
        )}
        stats={[
          { label: 'Total posts', value: allBlog.length },
          { label: 'Categories', value: categories.length },
          { label: 'Current results', value: filteredBlogs.length },
        ]}
      />

      <section aria-labelledby="recent-blog-title" className={sectionStackClass}>
        <SpatialCard className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className={`${eyebrowClass} mb-2`}>Library</p>
            <h2 id="recent-blog-title" className={`${headingClass} text-2xl`}>Recent Blogs</h2>
          </div>
          <p className={mutedTextClass}>
            Showing {resultStart}-{resultEnd} of {filteredBlogs.length}
          </p>
        </SpatialCard>

        <SpatialCard className="grid gap-5 p-6 md:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
          <label className={`grid gap-2 ${labelClass}`}>
            Search
            <input
              type="text"
              className={fieldClass}
              placeholder="Title, author, category..."
              ref={searchRef}
              value={filters.searchTerm}
              onChange={(event) => dispatch({ type: 'SET_SEARCH', value: event.target.value })}
            />
          </label>

          <label className={`grid gap-2 ${labelClass}`}>
            Category
            <select
              className={fieldClass}
              value={filters.selectedCategory}
              onChange={(event) => dispatch({ type: 'SET_CATEGORY', value: event.target.value })}
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option value={category} key={category}>{category}</option>
              ))}
            </select>
          </label>

          <label className={`grid gap-2 ${labelClass}`}>
            Sort
            <select
              className={fieldClass}
              value={filters.sortBy}
              onChange={(event) => dispatch({ type: 'SET_SORT', value: event.target.value })}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">Title A-Z</option>
            </select>
          </label>

          <label className={`grid gap-2 ${labelClass}`}>
            Per page
            <select
              className={fieldClass}
              value={filters.pageSize}
              onChange={(event) => dispatch({ type: 'SET_PAGE_SIZE', value: Number(event.target.value) })}
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option value={size} key={size}>{size}</option>
              ))}
            </select>
          </label>
        </SpatialCard>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleBlogs.length > 0 ? (
            visibleBlogs.map((blogInfo) => (
              <RecentCard blogInfo={blogInfo} key={blogInfo._id || blogInfo.heading} />
            ))
          ) : (
            <SpatialCard className="col-span-full flex min-h-56 flex-col items-center justify-center gap-3 p-10 text-muted">
              <h3 className={`${headingClass} text-lg`}>No blogs found</h3>
              <p>Try a different search term or category.</p>
            </SpatialCard>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 pt-2 sm:justify-center" aria-label="Pagination">
          <button
            type="button"
            className={secondaryButtonClass}
            onClick={() => dispatch({ type: 'SET_PAGE', value: Math.max(1, filters.currentPage - 1) })}
            disabled={filters.currentPage === 1}
          >
            Previous
          </button>
          <span className="min-w-32 text-center font-bold text-muted">
            Page {filters.currentPage} of {totalPages}
          </span>
          <button
            type="button"
            className={secondaryButtonClass}
            onClick={() => dispatch({ type: 'SET_PAGE', value: Math.min(totalPages, filters.currentPage + 1) })}
            disabled={filters.currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
}
