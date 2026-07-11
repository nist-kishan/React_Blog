import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import CategoryCard from '../UI/CategoryCard';
import PageHero from '../components/ui/PageHero';
import SpatialCard from '../components/ui/SpatialCard';
import LoadingState from '../components/ui/LoadingState';
import { messageBoxClass, pageStackClass, primaryButtonClass, sectionStackClass } from '../constants/theme';

export default function Category() {
  const location = useLocation();
  const [categoryInfo, setCategoryInfo] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/data/categories.json')
      .then((response) => response.json())
      .then((data) => {
        setCategoryInfo(data);
        setError('');
      })
      .catch(() => setError('Unable to load categories.'))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className={pageStackClass}>
      <PageHero
        eyebrow="Browse by topic"
        title="Categories with spatial cards."
        description={
          location.state?.category
            ? `You selected ${location.state.category}. Head to Home to filter posts.`
            : 'Pick a topic and jump into the blog library.'
        }
      />

      {isLoading ? (
        <LoadingState message="Loading categories..." />
      ) : error ? (
        <SpatialCard className="p-10 text-center">
          <p className={`${messageBoxClass} mb-6 inline-block`}>{error}</p>
          <button type="button" className={primaryButtonClass} onClick={() => window.location.reload()}>
            Retry
          </button>
        </SpatialCard>
      ) : (
        <div className={`${sectionStackClass} sm:grid-cols-2 lg:grid-cols-3`}>
          {categoryInfo.map((data, index) => (
            <CategoryCard data={data} key={data.category || index} />
          ))}
        </div>
      )}
    </div>
  );
}
