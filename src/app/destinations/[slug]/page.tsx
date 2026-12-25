import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { destinations, stays } from "@/lib/content";
import { DestinationCard, Eyebrow, SectionHeading, StayCard } from "@/components/cards";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  return destination ? {
    title: destination.name,
    description: destination.description,
  } : {};
}

export default function DestinationPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="route-fallback">A little further from the usual…</div>}>
      <DestinationContent params={params} />
    </Suspense>
  );
}

async function DestinationContent({ params }: Props) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);
  if (!destination) notFound();
  const destinationStays = stays.filter((stay) => stay.destinationSlug === destination.slug);
  const nearby = destinations.filter((item) => item.slug !== destination.slug).slice(0, 3);

  return (
    <>
      <section className="detail-hero" style={{ backgroundImage: `url("${destination.image}")` }}>
        <div className="detail-hero-shade" />
        <div className="detail-hero-top"><Link href="/destinations">DESTINATIONS</Link><span>—</span><span>{destination.country.toUpperCase()}</span></div>
        <div className="detail-hero-copy">
          <Eyebrow light>{destination.region.toUpperCase()} · {destination.country.toUpperCase()}</Eyebrow>
          <h1>{destination.name}</h1>
          <p>{destination.note}</p>
        </div>
        <span className="detail-hero-bottom"><ArrowDown size={14} /> A PLACE TO REMEMBER</span>
        <span className="detail-hero-index">{destination.season.toUpperCase()} &nbsp; / &nbsp; {destination.days.toUpperCase()}</span>
      </section>

      <section className="destination-story section-pad">
        <div className="destination-story-lead">
          <Eyebrow>A DIFFERENT KIND OF HERE</Eyebrow>
          <h2>Somewhere<br />the world <em>softens.</em></h2>
        </div>
        <div className="destination-story-copy">
          <p>{destination.description}</p>
          <div className="best-for"><span>COME FOR</span>{destination.bestFor.map((tag) => <span className="best-for-tag" key={tag}>{tag}</span>)}</div>
          <Link href="/experiences" className="text-link">Explore the feeling <MoveRight size={15} /></Link>
        </div>
      </section>

      <section className="destination-gallery">
        <div className="gallery-image gallery-image-main" style={{ backgroundImage: `url("${destination.image}")` }} />
        <div className="gallery-image gallery-image-side" style={{ backgroundImage: `url("${nearby[0].image}")` }} />
        <div className="gallery-note"><span>THE ART OF ARRIVING</span><span>01 — 02</span></div>
      </section>

      {destinationStays.length > 0 && (
        <section className="destination-stays section-pad">
          <div className="section-head-row">
            <SectionHeading eyebrow="STAY AWHILE" title={<>A place to call<br /><em>your own.</em></>} copy="A few considered stays for finding your own rhythm." />
            <Link href="/stays" className="circle-link">All stays <ArrowUpRight size={17} /></Link>
          </div>
          <div className="stay-grid">{destinationStays.map((stay) => <StayCard item={stay} key={stay.name} />)}</div>
          <p className="pricing-disclaimer">*Prices and ratings shown are illustrative examples only. No live inventory or booking service is connected.</p>
        </section>
      )}

      <section className="destination-more section-pad">
        <div className="section-head-row">
          <SectionHeading eyebrow="WHEN YOU’RE READY" title={<>The world keeps<br /><em>opening up.</em></>} />
          <Link href="/destinations" className="circle-link">All destinations <ArrowUpRight size={17} /></Link>
        </div>
        <div className="destination-feature-side destination-more-grid">
          {nearby.map((item, index) => <DestinationCard key={item.slug} item={item} index={index} />)}
        </div>
      </section>
    </>
  );
}
