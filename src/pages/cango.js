import React from "react";
import { Page, Seo } from "gatsby-theme-portfolio-minimal";
import "./cango.css";

function Screenshot({ src, alt, caption, eager = false }) {
  return (
    <figure className="cango-shot">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${alt} at full size`}
      >
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function ScreenshotStack({ images }) {
  const [main, detail] = images;

  return (
    <figure className="cango-shot cango-shot-stack">
      <div className="cango-shot-stage">
        {[main, detail].map((image, index) => (
          <a
            key={image.src}
            className={index === 0 ? "cango-shot-main" : "cango-shot-detail"}
            href={image.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${image.alt} at full size`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
          </a>
        ))}
      </div>

      <figcaption>
        {main.caption} {detail.caption}
      </figcaption>
    </figure>
  );
}

const painPoints = [
  {
    icon: "🔎",
    title: "Information overload.",
    description: "Relevant events were difficult to find.",
  },
  {
    icon: "👥",
    title: "Social uncertainty.",
    description: "Students wanted to know who else was attending.",
  },
  {
    icon: "📅",
    title: "Forgetfulness.",
    description: "Interesting events were easily forgotten.",
  },
  {
    icon: "📣",
    title: "Limited visibility.",
    description: "Smaller clubs struggled to reach new audiences.",
  },
  {
    icon: "🔒",
    title: "Privacy.",
    description: "Students wanted control over who could see their plans.",
  },
];

const objectives = [
  {
    title: "Relevance",
    description: "Help students discover events aligned with their interests.",
  },
  {
    title: "Connection",
    description: "Make attending events a more social experience.",
  },
  {
    title: "Discoverability",
    description: "Give student organizations better visibility.",
  },
];

const decisions = [
  {
    title: "Balancing relevance with discovery",
    description: (
      <>
        Students struggled to find <u>events relevant to their interests</u>. We
        designed a recommendation system that ranks events based on student
        interests, friend activity, and feedback from past events. The Try
        Something New feature encourages exploration beyond their usual
        preferences.
      </>
    ),
    images: [
      {
        src: "/images/CanGo/1.png",
        alt: "CanGo personalized event recommendations",
        caption: "Personalized event discovery.",
      },
      {
        src: "/images/CanGo/3.png",
        alt: "CanGo profile customization",
        caption: "Interest tags and event history inform recommendations.",
      },
    ],
  },
  {
    title: "Making discovery social",
    overlay: true,
    description: (
      <>
        Students wanted to know <u>who else was attending</u> before deciding
        whether to go. We introduced friend lists, attendance tracking,
        invitations, and opt-in matching to help students coordinate plans and
        form new connections through shared interests.
      </>
    ),
    images: [
      {
        src: "/images/CanGo/5.png",
        alt: "CanGo friending interface",
        caption: "Connecting with other students.",
      },
      {
        src: "/images/CanGo/8.png",
        alt: "CanGo friends event activity",
        caption: "Discovering events that friends are attending.",
      },
    ],
  },
  {
    title: "From discovery to attendance",
    description: (
      <>
        Interesting events were often forgotten after discovery. Integrated
        event details, RSVPs, personal event history, and Google Calendar
        synchronization help students{" "}
        <u>turn initial interest into concrete plans</u>.
      </>
    ),
    images: [
      {
        src: "/images/CanGo/4.png",
        alt: "CanGo event details and RSVP interface",
        caption: "Event information, attendance, and calendar integration.",
      },
    ],
  },
  {
    title: "Empowering event organizers",
    overlay: true,
    description: (
      <>
        Smaller student organizations struggled to reach new audiences. We
        enabled students and organizations to{" "}
        <u>publish and categorize their own events</u>, giving them an
        alternative to traditional university communications.
      </>
    ),
    images: [
      {
        src: "/images/CanGo/10.png",
        alt: "CanGo event creation interface",
        caption: "Creating and publishing campus events.",
      },
      {
        src: "/images/CanGo/9.png",
        alt: "CanGo event management interface",
        caption: "Managing event information.",
      },
    ],
  },
];

const nextSteps = [
  {
    title: "Event supply",
    description:
      "Automatically populate the feed with events from public calendars and student organization websites.",
  },
  {
    title: "Moderation",
    description:
      "Introduce flagging and review mechanisms to prevent spam and inappropriate event listings.",
  },
  {
    title: "Feedback",
    description:
      "Collect short post-event surveys to improve personalized recommendations.",
  },
  {
    title: "Scalability",
    description:
      "Optimize feed ranking and friend recommendations as the user base grows.",
  },
];

export default function CanGo() {
  return (
    <>
      <Seo title="CanGo" />

      <Page useSplashScreenAnimation>
        <article className="cango-wrapper">
          {/* HERO */}

          <header className="cango-hero">
            <h1>
              CanGo
              <span className="cango-star star-1" aria-hidden="true" />
              <span className="cango-star star-2" aria-hidden="true" />
              <span className="cango-star star-3" aria-hidden="true" />
              <span className="cango-star star-4" aria-hidden="true" />
            </h1>

            <p className="cango-tagline">
              Find campus events worth going to, and people to go with.
            </p>

            <p className="cango-intro">
              A personalized campus event discovery platform for Brown and RISD
              students.
            </p>

            <div className="cango-actions">
              <a
                href="https://github.com/Skitty1238/CanGo"
                target="_blank"
                rel="noopener noreferrer"
              >
                View GitHub ↗
              </a>

              <a
                href="https://www.figma.com/design/mzuq9gmke7iAjvfS4J8QGy/CanGo?node-id=0-1&p=f"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Figma ↗
              </a>
            </div>

            <Screenshot
              src="/images/CanGo/homepage.png"
              alt="CanGo homepage"
              caption="The CanGo landing page."
              eager
            />

            <dl className="cango-overview">
              <div>
                <dt>My role</dt>
                <dd>
                  User research, product scoping, UX/UI design, frontend
                  development
                </dd>
              </div>

              <div>
                <dt>Tools</dt>
                <dd>Figma, React, TypeScript, Java, Clerk</dd>
              </div>
            </dl>
          </header>

          {/* PROBLEM & RESEARCH */}

          <section className="cango-section">
            <div className="cango-prose">
              <h2>The Problem</h2>

              <p>
                My peers and I kept missing campus events that got buried in
                emails and newsletters. To better understand why, I interviewed
                students across class years and members of student
                organizations.
              </p>

              <ul className="cango-insights">
                {painPoints.map((point) => (
                  <li key={point.title}>
                    <span aria-hidden="true">{point.icon}</span>
                    <span>
                      <strong>{point.title}</strong> {point.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* PRODUCT STRATEGY */}

          <section className="cango-section">
            <div className="cango-prose">
              <h2>Product Strategy</h2>

              <p>
                We distilled our interview findings into three core product
                objectives that guided feature prioritization and design, with
                privacy and ease of planning informing decisions throughout the
                experience.
              </p>
            </div>

            <div className="cango-strategy">
              {objectives.map((objective) => (
                <div className="cango-objective" key={objective.title}>
                  <h3>{objective.title}</h3>
                  <p>{objective.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* PRODUCT DECISIONS */}

          <section className="cango-section">
            <div className="cango-prose">
              <h2>Product Decisions</h2>

              <p>
                I translated our product requirements into interface designs and
                developed the frontend, working with my teammates to integrate
                the recommendation system and supporting functionality.
              </p>
            </div>

            <div className="cango-decisions">
              {decisions.map((decision) => (
                <article className="cango-decision" key={decision.title}>
                  <div className="cango-prose">
                    <h3>{decision.title}</h3>
                    <p>{decision.description}</p>
                  </div>

                  {decision.overlay ? (
                    <ScreenshotStack images={decision.images} />
                  ) : (
                    <div
                      className={
                        decision.images.length > 1
                          ? "cango-gallery cango-gallery-pair"
                          : "cango-gallery"
                      }
                    >
                      {decision.images.map((image) => (
                        <Screenshot key={image.src} {...image} />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* PRIVACY */}

          <section className="cango-section">
            <div className="cango-trust cango-trust-layout">
              <div>
                <h2>Designing for Trust</h2>

                <p>
                  Students wanted <u>control over who could see their plans</u>.
                  We restricted access to Brown and RISD email addresses through
                  Clerk authentication and limited visibility of RSVP activity
                  and event history to friends.
                </p>
              </div>

              <Screenshot
                src="/images/CanGo/clerkerror.png"
                alt="CanGo university email authentication"
                caption="Access restricted to university email addresses."
              />
            </div>
          </section>

          {/* OUTCOME & TAKEAWAYS */}

          <section className="cango-section">
            <div className="cango-prose">
              <h2>Outcome &amp; Takeaways</h2>

              <p>
                We built a working prototype that takes students from
                discovering an event to coordinating with friends, RSVPing, and
                adding it to their calendar within one platform.
              </p>

              <p>
                A key takeaway from our interviews was that{" "}
                <u>event discovery alone wasn't enough</u>. Students also needed
                the social context to decide whether to attend and a convenient
                way to follow through on those plans.
              </p>
            </div>
          </section>

          {/* NEXT STEPS */}

          <section className="cango-section">
            <div className="cango-prose">
              <h2>What's Needed Before Launch</h2>

              <p>
                Before opening CanGo to the wider campus community, I'd
                prioritize four areas:
              </p>
            </div>

            <ol className="cango-next-steps">
              {nextSteps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}.</strong> {step.description}
                </li>
              ))}
            </ol>
          </section>

          {/* TEAM & NAVIGATION */}

          <footer className="cango-footer">
            <div>
              <h3>Project Team</h3>

              <p>Aarav Kumar · Christopher Ho · Grace Wang · Nathan Phan</p>
            </div>

            <a className="cango-back" href="/#projects">
              Back to projects
            </a>
          </footer>
        </article>
      </Page>
    </>
  );
}
