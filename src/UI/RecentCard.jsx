import { memo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import SpatialCard from '../components/ui/SpatialCard';
import { avatarClass, headingClass, secondaryButtonClass } from '../constants/theme';

function RecentCard({ blogInfo }) {
  const navigate = useNavigate();
  const { _id, heading, category, content, date, author, description } = blogInfo;

  const handleReadMore = useCallback(() => {
    localStorage.setItem('selectedBlog', JSON.stringify(blogInfo));
    navigate(`/readBlog/${_id}`, { state: blogInfo });
  }, [_id, blogInfo, navigate]);

  return (
    <SpatialCard hover className="flex min-h-full flex-col gap-5 p-6">
      <div className="flex items-center gap-4">
        <img
          src={author.image}
          alt="Profile"
          className={`${avatarClass} h-12 w-12`}
        />
        <div>
          <p className="font-bold text-[var(--color-ink)]">{author.name}</p>
          <span className="text-sm text-muted">{date}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <div>
          <h2 className={`${headingClass} min-h-14 text-lg leading-snug`}>{heading}</h2>
          <p className="text-sm font-bold text-[var(--color-forest)]">{category}</p>
        </div>
        <p className="font-bold text-[var(--color-ink)]">{description}</p>
        <p className="line-clamp-3 min-h-[72px] text-muted">{content}</p>
        <button type="button" className={`${secondaryButtonClass} mt-auto w-full`} onClick={handleReadMore}>
          Read more
        </button>
      </div>
    </SpatialCard>
  );
}

export default memo(RecentCard);
