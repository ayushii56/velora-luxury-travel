import Link from "next/link";
import { ArrowUpRight, MoveRight } from "lucide-react";
import type { Destination, Stay, Story } from "@/lib/content";

export function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return <span className={`eyebrow${light ? " eyebrow-light" : ""}`}>{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  copy?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading${light ? " section-heading-light" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function DestinationCard({
  item,
  index = 0,
  featured = false,
}: {
  item: Destination;
  index?: number;
  featured?: boolean;
}) {
  return (
    <Link
      className={`destination-card${featured ? " destination-card-featured" : ""}`}
      href={`/destinations/${item.slug}`}
    >
      <div
        className="card-image"
        style={{ backgroundImage: `url("${item.image}")` }}
        role="img"
        aria-label={`Landscape in ${item.name}`}
      />
      <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
      <div className="destination-card-copy">
        <span className="card-location">{item.country}</span>
        <h3>{item.name}</h3>
        <p>{item.note}</p>
        <span className="card-arrow" aria-hidden="true">
          <ArrowUpRight size={17} strokeWidth={1.4} />
        </span>
      </div>
    </Link>
  );
}

export function StayCard({ item }: { item: Stay }) {
  return (
    <article className="stay-card">
      <Link
        href={`/destinations/${item.destinationSlug}`}
        className="stay-card-image"
        style={{ backgroundImage: `url("${item.image}")` }}
        aria-label={`Discover ${item.name}`}
      >
        <span className="stay-rating">✳ {item.rating} <small>illustrative</small></span>
      </Link>
      <div className="stay-card-body">
        <div>
          <span className="card-location">{item.destination} · {item.country}</span>
          <h3>{item.name}</h3>
          <p>{item.detail}</p>
        </div>
        <div className="stay-card-bottom">
          <span className="stay-price">
            from <strong>${item.price.toLocaleString()}</strong> <small>/ night*</small>
          </span>
          <Link href={`/destinations/${item.destinationSlug}`} className="text-link">
            View stay <MoveRight size={15} />
          </Link>
        </div>
        <span className="demo-note">*Illustrative price · not a live offer</span>
      </div>
    </article>
  );
}

export function StoryCard({
  item,
  index = 0,
  featured = false,
}: {
  item: Story;
  index?: number;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/journal/${item.slug}`}
      className={`story-card${featured ? " story-card-featured" : ""}`}
    >
      <div
        className="story-card-image"
        style={{ backgroundImage: `url("${item.image}")` }}
        role="img"
        aria-label={item.title}
      />
      <div className="story-card-meta">
        <span>{item.category}</span><span>{item.readTime}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.excerpt}</p>
      <span className="text-link">Read story <MoveRight size={15} /></span>
      {featured && <span className="story-number">0{index + 1}</span>}
    </Link>
  );
}
