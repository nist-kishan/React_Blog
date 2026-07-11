import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useData } from '../useContext/DataContext';
import PageHero from '../components/ui/PageHero';
import SpatialCard from '../components/ui/SpatialCard';
import LoadingState from '../components/ui/LoadingState';
import {
  avatarClass,
  bodyTextClass,
  chipClass,
  dividerClass,
  eyebrowClass,
  headingClass,
  pageStackClass,
  primaryButtonClass,
  secondaryButtonClass,
} from '../constants/theme';

export default function ReadBlog() {
  const navigate = useNavigate();
  const { _id } = useParams();
  const { allBlog, isLoading } = useData();
  const [selectedBlog, setSelectedBlog] = useState(() => JSON.parse(localStorage.getItem('selectedBlog') || 'null'));

  useEffect(() => {
    if (!selectedBlog && allBlog.length > 0) {
      const blogFromRoute = allBlog.find((blog) => blog._id === _id);
      if (blogFromRoute) {
        setSelectedBlog(blogFromRoute);
      }
    }
  }, [_id, allBlog, selectedBlog]);

  useEffect(() => {
    if (selectedBlog) {
      localStorage.setItem('selectedBlog', JSON.stringify(selectedBlog));
    }
  }, [selectedBlog]);

  useEffect(() => () => localStorage.removeItem('selectedBlog'), []);

  if (isLoading || (!selectedBlog && allBlog.length === 0)) {
    return (
      <div className={pageStackClass}>
        <PageHero eyebrow="Reading room" title="Opening your story..." description="Loading the full article from the library." />
        <LoadingState message="Loading blog..." />
      </div>
    );
  }

  if (!selectedBlog) {
    return (
      <div className={pageStackClass}>
        <PageHero eyebrow="Reading room" title="Blog not found" description="This post may have been removed or the link is invalid." />
        <SpatialCard className="mx-auto max-w-4xl p-10 text-center">
          <p className={`mb-6 ${bodyTextClass}`}>We could not find a blog matching this link.</p>
          <button type="button" className={primaryButtonClass} onClick={() => navigate('/')}>
            Back to home
          </button>
        </SpatialCard>
      </div>
    );
  }

  return (
    <div className={pageStackClass}>
      <PageHero
        eyebrow={selectedBlog.category}
        title={selectedBlog.heading}
        description={selectedBlog.description}
        stats={[
          { label: 'Author', value: selectedBlog.author.name.split(' ')[0] },
          { label: 'Published', value: selectedBlog.date },
          { label: 'Category', value: selectedBlog.category },
        ]}
      />

      <SpatialCard className="mx-auto max-w-4xl p-8 sm:p-10">
        <div className={`mb-6 flex flex-col gap-6 border-b ${dividerClass} pb-6 sm:flex-row sm:items-center`}>
          <img
            src={selectedBlog.author.image}
            alt="Profile"
            className={`${avatarClass} h-28 w-28`}
          />
          <div className={`grid gap-1 ${bodyTextClass}`}>
            <p className={`${headingClass} text-xl`}>{selectedBlog.author.name}</p>
            <p className="font-bold text-[var(--color-forest)]">{selectedBlog.author.qualification}</p>
            <p>Date: {selectedBlog.date}</p>
          </div>
        </div>

        <div className={`mb-6 grid gap-4 sm:grid-cols-2`}>
          <div className={chipClass}>
            <p className={eyebrowClass}>Category</p>
            <p className={headingClass}>{selectedBlog.category}</p>
          </div>
          <div className={chipClass}>
            <p className={eyebrowClass}>Author</p>
            <p className={headingClass}>{selectedBlog.author.name}</p>
          </div>
        </div>

        <article>
          <p className={`${eyebrowClass} mb-3`}>Full article</p>
          <pre className="whitespace-pre-wrap break-words font-sans leading-8 text-[var(--color-ink)]">
            {selectedBlog.content}
          </pre>
        </article>

        <div className={`mt-8 flex justify-end border-t ${dividerClass} pt-6`}>
          <button type="button" className={secondaryButtonClass} onClick={() => navigate(-1)}>
            Close
          </button>
        </div>
      </SpatialCard>
    </div>
  );
}
