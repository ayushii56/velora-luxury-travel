import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MoveRight } from "lucide-react";
import { destinations, experiences, stories } from "@/lib/content";
import { DestinationCard, Eyebrow, SectionHeading, StoryCard } from "@/components/cards";
import { NewsletterForm, ScrollReveal, StayCarousel } from "@/components/interactive";

export default function Home() {
  return (
    <>
      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2400&q=90"
          aria-hidden="true"
        >
          <source src="https://videos.pexels.com/video-files/3015510/3015510-hd_1920_1080_24fps.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="hero-kicker"><i /> <span>CURATED FOR THE CURIOUS</span> <i /></div>
          <h1><span>Some places</span><span>stay with you</span><em>forever.</em></h1>
          <p className="hero-subtitle">The world is wider than you think.</p>
          <Link href="/destinations" className="hero-button">
            <span>Find your elsewhere</span><ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="hero-bottom">
          <span>INDIAN OCEAN · 04° 10′ S</span>
          <span className="hero-scroll"><ArrowDown size={15} /> SCROLL TO WANDER</span>
          <span>01 — 08</span>
        </div>
        <span className="hero-side-note">A COLLECTION OF PLACES THAT STAY WITH YOU</span>
      </section>

      <ScrollReveal><section className="intro-section section-pad">
        <div className="intro-topline">
          <Eyebrow>THE ART OF ESCAPING</Eyebrow>
          <span className="intro-counter">A DIFFERENT POINT OF VIEW &nbsp; / &nbsp; 01</span>
        </div>
        <div className="intro-headline">
          <h2>Not just places.<br /><em>Entirely different</em> worlds.</h2>
          <p>Somewhere between the leaving and the arriving, something shifts. We find the places that make room for that feeling.</p>
        </div>
        <div className="featured-escapes">
          <Link className="escape-card escape-maldives" href="/destinations/maldives">
            <div className="escape-photo" />
            <span className="escape-number">01</span>
            <div className="escape-copy"><span>THE INDIAN OCEAN</span><h3>The Maldives</h3><p>Oceanfront serenity</p><ArrowUpRight size={17} /></div>
          </Link>
          <Link className="escape-card escape-alps" href="/destinations/swiss-alps">
            <div className="escape-photo" />
            <span className="escape-number">02</span>
            <div className="escape-copy"><span>SWITZERLAND</span><h3>Swiss Alps</h3><p>Beyond the clouds</p><ArrowUpRight size={17} /></div>
          </Link>
          <Link className="escape-card escape-kyoto" href="/destinations/kyoto">
            <div className="escape-photo" />
            <span className="escape-number">03</span>
            <div className="escape-copy"><span>JAPAN</span><h3>Kyoto</h3><p>A quieter kind of magic</p><ArrowUpRight size={17} /></div>
          </Link>
        </div>
      </section></ScrollReveal>

      <ScrollReveal><section className="destination-section section-pad">
        <div className="section-head-row">
          <SectionHeading
            eyebrow="THE WORLD, CONSIDERED"
            title={<>A little further<br /><em>from the usual.</em></>}
            copy="A few of the places that have found their way into our hearts — and onto our maps."
          />
          <Link href="/destinations" className="circle-link">All destinations <ArrowUpRight size={17} /></Link>
        </div>
        <div className="destination-feature-grid">
          <DestinationCard item={destinations[0]} index={0} featured />
          <div className="destination-feature-side">
            <DestinationCard item={destinations[3]} index={3} />
            <DestinationCard item={destinations[5]} index={5} />
          </div>
        </div>
        <div className="destination-strip">
          <span>THERE’S MORE OUT THERE</span>
          <div>{destinations.slice(1, 7).map((item) => <Link key={item.slug} href={`/destinations/${item.slug}`}>{item.name}<ArrowUpRight size={12} /></Link>)}</div>
          <Link href="/destinations" className="strip-arrow" aria-label="Explore all destinations"><ArrowRight size={16} /></Link>
        </div>
      </section></ScrollReveal>

      <ScrollReveal><section className="stays-section section-pad">
        <div className="section-head-row">
          <SectionHeading
            eyebrow="SOMEWHERE TO STAY AWHILE"
            title={<>Exceptional stays.<br /><em>Stories to match.</em></>}
            copy="The sort of places that become part of the reason you went."
          />
          <Link href="/stays" className="circle-link">The stay collection <ArrowUpRight size={17} /></Link>
        </div>
        <StayCarousel />
        <p className="pricing-disclaimer">*Prices and ratings shown are illustrative examples only. No live inventory or booking service is connected.</p>
      </section></ScrollReveal>

      <ScrollReveal><section className="experience-section">
        <div className="experience-backdrop" />
        <div className="experience-content">
          <Eyebrow light>TRAVEL, YOUR WAY</Eyebrow>
          <h2>Follow a feeling.<br /><em>See where it leads.</em></h2>
          <p>Go where the air changes. Stay where time loosens its grip. We’ll help you find your kind of extraordinary.</p>
          <Link href="/experiences" className="light-link">Explore experiences <MoveRight size={16} /></Link>
        </div>
        <div className="experience-list">
          {experiences.map((experience, index) => (
            <Link href="/experiences" key={experience.name}>
              <span>0{index + 1}</span><strong>{experience.name}</strong><ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
        <span className="experience-caption">NOT A CHECKLIST. A WAY OF SEEING.</span>
      </section></ScrollReveal>

      <ScrollReveal><section className="journal-section section-pad">
        <div className="section-head-row journal-head-row">
          <SectionHeading
            eyebrow="THE VELORA JOURNAL"
            title={<>For the love<br /><em>of getting there.</em></>}
            copy="Dispatches, details, and little reasons to take the long way."
          />
          <Link href="/journal" className="circle-link">Read the journal <ArrowUpRight size={17} /></Link>
        </div>
        <div className="journal-grid">
          {stories.map((story, index) => <StoryCard item={story} index={index} featured={index === 0} key={story.slug} />)}
        </div>
      </section></ScrollReveal>

      <ScrollReveal><section className="newsletter-section">
        <div className="newsletter-orbit orbit-one" /><div className="newsletter-orbit orbit-two" />
        <div className="newsletter-copy">
          <Eyebrow>LET WONDER IN</Eyebrow>
          <h2>Let the world<br /><em>find you.</em></h2>
          <p>Unhurried notes from somewhere beautiful. An occasional invitation to look a little closer.</p>
        </div>
        <div className="newsletter-action">
          <NewsletterForm />
          <span>ONLY THE GOOD STUFF. LEAVE WHENEVER.</span>
        </div>
        <span className="newsletter-star">✳</span>
      </section></ScrollReveal>

      <div className="home-end-note"><span>VELORA</span><span>THE WORLD, BEYOND ORDINARY.</span><Link href="/about">A little about us <ArrowRight size={14} /></Link></div>
    </>
  );
}
