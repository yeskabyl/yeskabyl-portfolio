import { About } from "@/components/about";
import { Background } from "@/components/background";
import { Beyond } from "@/components/beyond";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Exploring } from "@/components/exploring";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SiteHeader } from "@/components/site-header";
import { Stack } from "@/components/stack";
import { education, experience, links, profile } from "@/lib/content";
import { siteUrl } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: experience[0].role,
  worksFor: { "@type": "Organization", name: experience[0].company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  address: { "@type": "PostalAddress", addressLocality: profile.city, addressCountry: "KZ" },
  sameAs: [links.github, links.linkedin],
  knowsAbout: ["Retrieval-Augmented Generation", "Semantic Search", "Machine Learning", "Python", "FastAPI"],
};

export default function Home() {
  return (
    <>
      <Background />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Stack />
        <Exploring />
        <Beyond />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        // Static, trusted data only. Escape "<" so the JSON cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
