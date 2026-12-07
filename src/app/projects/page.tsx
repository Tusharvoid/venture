import type { Metadata } from 'next';
import { BeforeAfter } from '@/components/BeforeAfter';
import { ConsultationCta } from '@/components/ConsultationCta';
import { CtaButtons } from '@/components/CtaButtons';
import { PageHero } from '@/components/PageHero';
import { ProjectsGalleryClient } from '@/components/ProjectsGalleryClient';

export const metadata: Metadata = {
  title: 'Structural Engineering Projects',
  description:
    'Explore structural audit, NDT, drawing, and repair work examples completed by Venture Civil and Consultancy Services.',
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project gallery"
        title="Structures that stand up to scrutiny."
        text="Audit, testing, drawing and repair work delivered across Pune and Maharashtra."
        image="/images/gen/residential-society.webp"
        position="center 35%"
      >
        <CtaButtons variant="light" />
      </PageHero>

      <main className="sc project-gallery-section" id="projects">
        <div className="sec-head">
          <div>
            <span className="kicker">Recent work</span>
            <h2>Made for real buildings.</h2>
          </div>
          <p>A closer look at the audits, tests and strengthening schemes behind each project.</p>
        </div>
        <ProjectsGalleryClient />
      </main>

      <BeforeAfter />
      <ConsultationCta eyebrow="Have a project in mind?" title="Talk with our team." description="Tell us about your building, site or structural engineering need." />
    </>
  );
}