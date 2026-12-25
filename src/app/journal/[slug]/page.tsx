import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { stories } from "@/lib/content";
import { Eyebrow } from "@/components/cards";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  return story ? { title: story.title, description: story.excerpt } : {};
}

export default function StoryPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="route-fallback">A note from somewhere…</div>}>
      <StoryContent params={params} />
    </Suspense>
  );
}

async function StoryContent({ params }: Props) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) notFound();

  return (
    <article className="article-page">
      <div className="article-cover" style={{ backgroundImage: `url("${story.image}")` }}>
        <div className="article-cover-shade" />
        <Link className="article-back" href="/journal"><ArrowLeft size={14} /> BACK TO THE JOURNAL</Link>
        <div className="article-cover-copy">
          <Eyebrow light>{story.category} &nbsp; · &nbsp; {story.readTime.toUpperCase()}</Eyebrow>
          <h1>{story.title}</h1>
          <p>{story.excerpt}</p>
        </div>
        <span className="article-cover-foot">A VELORA FIELD NOTE &nbsp; / &nbsp; 01</span>
      </div>
      <div className="article-body">
        <aside><span>IN THIS STORY</span><p>On making a little room<br />for the unexpected.</p><Link href="/destinations">Find a place of your own <ArrowUpRight size={13} /></Link></aside>
        <div className="article-prose">
          <p className="article-lede">{story.excerpt}</p>
          {story.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="article-signoff"><span>END OF NOTE</span><span>KEEP WANDERING.</span></div>
        </div>
      </div>
      <div className="article-more">
        <span>THERE’S MORE OUT THERE</span>
        <Link href="/journal">Return to the journal <ArrowUpRight size={15} /></Link>
      </div>
    </article>
  );
}
