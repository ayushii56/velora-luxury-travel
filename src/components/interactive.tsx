"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { destinations, experiences, stays, type Destination } from "@/lib/content";
import { DestinationCard, StayCard } from "@/components/cards";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  return (
    <form className={`newsletter-form${dark ? " newsletter-form-dark" : ""}`} onSubmit={submit} noValidate>
      <label className="sr-only" htmlFor={dark ? "footer-email" : "newsletter-email"}>Email address</label>
      <input
        id={dark ? "footer-email" : "newsletter-email"}
        type="email"
        autoComplete="email"
        placeholder="Your email address"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          if (status !== "idle") setStatus("idle");
        }}
        aria-invalid={status === "error"}
        aria-describedby={`newsletter-status${dark ? "-footer" : ""}`}
      />
      <button type="submit" aria-label="Subscribe to the VELORA journal">
        {status === "success" ? "You’re on the list" : "Sign me up"} <ArrowRight size={16} />
      </button>
      <span id={`newsletter-status${dark ? "-footer" : ""}`} className="newsletter-status" aria-live="polite">
        {status === "error" && "Please enter a valid email address."}
        {status === "success" && "Your email is valid. This demo isn’t connected to a mailing list."}
      </span>
    </form>
  );
}

export function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`scroll-reveal${visible ? " is-visible" : ""}`}>
      {children}
    </div>
  );
}

export function DestinationExplorer({ items = destinations }: { items?: Destination[] }) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All places");
  const regions = ["All places", ...new Set(items.map((item) => item.region))];
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesSearch =
        !normalized ||
        `${item.name} ${item.country} ${item.region} ${item.note}`.toLowerCase().includes(normalized);
      return matchesSearch && (region === "All places" || item.region === region);
    });
  }, [items, query, region]);

  return (
    <>
      <div className="filter-bar">
        <label className="filter-search">
          <Search size={17} />
          <span className="sr-only">Search destinations</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Where would you like to go?"
          />
        </label>
        <div className="filter-regions" aria-label="Filter destinations by region">
          {regions.map((name) => (
            <button
              key={name}
              className={region === name ? "filter-chip active" : "filter-chip"}
              onClick={() => setRegion(name)}
              type="button"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className="result-count">{filtered.length} {filtered.length === 1 ? "place" : "places"} to get lost in</p>
      {filtered.length ? (
        <div className="destination-grid">
          {filtered.map((item, index) => <DestinationCard key={item.slug} item={item} index={index} />)}
        </div>
      ) : (
        <div className="empty-state">
          <SlidersHorizontal size={24} />
          <h3>No places found just yet.</h3>
          <p>Try another destination or clear the region filter.</p>
          <button type="button" className="text-link" onClick={() => { setQuery(""); setRegion("All places"); }}>
            Clear filters <ArrowRight size={15} />
          </button>
        </div>
      )}
    </>
  );
}

export function StayExplorer() {
  const [query, setQuery] = useState("");
  const [style, setStyle] = useState("All stays");
  const [sort, setSort] = useState("Curated");
  const stayStyles = ["All stays", ...new Set(stays.map((item) => item.style))];
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = stays.filter((item) => {
      const matches =
        !normalized ||
        `${item.name} ${item.destination} ${item.country} ${item.style}`.toLowerCase().includes(normalized);
      return matches && (style === "All stays" || item.style === style);
    });
    return [...result].sort((a, b) => {
      if (sort === "Price: low to high") return a.price - b.price;
      if (sort === "Price: high to low") return b.price - a.price;
      return 0;
    });
  }, [query, style, sort]);

  return (
    <>
      <div className="filter-bar stay-filter-bar">
        <label className="filter-search">
          <Search size={17} />
          <span className="sr-only">Search stays</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Property or destination" />
        </label>
        <div className="stay-filter-selects">
          <label>
            <span className="sr-only">Stay style</span>
            <select value={style} onChange={(event) => setStyle(event.target.value)}>
              {stayStyles.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort properties</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              {["Curated", "Price: low to high", "Price: high to low"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
      </div>
      <p className="result-count">{filtered.length} stays · All rates are illustrative</p>
      {filtered.length ? (
        <div className="stay-grid">{filtered.map((item) => <StayCard key={item.name} item={item} />)}</div>
      ) : (
        <div className="empty-state">
          <h3>No stays match those filters.</h3>
          <p>Try a different property, destination, or stay style.</p>
          <button type="button" className="text-link" onClick={() => { setQuery(""); setStyle("All stays"); }}>
            Reset search <ArrowRight size={15} />
          </button>
        </div>
      )}
    </>
  );
}

export function StayCarousel() {
  const rail = useRef<HTMLDivElement>(null);
  function move(direction: "left" | "right") {
    rail.current?.scrollBy({ left: (direction === "right" ? 1 : -1) * Math.min(rail.current.clientWidth * 0.75, 720), behavior: "smooth" });
  }
  return (
    <div className="carousel-wrap">
      <div className="carousel-controls">
        <button type="button" aria-label="Previous stays" onClick={() => move("left")}><ArrowLeft size={18} /></button>
        <button type="button" aria-label="Next stays" onClick={() => move("right")}><ArrowRight size={18} /></button>
      </div>
      <div className="stay-carousel" ref={rail}>
        {stays.map((item) => <StayCard item={item} key={item.name} />)}
      </div>
    </div>
  );
}

export function ExperienceExplorer() {
  const [active, setActive] = useState("ALL");
  const categories = ["ALL", ...new Set(experiences.map((item) => item.category))];
  const filtered = active === "ALL" ? experiences : experiences.filter((item) => item.category === active);
  return (
    <>
      <div className="experience-tabs" aria-label="Filter experiences">
        {categories.map((category) => (
          <button key={category} type="button" className={active === category ? "active" : ""} onClick={() => setActive(category)}>
            {category}
          </button>
        ))}
      </div>
      <div className="experience-grid">
        {filtered.map((item, index) => (
          <Link
            className="experience-card"
            href="/destinations"
            key={item.name}
          >
            <div className="experience-card-image" style={{ backgroundImage: `url("${item.image}")` }} />
            <div className="experience-card-copy">
              <span className="card-location">{item.category} · 0{index + 1}</span>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="experience-reveal">Explore the feeling <ArrowRight size={16} /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
