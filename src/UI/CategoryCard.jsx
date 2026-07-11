import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import SpatialCard from '../components/ui/SpatialCard';
import { dividerClass, headingClass, secondaryButtonClass } from '../constants/theme';

function CategoryCard({ data }) {
  const navigate = useNavigate();
  const { category, description } = data;

  return (
    <SpatialCard hover className="flex min-h-56 flex-col justify-between gap-5 p-6">
      <div>
        <h2 className={`${headingClass} border-b ${dividerClass} pb-3 text-lg`}>
          {category}
        </h2>
        <p className="mt-4 text-muted">{description}</p>
      </div>
      <button
        type="button"
        className={secondaryButtonClass}
        onClick={() => navigate('/', { state: { category } })}
      >
        Browse posts
      </button>
    </SpatialCard>
  );
}

export default memo(CategoryCard);
