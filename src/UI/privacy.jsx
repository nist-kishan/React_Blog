import SpatialCard from '../components/ui/SpatialCard';
import PageHero from '../components/ui/PageHero';
import { bodyTextClass, dividerClass, headingClass, pageStackClass } from '../constants/theme';

const sectionClass = `space-y-3 border-b ${dividerClass} pb-5`;

export default function privacy() {
  return (
    <div className={pageStackClass}>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="How MyBlog handles account data, face profiles, and local session storage." />
      <SpatialCard className={`mx-auto max-w-3xl p-8 sm:p-10 ${bodyTextClass}`}>
        <main className="space-y-6">
          <section className={sectionClass}>
            <h2 className={`${headingClass} text-xl`}>Information We Collect</h2>
            <p>We collect information that you voluntarily provide, including email, profile details, and optional face descriptors stored locally in your browser.</p>
          </section>
          <section className={sectionClass}>
            <h2 className={`${headingClass} text-xl`}>Face Recognition Data</h2>
            <p>Face descriptors are numeric embeddings generated in the browser. They never leave your device in this demo and are not uploaded to a server.</p>
          </section>
          <section className={sectionClass}>
            <h2 className={`${headingClass} text-xl`}>How We Use Your Information</h2>
            <p>We use collected information to authenticate users, personalize the reading experience, and manage blog publishing permissions.</p>
          </section>
          <section className={sectionClass}>
            <h2 className={`${headingClass} text-xl`}>Your Choices</h2>
            <p>You can clear local storage at any time to remove accounts, sessions, and saved face profiles from this device.</p>
          </section>
          <section className="space-y-3">
            <h2 className={`${headingClass} text-xl`}>Contact Us</h2>
            <p>If you have questions about this Privacy Policy, contact us through the contact page.</p>
          </section>
        </main>
      </SpatialCard>
    </div>
  );
}
