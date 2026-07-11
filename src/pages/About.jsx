import SpatialCard from '../components/ui/SpatialCard';
import PageHero from '../components/ui/PageHero';
import { avatarClass, bodyTextClass, chipClass, eyebrowClass, headingClass, pageStackClass } from '../constants/theme';

export default function About() {
  return (
    <div className={pageStackClass}>
      <PageHero
        eyebrow="About the platform"
        title="Stories, learning, and community in one spatial workspace."
        description="MyBlog is a React-powered reading and publishing experience with role-based access, Face API sign-in, and a calm four-color design system."
      />

      <SpatialCard className="mx-auto max-w-3xl p-8 sm:p-10">
        <div className={`mb-8 text-center ${bodyTextClass}`}>
          <div className={`mx-auto h-44 w-44 ${avatarClass} bg-[url('/images/mypic.JPG')] bg-cover bg-center`} />
          <p className={`${headingClass} mt-5`}>Owner: Kishan Raj</p>
          <p>Qualification: Intermediate passout from Hyderabad, Telangana, India</p>
        </div>
        <div className={`space-y-5 ${bodyTextClass}`}>
          <p>
            Welcome to MyBlog. We share well-researched articles across technology, travel, lifestyle, and food —
            designed for readers who want clarity without clutter.
          </p>
          <p>
            This project demonstrates core React patterns: Context API, custom hooks, lazy routes, memoization,
            reducers, protected routes, and browser-based face recognition with Face API.
          </p>
          <p>
            Questions or feedback? Reach out through the contact page — we would love to hear from you.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {['Context', 'Face API', 'Spatial UI'].map((item) => (
            <div key={item} className={`${chipClass} text-center`}>
              <p className={`${eyebrowClass} mb-1`}>React</p>
              <p className={headingClass}>{item}</p>
            </div>
          ))}
        </div>
      </SpatialCard>
    </div>
  );
}
