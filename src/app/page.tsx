import Link from "next/link";
import { SignupForm } from "@/components/SignupForm";
import { WorkShowcase } from "@/components/WorkShowcase";

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dots" aria-hidden="true">
                <span className="dot dot-coral" />
                <span className="dot dot-green" />
                <span className="dot dot-marigold" />
              </span>
              UK software house
            </p>

            <h1 id="hero-heading">Software for family, people, and growth.</h1>

            <p className="hero-lead">
              Vatatu Limited is a UK software house building products, bespoke web applications,
              APIs, and cloud platforms. We plan, we deliver, and we offer ongoing support.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Start a project
              </a>
              <a href="#work" className="btn btn-secondary">
                See our work
              </a>
            </div>

            <p className="hero-sublink">
              Interested in Kept limited trials?{" "}
              <a href="#updates">Join the product update list</a>.
            </p>
          </div>

          <aside className="hero-visual" aria-label="Vatatu brand mark and focus areas">
            <svg
              className="hero-mark"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 120 120"
              width="120"
              height="120"
              role="img"
              aria-label="Vatatu mark, two brackets with three rising dots"
            >
              <title>Vatatu mark</title>
              <g transform="translate(0 0) scale(1.0)">
                <polyline
                  points="32,34 12,60 32,86"
                  fill="none"
                  stroke="#F6F4EF"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points="88,34 108,60 88,86"
                  fill="none"
                  stroke="#F6F4EF"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle className="dot-anim-3" cx="60" cy="43" r="6.5" fill="#E2A229" />
                <circle className="dot-anim-2" cx="60" cy="60" r="6.5" fill="#3FA37F" />
                <circle className="dot-anim-1" cx="60" cy="77" r="6.5" fill="#E0674A" />
              </g>
            </svg>

            <ul className="hero-pillars">
              <li>
                <span className="dot dot-coral" aria-hidden="true" />
                <span>
                  <strong>Family</strong> apps that keep everyday life calm, starting with Kept.
                </span>
              </li>
              <li>
                <span className="dot dot-green" aria-hidden="true" />
                <span>
                  <strong>People</strong> platforms and intelligence tools built around real users.
                </span>
              </li>
              <li>
                <span className="dot dot-marigold" aria-hidden="true" />
                <span>
                  <strong>Growth</strong> through bespoke web applications, APIs, and cloud
                  platforms built to scale.
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="proof-strip" aria-label="Proof at a glance">
        <div className="container">
          <div className="proof-grid">
            <div className="proof-card">
              <span className="proof-accent green" aria-hidden="true" />
              <p className="proof-value">1.7M+</p>
              <p className="proof-label">
                Daily-refreshed profiles indexed on Chikara Intelligence
              </p>
            </div>

            <div className="proof-card">
              <span className="proof-accent marigold" aria-hidden="true" />
              <p className="proof-value">5M+</p>
              <p className="proof-label">
                Global public and private organisations tracked in production
              </p>
            </div>

            <div className="proof-card">
              <span className="proof-accent coral" aria-hidden="true" />
              <p className="proof-value">GDS &amp; FHIR</p>
              <p className="proof-label">
                UK public-sector and healthcare API standards delivered live
              </p>
            </div>

            <div className="proof-card">
              <span className="proof-accent chalk" aria-hidden="true" />
              <p className="proof-value">End to end</p>
              <p className="proof-label">
                Plan, deliver, and ongoing cloud support from senior engineers
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="working-on" aria-labelledby="working-on-heading">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">
              <span className="eyebrow-dots" aria-hidden="true">
                <span className="dot dot-coral" />
                <span className="dot dot-green" />
                <span className="dot dot-marigold" />
              </span>
              What we&apos;re working on
            </p>
            <h2 id="working-on-heading">Own products and full-stack delivery for any team.</h2>
            <p>
              We build and operate our own software products in-house, and we have the capacity to
              plan, deliver, and support production software for any organisation that visits us.
            </p>
          </div>

          <div className="grid-3">
            <article className="card card-featured">
              <div className="card-top">
                <span className="badge">
                  <span className="dot dot-coral" aria-hidden="true" />
                  Ventures
                </span>
                <span className="card-meta">In-house products</span>
              </div>
              <h3>Kept &amp; Chikara Intelligence</h3>
              <p className="card-body">
                We build and run our own products from idea to production, including Kept (our
                family, community, and SEND organiser app in limited trials) and Chikara
                Intelligence (a live B2B people and organisation intelligence platform).
              </p>
              <ul className="card-list">
                <li>Kept in limited trials for calm family and SEND planning</li>
                <li>Chikara Intelligence tracking millions of live profiles and signals</li>
                <li>Product strategy, engineering, and cloud operations in-house</li>
              </ul>
            </article>

            <article className="card">
              <div className="card-top">
                <span className="badge">
                  <span className="dot dot-green" aria-hidden="true" />
                  Client delivery
                </span>
                <span className="card-meta">Web &amp; platforms</span>
              </div>
              <h3>Web applications and bespoke platforms</h3>
              <p className="card-body">
                From fast marketing websites to multi-tenant SaaS platforms, client portals, and
                internal operational tools, we build reliable software shaped around how your
                organisation works.
              </p>
              <ul className="card-list">
                <li>Production web applications, portals, and responsive sites</li>
                <li>Multi-tenant SaaS and bespoke operational software</li>
                <li>Accessible interfaces built for speed and long-term clarity</li>
              </ul>
            </article>

            <article className="card">
              <div className="card-top">
                <span className="badge">
                  <span className="dot dot-marigold" aria-hidden="true" />
                  Client delivery
                </span>
                <span className="card-meta">Cloud, APIs &amp; AI</span>
              </div>
              <h3>APIs, cloud systems, and AI workflows</h3>
              <p className="card-body">
                We design and deliver load-bearing APIs, AWS cloud backends, data pipelines, and
                practical AI automation with the engineering rigour required for demanding
                environments.
              </p>
              <ul className="card-list">
                <li>REST APIs, third-party integrations, and legacy modernisation</li>
                <li>AWS serverless and container architecture built to scale</li>
                <li>Ongoing support, maintenance, and post-launch iteration</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="work" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">
              <span className="eyebrow-dots" aria-hidden="true">
                <span className="dot dot-coral" />
                <span className="dot dot-green" />
                <span className="dot dot-marigold" />
              </span>
              Selected work
            </p>
            <h2 id="work-heading">Ventures we build. Platforms we deliver.</h2>
            <p>
              Our in-house ventures sit in one track, and our external client and contract
              engineering sits in another. Filter below to inspect each side.
            </p>
          </div>

          <WorkShowcase />

          <p className="nda-note">
            Client names and organisations covered by non-disclosure agreements stay generic here
            unless we have written permission to publish them.
          </p>
        </div>
      </section>

      <section className="section" id="why-vatatu" aria-labelledby="why-heading">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">
              <span className="eyebrow-dots" aria-hidden="true">
                <span className="dot dot-coral" />
                <span className="dot dot-green" />
                <span className="dot dot-marigold" />
              </span>
              Why Vatatu?
            </p>
            <h2 id="why-heading">We plan, we deliver, and we stay around to support it.</h2>
            <p>
              Good software is not finished on launch day. Everything we build follows three clear
              stages, handled directly by senior engineers from start to finish.
            </p>
          </div>

          <div className="why-grid">
            <article className="why-card">
              <div className="why-top">
                <span className="why-accent coral" aria-hidden="true" />
                <span className="why-step">01</span>
              </div>
              <h3>We plan</h3>
              <p className="card-body">
                We start by understanding your business, your users, and the problem worth solving.
                You get a clear scope, honest timelines, and practical architecture before a line of
                code is written.
              </p>
            </article>

            <article className="why-card">
              <div className="why-top">
                <span className="why-accent green" aria-hidden="true" />
                <span className="why-step">02</span>
              </div>
              <h3>We deliver</h3>
              <p className="card-body">
                We build and ship in steady, visible steps with no hand-offs or agency layers. You
                work directly with the engineers writing the software, using proven cloud
                foundations built for production.
              </p>
            </article>

            <article className="why-card">
              <div className="why-top">
                <span className="why-accent marigold" aria-hidden="true" />
                <span className="why-step">03</span>
              </div>
              <h3>Ongoing support</h3>
              <p className="card-body">
                We do not disappear once your site or app goes live. We stay on hand for updates,
                improvements, hosting care, and day-to-day support as your business grows.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="updates" aria-labelledby="updates-heading">
        <div className="container">
          <div className="updates-band">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dots" aria-hidden="true">
                  <span className="dot dot-coral" />
                  <span className="dot dot-green" />
                  <span className="dot dot-marigold" />
                </span>
                Product updates
              </p>
              <h2 id="updates-heading">Follow Kept limited trials and product notes.</h2>
              <p className="hero-lead">
                Leave your email to hear when new limited trial places open for Kept and when we
                share updates across Vatatu Limited.
              </p>
            </div>

            <SignupForm />
          </div>
        </div>
      </section>

      <section className="section" id="contact" aria-labelledby="contact-heading">
        <div className="container">
          <div className="contact-band">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dots" aria-hidden="true">
                  <span className="dot dot-coral" />
                  <span className="dot dot-green" />
                  <span className="dot dot-marigold" />
                </span>
                Work with us
              </p>
              <h2 id="contact-heading">Have a project in mind?</h2>
              <p className="hero-lead">
                Whether you need a bespoke web application, an API, or a cloud platform, send a
                short note about what you are building and we will reply plainly.
              </p>

              <ul className="engagement-list" aria-label="Ways to work with Vatatu">
                <li>Fixed-scope product and platform builds</li>
                <li>Embedded senior contract engineering</li>
                <li>Ongoing support and cloud care</li>
              </ul>
            </div>

            <div className="contact-actions">
              <a href="mailto:hello@vatatu.co" className="btn btn-primary">
                Email hello@vatatu.co
              </a>
              <Link href="/#updates" className="btn btn-secondary">
                Join update list
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
