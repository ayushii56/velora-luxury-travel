import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { DestinationExplorer } from "@/components/interactive";
import { Eyebrow } from "@/components/cards";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Find your elsewhere in VELORA's considered collection of extraordinary destinations.",
};

export default function DestinationsPage() {
  return (
    <>
      <section className="page-hero destinations-page-hero">
        <div className="page-hero-image" />
        <div className="page-hero-inner">
          <Eyebrow light>THE WORLD, CONSIDERED</Eyebrow>
          <h1>Find your<br /><em>elsewhere.</em></h1>
          <p>From salt-air mornings to the hush of high places. Start wherever your curiosity takes you.</p>
          <span className="page-hero-scroll"><ArrowDown size={15} /> TAKE A LOOK AROUND</span>
        </div>
        <span className="page-hero-count">08 PLACES · NO ORDINARY MAP</span>
      </section>
      <section className="listing-section section-pad">
        <DestinationExplorer />
      </section>
    </>
  );
}
