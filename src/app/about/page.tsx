import type { Metadata } from "next";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { Eyebrow, SectionHeading } from "@/components/cards";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Meet VELORA: a considered collection for people who travel by feeling.",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-image" />
        <div className="about-hero-copy">
          <Eyebrow light>A NOTE FROM US</Eyebrow>
          <h1>We believe<br />the world is<br /><em>still full of wonder.</em></h1>
          <span>VELORA · MADE FOR THE WAY YOU FEEL</span>
        </div>
        <span className="about-hero-index">SOMEWHERE, ALWAYS.</span>
      </section>
      <section className="about-story section-pad">
        <div className="about-story-aside"><Eyebrow>WHY WE’RE HERE</Eyebrow><span>01 / A DIFFERENT KIND OF MAP</span></div>
        <div className="about-story-main">
          <h2>Travel is not about<br />how far you go.<br />It’s about <em>how it feels.</em></h2>
          <p>VELORA began with a simple idea: the best trips are the ones that make you feel more like yourself. Not the ones with the longest checklist or the most photographed view. The ones with room for a second coffee, a wrong turn, and the unexpected.</p>
          <p>We collect places with a point of view: stays that know where they are, experiences that bring you a little closer, and destinations that stay in your mind long after you’ve come home.</p>
          <span className="signature">With wonder, <i>the VELORA team</i></span>
        </div>
      </section>
      <section className="about-image-band">
        <div className="about-band-image" />
        <span>TAKE THE LONG WAY.</span>
        <span>THERE IS NO ONE WAY TO GET THERE.</span>
      </section>
      <section className="about-values section-pad">
        <SectionHeading eyebrow="WHAT WE HOLD CLOSE" title={<>A few things we<br /><em>believe in.</em></>} />
        <div className="values-list">
          <article><span>01</span><h3>Less, but more meaningful.</h3><p>We choose considered places over endless lists. Every recommendation should earn its place here.</p></article>
          <article><span>02</span><h3>Go with curiosity.</h3><p>The best moments rarely happen on schedule. Leave a little space for the ones you didn’t plan.</p></article>
          <article><span>03</span><h3>Travel is personal.</h3><p>There is no single right way to see the world. There is only the way that feels like yours.</p></article>
        </div>
      </section>
      <section className="about-cta">
        <div><Eyebrow light>WHENEVER YOU’RE READY</Eyebrow><h2>The world is<br /><em>waiting.</em></h2></div>
        <Link href="/destinations" className="light-link">Find your elsewhere <MoveRight size={16} /></Link>
      </section>
    </>
  );
}
