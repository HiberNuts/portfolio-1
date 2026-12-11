import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { Header, Footer, SectionHeading } from "@/components/shell";
import { ProductVisual } from "@/components/product-visual";
import { HeroBanner, JourneyArt, WorkflowArt, OwnershipArt, ProgressArt, ContactArt } from "@/components/art";
import { GitHubActivity } from "@/components/github-activity";
import { CopyEmail } from "@/components/copy-email";
import { projects, moreProjects, experience, principles, email, github, whatsapp } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_IN", siteName: "Raghav Jindal", url: "/",
    title: "Raghav Jindal — Backend & AI Product Engineer",
    description: "Backend-first engineer in Bengaluru building voice AI, payment systems, and products from first version through production.",
  },
};

const principleArt = [WorkflowArt, OwnershipArt, ProgressArt];

export default function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.raghav.works";
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: new URL("/", siteUrl).href,
    name: "Raghav Jindal — Backend & AI Product Engineer",
    mainEntity: {
      "@type": "Person", "@id": new URL("/#person", siteUrl).href,
      name: "Raghav Jindal", url: new URL("/", siteUrl).href,
      image: new URL("/portrait.png", siteUrl).href,
      jobTitle: "Backend-first product engineer",
      sameAs: [github, "https://x.com/hibernuts"],
      homeLocation: { "@type": "City", name: "Bengaluru" },
    },
  };
  const [featured, ...rest] = projects;
  const card = (project: typeof projects[number], big: boolean) => <Link className={`r-project ${project.color} ${big ? "featured" : ""}`} key={project.slug} href={`/work/${project.slug}`}>
    <div className="r-project-art"><ProductVisual slug={project.slug}/></div>
    <div className="r-project-copy">
      <h3>{project.name}</h3>
      <p className="r-project-summary">{project.summary}</p>
      {big && <div className="r-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
      <div className="r-project-bottom"><div><strong>{project.metric}</strong><span>{project.metricLabel}</span></div><span className="r-link">Inside the build</span></div>
    </div>
  </Link>;

  return <div id="top" className="r-page"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}/><Header/><main id="main">
    <section className="r-wrap r-hero" aria-labelledby="intro-title">
      <div className="r-hero-copy">
        <h1 id="intro-title">I build software<br/>that stays <span className="r-serif r-accent">dependable.</span></h1>
        <p className="r-hero-description">I’m Raghav, a backend-first engineer in Bengaluru. I work on voice AI and payment systems from the first version through production.</p>
        <div className="r-actions"><a className="r-pill dark big" href="#work">Explore my work</a><a className="r-pill light big" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé <Download size={16}/></a></div>
      </div>
      <figure className="r-portrait">
        <div className="r-portrait-card"><div className="r-portrait-photo"><Image src="/portrait-pixel.png" alt="Raghav Jindal wearing pixel sunglasses" fill priority sizes="300px"/></div></div>
      </figure>
    </section>

    <section className="r-wrap r-banner" aria-label="What I build"><HeroBanner/></section>

    <section className="r-wrap" aria-label="Selected project outcomes"><div className="r-proof">
      <div><strong>1,000+<span className="r-serif violet">/day</span></strong><p>Pilot calls · VoiceGrid</p></div>
      <div><strong>$100K+<span className="r-serif mint">/mo</span></strong><p>Payment volume · Fundlio</p></div>
      <div><strong>100K+<span className="r-serif blue">students</span></strong><p>Tamil Nadu counselling platform</p></div>
    </div></section>

    <section id="work" className="r-wrap r-section"><SectionHeading title="Selected" accent="work"/>
      {card(featured, true)}
      <div className="r-project-pair">{rest.map(project => card(project, false))}</div>
    </section>

    <section id="journey" className="r-wrap r-section r-journey">
      <div className="r-journey-intro"><SectionHeading title="Where I’ve" accent="worked"/><JourneyArt className="r-journey-art"/><a className="r-link" href="/resume.pdf" target="_blank" rel="noreferrer">Full résumé</a></div>
      <ol className="r-timeline">{experience.map(job => <li key={job.company}>
        <span className={`r-badge ${job.color}`} aria-hidden="true">{job.letter}</span>
        <div className="r-timeline-body"><p><strong>{job.company}</strong> <span>· {job.role}</span></p><p className="r-timeline-desc">{job.description}</p><details><summary>More detail</summary><p>{job.detail}</p></details></div>
        <span className="r-timeline-date">{job.date}<br/>{job.location}</span>
      </li>)}</ol>
    </section>

    <section id="more-work" className="r-wrap r-section"><SectionHeading title="More" accent="projects"/>
      <div className="r-more">{moreProjects.map(project => { const Card = project.href ? "a" : "article"; return <Card className={`r-more-card ${project.href ? "" : "static"}`} key={project.name} {...(project.href ? { href: project.href, target: "_blank", rel: "noreferrer" } : {})}>
        <span className="r-more-status">{project.status}</span>
        <h3>{project.name}{project.href && <ArrowUpRight size={17}/>}</h3><p>{project.summary}</p><span className="r-more-tech">{project.tech}</span>
      </Card>; })}</div>
    </section>

    <section id="philosophy" className="r-wrap r-section"><SectionHeading title="How I approach" accent="the work"/>
      <div className="r-principles">{principles.map((principle, i) => { const Art = principleArt[i] ?? WorkflowArt; return <article key={principle.title}><Art className="r-principle-art"/><h3>{principle.title}</h3><p>{principle.text}</p></article>; })}</div>
    </section>

    <section id="github" className="r-wrap r-section"><SectionHeading title="GitHub" accent="activity"><a className="r-link" href={github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16}/></a></SectionHeading><GitHubActivity/></section>

    <section id="about" className="r-wrap r-section r-about">
      <div><SectionHeading title="About" accent="me"/><p>I’m Raghav, a backend-first engineer based in Bengaluru. I started building while studying information technology and went on to work with founders taking early products from idea to production.</p><p>The stack keeps changing, and I’m fine with that. Give me a real problem, enough context, and ownership of the outcome, and I’ll figure out the rest.</p><div className="r-about-links"><a className="r-link" href={`mailto:${email}`}>Email me</a><a className="r-link" href="https://x.com/hibernuts" target="_blank" rel="noreferrer">Find me on X <ArrowUpRight size={16}/></a></div></div>
      <div className="r-about-cards">
        <div className="r-credential peach"><h3>10+ hackathons</h3><p>Wins at ETH India · ETH Singapore</p></div>
        <div className="r-credential violet"><h3>B.Tech, IT</h3><p>Government College of Technology · 2020–2024 · 8.6 CGPA</p></div>
        <div className="r-toolbox"><div>{["TypeScript", "Node.js", "PostgreSQL", "Redis", "React", "Next.js", "AWS", "Docker"].map(tool => <span key={tool}>{tool}</span>)}</div></div>
      </div>
    </section>

    <section id="contact" className="r-wrap r-section"><div className="r-contact">
      <ContactArt className="r-contact-art"/>
      <div className="r-contact-copy">
        <h2>Let’s <span className="r-serif">talk.</span></h2>
        <p>I’d love to hear what your team is building and see where I could help.</p>
        <div className="r-actions"><a className="r-pill cream big" href={`mailto:${email}`}>{email}</a><a className="r-pill ghost big" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><CopyEmail/></div>
      </div>
    </div></section>
  </main><Footer/></div>;
}
