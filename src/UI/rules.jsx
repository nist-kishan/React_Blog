import SpatialCard from '../components/ui/SpatialCard';
import PageHero from '../components/ui/PageHero';
import { bodyTextClass, dividerClass, headingClass, pageStackClass } from '../constants/theme';

const sectionClass = `space-y-3 border-b ${dividerClass} pb-5`;

export default function rules() {
  return (
    <div className={pageStackClass}>
      <PageHero eyebrow="Legal" title="Terms and Conditions" description="Rules for reading, publishing, and participating on MyBlog." />
      <SpatialCard className={`mx-auto max-w-4xl p-8 sm:p-10 ${bodyTextClass}`}>
        <main className="space-y-6">
          <section className={sectionClass}>
            <p>Welcome to MyBlog. By using this website you agree to the terms below.</p>
          </section>
          <section className={sectionClass}>
            <h2 className={`${headingClass} text-xl`}>1. Introduction</h2>
            <p>Do not continue to use MyBlog if you do not agree with these terms.</p>
          </section>
          <section className={sectionClass}>
            <h2 className={`${headingClass} text-xl`}>2. User Content</h2>
            <p>Authors are responsible for the accuracy and legality of published posts. MyBlog may remove content that violates these terms.</p>
          </section>
          <section className={sectionClass}>
            <h2 className={`${headingClass} text-xl`}>3. Authentication</h2>
            <p>Password and Face API login are provided for demonstration. Do not reuse production credentials in this demo environment.</p>
          </section>
          <section className={sectionClass}>
            <h2 className={`${headingClass} text-xl`}>4. License</h2>
            <p>All site branding and layout remain the property of MyBlog unless otherwise stated.</p>
          </section>
          <section className="space-y-3">
            <h2 className={`${headingClass} text-xl`}>5. Disclaimer</h2>
            <p>This application is provided as-is for learning and demonstration purposes.</p>
          </section>
        </main>
      </SpatialCard>
    </div>
  );
}
