import type { Metadata } from "next";
import { ConsultationCta } from "@/components/ConsultationCta";
import { CtaButtons } from "@/components/CtaButtons";
import { SectorsSection } from "@/components/SectorsSection";
import { PageHero } from "@/components/PageHero";
import { ServiceCatalogClient } from "@/components/ServiceCatalogClient";

export const metadata: Metadata = {
  title: "All 8 Structural & Engineering Services",
  description:
    "Explore all 8 services from Venture Civil and Consultancy Services: Structural Audit, NDT Testing, Structural Design, Repair & Retrofitting, Architectural Design, Electrical Design, As-Built Drawings, and Estimation & Costing.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="All 8 services, in simple words."
        text="Structural auditing, testing, design, drawings, repair and costing. Open any card to read the details."
        image="/images/gen/rebound-hammer.webp"
        position="center 60%"
      >
        <CtaButtons variant="light" />
      </PageHero>

      <main id="all-services">
        <section className="sc">
          <div className="sec-head">
            <div>
              <span className="kicker">Services</span>
              <h2>Everything your building needs, from one team.</h2>
            </div>
            <p>
              Each service has a short line, the main points, and a full detail view. Need help choosing? Call us and we will guide you.
            </p>
          </div>
          <ServiceCatalogClient />
        </section>

        <SectorsSection alt />

        <ConsultationCta
          eyebrow="Need help choosing?"
          title="Talk to a structural engineer."
          description="Call, message us on WhatsApp, or send an enquiry. We reply quickly."
        />
      </main>
    </>
  );
}