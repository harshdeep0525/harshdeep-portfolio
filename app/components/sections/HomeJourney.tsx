"use client";

import Image from "next/image";
import Link from "next/link";
import { approvedMetrics, contactEmail, creators, projects, processSteps, serviceGroups, whatsappUrl } from "@/app/content/site";
import { track } from "@/app/lib/analytics";
import ProjectForm from "../forms/ProjectForm";

function Arrow() { return <span aria-hidden="true">↗</span>; }
function SceneLabel({ index, label }: { index: string; label: string }) { return <div className="scene-label"><span>{index}</span><span>{label}</span></div>; }
function ServiceList({ items }: { items: readonly string[] }) { return <ul className="service-list">{items.map(item => <li key={item}>{item}</li>)}</ul>; }

export default function HomeJourney() {
  const featured = projects.filter(project => project.featured).slice(0, 3);
  return <main id="home-journey">
    <section id="hero" className="journey-section hero-section align-left" data-scene="hero">
      <div className="section-copy hero-copy">
        <SceneLabel index="00" label="The Connected Growth System" />
        <h1>I Build Digital Experiences <em>That Turn Attention Into Growth.</em></h1>
        <p className="lede">Conversion-focused websites, performance marketing campaigns and social media systems built to help ambitious businesses attract, engage and convert the right audience.</p>
        <div className="action-row"><Link href="/contact" className="button primary" onClick={() => track("hero_cta_click")}><span>Start a project</span><Arrow /></Link><Link href="/work" className="button text-button" onClick={() => track("view_work_click")}>View my work <Arrow /></Link></div>
        <div className="service-labels"><span>Website Development</span><span>Performance Marketing</span><span>Creator Growth</span><span>Growth Strategy</span></div>
        <div className="hero-metrics">{approvedMetrics.map(metric => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
      </div>
      <div className="scroll-cue"><span>Scroll to activate</span><i /></div>
    </section>

    <section id="problem" className="journey-section align-right" data-scene="problem"><div className="section-copy narrow">
      <SceneLabel index="01" label="The diagnosis" /><p className="statement">Attention is easy to lose.</p><h2>Growth Breaks When Experience, Traffic and Content <em>Don’t Work Together.</em></h2><p className="lede">A weak website wastes traffic. Poor targeting attracts the wrong audience. Inconsistent content fails to build trust.</p>
      <div className="diagnostic-line"><span>Experience</span><i /><span>Traffic</span><i /><span>Content</span></div>
    </div></section>

    <section id="services" className="journey-section align-left" data-scene="website-development"><div className="section-copy">
      <SceneLabel index="02" label={serviceGroups[0].eyebrow} /><h2>{serviceGroups[0].title}</h2><p className="lede">{serviceGroups[0].description}</p><ServiceList items={serviceGroups[0].items} />
      <Link href="/contact?service=website-development" className="button primary" onClick={() => track("website_cta_click")}><span>Build my website</span><Arrow /></Link>
    </div></section>

    <section className="journey-section align-right" data-scene="performance-marketing"><div className="section-copy">
      <SceneLabel index="03" label={serviceGroups[1].eyebrow} /><h2>{serviceGroups[1].title}</h2><p className="lede">{serviceGroups[1].description}</p><ServiceList items={serviceGroups[1].items} />
      <Link href="/contact?service=performance-marketing" className="button primary" onClick={() => track("marketing_cta_click")}><span>Scale my business</span><Arrow /></Link>
    </div></section>

    <section id="creator-growth" className="journey-section creator-section align-left" data-scene="creator-growth"><div className="section-copy">
      <SceneLabel index="04" label={serviceGroups[2].eyebrow} /><h2>{serviceGroups[2].title}</h2><p className="lede">I help creators and brands shape their profiles, content systems and social presence around consistent growth.</p><ServiceList items={serviceGroups[2].items} />
      <div className="creator-strip">{creators.map(creator => <article key={creator.slug}><Image src={creator.image} alt={creator.name} width={52} height={52} /><div><strong>{creator.name}</strong><span>{creator.niche}</span></div></article>)}</div>
      <Link href="/creator-growth" className="button primary" onClick={() => track("creator_growth_cta_click")}><span>Grow my profile</span><Arrow /></Link>
    </div></section>

    <section className="journey-section merge-section" data-scene="growth-system"><div className="merge-copy">
      <SceneLabel index="05" label="The connection" /><p>A strong website builds <em>credibility.</em></p><p>Qualified traffic creates <em>opportunity.</em></p><p>Consistent content builds <em>trust.</em></p><h2>I Connect All Three Into <em>One Growth System.</em></h2>
      <Link href="/services" className="button text-button">Explore the complete system <Arrow /></Link>
    </div></section>

    <section id="work" className="journey-section work-section" data-scene="work"><div className="work-heading"><SceneLabel index="06" label="Selected work" /><h2>Built Around <em>Real Business Goals.</em></h2><p>Project context from existing portfolio work. Results are shown only when they can be verified.</p></div>
      <div className="project-rail">{featured.map((project, index) => <article className="project-panel" key={project.slug}>
        <Link href={`/work/${project.slug}`} onClick={() => track("project_opened", { project: project.slug })} aria-label={`View ${project.name} case study`}>
          <div className="project-media"><Image src={project.image} alt={`${project.name} project identity`} fill sizes="(max-width: 700px) 85vw, 42vw" /><span>0{index + 1}</span></div>
          <div className="project-meta"><span>{project.industry}</span><h3>{project.name}</h3><p>{project.services.join(" · ")}</p><b>View case study <Arrow /></b></div>
        </Link>
      </article>)}</div>
      <Link href="/work" className="button primary work-all">Explore all projects <Arrow /></Link>
    </section>

    <section id="results" className="journey-section results-section" data-scene="results"><div className="section-copy wide"><SceneLabel index="07" label="Credibility" /><h2>Practical Experience Across <em>Growth, Sales and Delivery.</em></h2><div className="metric-grid">{approvedMetrics.map(metric => <article key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></article>)}</div><p className="metric-context">Generated, handled and worked across lead pipelines exceeding 100,000 prospects through education, sales and business-growth roles.</p></div></section>

    <section id="process" className="journey-section align-left" data-scene="process"><div className="section-copy wide"><SceneLabel index="08" label="The method" /><h2>Strategy First. <em>Execution Without Guesswork.</em></h2><div className="process-grid">{processSteps.map(([title, description], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>

    <section id="about" className="journey-section align-right about-section" data-scene="about"><div className="portrait-panel"><Image src="/assets/profile/harshdeep.jpg" alt="Harshdeep Singh Channa" fill sizes="(max-width: 800px) 80vw, 32vw" priority={false} /></div><div className="section-copy narrow"><SceneLabel index="09" label="The partner" /><h2>One Partner for Experience, <em>Technology and Growth.</em></h2><p className="lede">I’m Harshdeep Singh Channa, a digital growth professional with experience across websites, advertising, sales, startups and business operations. I combine creative execution with practical growth strategy to help businesses build stronger digital systems.</p><Link href="/about" className="button text-button">Know more about me <Arrow /></Link></div></section>

    <section id="contact" className="journey-section final-section" data-scene="contact"><div className="final-heading"><SceneLabel index="10" label="Ready" /><h2>Let’s Build Your <em>Next Growth System.</em></h2><p>Tell me what you’re building, where you’re stuck and what meaningful growth looks like for your business.</p></div><ProjectForm compact /><div className="contact-actions"><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => track("whatsapp_click")}>WhatsApp ↗</a><a href={`mailto:${contactEmail}`} onClick={() => track("email_click")}>Email Harshdeep ↗</a>{process.env.NEXT_PUBLIC_CALENDAR_URL && <a href={process.env.NEXT_PUBLIC_CALENDAR_URL} onClick={() => track("strategy_call_click")}>Book a strategy call ↗</a>}</div></section>
  </main>;
}
