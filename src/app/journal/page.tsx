import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MoveRight } from "lucide-react";
import { stories } from "@/lib/content";
import { Eyebrow, StoryCard } from "@/components/cards";

export const metadata: Metadata = {
  title: "The Journal",
  description: "Field notes and thoughtful dispatches from the VELORA journal.",
};

export default function JournalPage() {
  const [lead, ...more] = stories;
  return (
    <>
      <section className="journal-hero section-pad">
        <div className="journal-hero-copy">
          <Eyebrow>NOTES FROM SOMEWHERE</Eyebrow>
          <h1>A little more<br /><em>than a postcard.</em></h1>
          <p>Field notes, considered itineraries, and small reasons to take the long way.</p>
          <span>ISSUE NO. 01 &nbsp; · &nbsp; THE ART OF ARRIVING</span>
        </div>
        <Link className="journal-cover" href={`/journal/${lead.slug}`}>
          <div className="journal-cover-photo" style={{ backgroundImage: `url("${lead.image}")` }} />
          <span className="cover-wordmark">VELORA <i>JOURNAL</i></span>
          <span className="cover-title">On finding<br />your way<br />to Kyoto</span>
          <span className="cover-issue">VOL. 01 &nbsp; / &nbsp; SPRING EDITION</span>
          <ArrowUpRight size={18} className="cover-arrow" />
        </Link>
      </section>
      <section className="journal-articles section-pad">
        <div className="journal-listing-heading">
          <div><Eyebrow>THE LATEST DISPATCHES</Eyebrow><h2>Stories for<br /><em>the in-between.</em></h2></div>
          <span>THOUGHTFULLY COLLECTED<br />WHEREVER THE ROAD GOES.</span>
        </div>
        <div className="journal-grid journal-grid-page">
          <StoryCard item={lead} featured />
          {more.map((story, index) => <StoryCard key={story.slug} item={story} index={index + 1} />)}
        </div>
        <div className="journal-quote"><span>“</span><p>The best journeys don’t just take you somewhere new.<br />They bring you back to yourself.</p><i>— A NOTE FROM VELORA</i></div>
        <div className="journal-bottom-link"><span>KEEP WANDERING</span><Link href="/destinations">Find a place to begin <MoveRight size={16} /></Link></div>
      </section>
    </>
  );
}
