import type { Metadata } from "next";
import { Eyebrow } from "@/components/cards";
import { StayExplorer } from "@/components/interactive";

export const metadata: Metadata = {
  title: "Exceptional Stays",
  description: "Explore boutique hotels, private islands, and quiet places to stay awhile.",
};

export default function StaysPage() {
  return (
    <>
      <section className="listing-intro section-pad">
        <Eyebrow>A PLACE TO CALL YOUR OWN</Eyebrow>
        <h1>Stay somewhere<br /><em>that stays with you.</em></h1>
        <p>Handpicked hideaways with a sense of place, a point of view, and room to breathe.</p>
      </section>
      <section className="listing-section section-pad stays-listing">
        <StayExplorer />
        <p className="pricing-disclaimer">*All rates and ratings are illustrative examples, not live inventory or offers. VELORA does not process bookings.</p>
      </section>
    </>
  );
}
