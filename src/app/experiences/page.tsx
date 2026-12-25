import type { Metadata } from "next";
import { Eyebrow } from "@/components/cards";
import { ExperienceExplorer } from "@/components/interactive";

export const metadata: Metadata = {
  title: "Experiences",
  description: "Discover travel shaped around how you want to feel.",
};

export default function ExperiencesPage() {
  return (
    <>
      <section className="page-hero experiences-page-hero">
        <div className="page-hero-image" />
        <div className="page-hero-inner">
          <Eyebrow light>TRAVEL, YOUR WAY</Eyebrow>
          <h1>Follow a<br /><em>feeling.</em></h1>
          <p>Not a list of things to do. A collection of ways to feel more alive out there.</p>
        </div>
        <span className="page-hero-count">FIVE WAYS TO WANDER</span>
      </section>
      <section className="listing-section section-pad experience-listing">
        <ExperienceExplorer />
      </section>
    </>
  );
}
