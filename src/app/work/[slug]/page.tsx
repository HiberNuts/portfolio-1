import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, email } from "@/lib/content";
import { Header, Footer } from "@/components/shell";
import { ProductVisual } from "@/components/product-visual";
import { ImageViewer } from "@/components/image-viewer";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(project => project.slug === slug);
  if (!project) notFound();
  const title = `${project.name} — Engineering Case Study`;
  return {
    title, description: project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "website", locale: "en_IN", siteName: "Raghav Jindal",
      title: `${title} · Raghav Jindal`, description: project.summary, url: `/work/${slug}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Raghav Jindal — Engineer & builder" }],
    },
    twitter: { card: "summary_large_image", creator: "@hibernuts", images: ["/opengraph-image"], title: `${title} · Raghav Jindal`, description: project.summary },
  };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(project => project.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <div id="top"><Header/><main id="main" className="page-container case-study"><Link className="back-link" href="/#work">All selected work</Link><section className="case-hero"><h1>{project.name}</h1><p className="case-intro">{project.summary}</p><p className="case-outcome"><strong>{project.metric}</strong> {project.metricLabel}</p><div className="case-meta"><div><span>ROLE</span><strong>{project.role}</strong></div><div><span>PERIOD</span><strong>{project.period}</strong></div><div><span>STATUS</span><strong>{project.status}</strong></div>{project.url && <a className="button secondary" href={project.url} target="_blank" rel="noreferrer">{project.slug === "decentraclasses" ? "Archived website" : "Visit product"}<ArrowUpRight size={16}/></a>}</div></section><div className={`case-visual ${project.color}`}><ProductVisual slug={project.slug}/></div>
    <div className="case-layout"><aside className="case-sidebar"><a href="#context">Context</a><a href="#ownership">What I owned</a><a href="#system">Product workflow</a><a href="#considerations">Engineering focus</a><a href="#outcome">Outcome</a></aside><div className="case-prose"><section id="context"><h2>Context</h2><p>{project.problem}</p></section><section id="ownership"><h2>What I owned</h2><ul className="ownership-list">{project.ownership.map(item => <li key={item}>{item}</li>)}</ul><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></section><section id="system"><h2>Product workflow</h2><ol className="system-diagram">{project.steps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, "0")}</span>{step}</li>)}</ol></section><section id="considerations"><h2>Engineering focus</h2>{project.considerations.map(item => <article className="consideration" key={item.title}><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</section><section id="outcome"><h2>Outcome</h2><p>{project.result}</p></section></div></div>
    {project.image && <section className="case-extra"><h2>Product website</h2><ImageViewer src={project.image} alt={`${project.name} public website`} caption={project.caption}/></section>}
    <section className="case-next"><div><Link href={`/work/${next.slug}`}><h2>{next.name} <ArrowRight size={30}/></h2></Link></div><a className="text-link" href={`mailto:${email}?subject=${encodeURIComponent(`Let’s talk about ${project.name}`)}`}>Ask me about this build</a></section>
  </main><Footer/></div>;
}
