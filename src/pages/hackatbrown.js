import React, { useState } from "react";
import { Link } from "gatsby";
import { Page, Seo } from "gatsby-theme-portfolio-minimal";
import "./hackatbrown.css";

function ProjectImage({ file, alt, caption, eager = false }) {
  const [missing, setMissing] = useState(false);
  const src = `/images/HackAtBrown/${file}`;

  return (
    <figure className="hab-shot">
      {missing ? (
        <div className="hab-placeholder">
          <span>{alt}</span>
          <small>{file}</small>
        </div>
      ) : (
        <a href={src} target="_blank" rel="noopener noreferrer">
          <img
            src={src}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            onError={() => setMissing(true)}
          />
        </a>
      )}

      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function ProjectDemo({ file, alt, caption }) {
  const [missing, setMissing] = useState(false);

  return (
    <figure className="hab-demo">
      {missing ? (
        <div className="hab-placeholder">
          <span>{alt}</span>
          <small>{file}</small>
        </div>
      ) : (
        <div className="hab-demo-frame">
          <video
            src={`/images/HackAtBrown/${file}`}
            aria-label={alt}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setMissing(true)}
          />
        </div>
      )}

      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const oceanAssets = [
  { name: "Lighthouse", file: "lighthouse.webp", scale: 1.1 },
  { name: "Coral Reef", file: "coral.webp", scale: 0.85 },
  { name: "Treasure Coin", file: "coin.webp", scale: 0.5 },
  { name: "Shark", file: "shark.webp", scale: 0.85 },
  { name: "Jellyfish", file: "jellyfish.webp", scale: 0.85 },
  { name: "Submarine", file: "submarine.webp", scale: 1.2 },
  { name: "Sailor Bear", file: "bear.webp", scale: 1.25 },
  { name: "Treasure Crown", file: "crown.webp", scale: 0.72 },
  { name: "Octopus", file: "octopus.webp", scale: 0.85 },
  { name: "Squid", file: "squid.webp", scale: 0.95 },
  { name: "Anglerfish", file: "anglerfish.webp", scale: 0.95 },
];

function FanAsset({ asset, index, count, active, onSelect, onHover }) {
  const [missing, setMissing] = useState(false);

  const t = count > 1 ? (index / (count - 1)) * 2 - 1 : 0;

  return (
    <button
      type="button"
      className={`hab-fan-asset ${active ? "is-active" : ""}`}
      aria-label={asset.name}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(index)}
      onBlur={() => onHover(null)}
      onClick={() => onSelect(index)}
      style={{
        "--fan-x": `${50 + t * 41}%`,
        "--fan-y": `${53 + t * t * 17}%`,
        "--fan-shift": `${-t * Math.abs(t) ** 2 * 30}%`,
        "--fan-tilt": `${t * 14}deg`,
        "--fan-depth": Math.round(10 - Math.abs(t) * 9),
        "--fan-hit": `${82 / Math.max(count - 1, 1)}%`,
        "--asset-scale": asset.scale ?? 1,
      }}
    >
      <span className="hab-fan-visual">
        {missing ? (
          <span className="hab-asset-placeholder">{asset.name}</span>
        ) : (
          <img
            src={`/images/HackAtBrown/assets/${asset.file}`}
            alt=""
            onError={() => setMissing(true)}
          />
        )}
      </span>
    </button>
  );
}

function AssetCarousel() {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  const active = hovered ?? selected;

  return (
    <div className="hab-asset-showcase">
      <div className="hab-fan-scroll">
        <div className="hab-asset-fan">
          {oceanAssets.map((asset, index) => (
            <FanAsset
              key={asset.file}
              asset={asset}
              index={index}
              count={oceanAssets.length}
              active={active === index}
              onHover={setHovered}
              onSelect={(i) =>
                setSelected((previous) => (previous === i ? null : i))
              }
            />
          ))}
        </div>
      </div>

      <div className="hab-fan-label">
        {active !== null
          ? oceanAssets[active].name
          : "Explore our underwater world"}
      </div>

      <p className="hab-caption">
        Custom 3D models created by our design team.
      </p>
    </div>
  );
}

export default function HackAtBrown() {
  return (
    <>
      <Seo title="Hack@Brown" />

      <Page useSplashScreenAnimation>
        <div className="hab-wrapper">
          {/* Hero */}

          <section className="hab-hero">
            <h1 className="hab-title">
              Hack@Brown 2027
              <span className="hab-bubbles" aria-hidden="true">
                {Array.from({ length: 7 }, (_, i) => (
                  <span className="hab-bubble" key={i} />
                ))}
              </span>
            </h1>

            <p className="hab-tagline">
              Leading the design of an immersive, ocean-inspired hackathon
              experience.
            </p>

            <div className="hab-actions">
              <a
                href="https://hackatbrown.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore the live website ↗
              </a>
            </div>

            <ProjectDemo
              file="hero.mp4"
              alt="Hack@Brown 2027 landing page"
              eager
            />

            <dl className="hab-overview">
              <div>
                <dt>My Role</dt>
                <dd>
                  Design Team Lead · Leading a team of 10 designers across brand
                  strategy, web design, 2D and 3D asset creation, merchandise,
                  and marketing.
                </dd>
              </div>

              <div>
                <dt>Tools</dt>
                <dd>Figma, Blender, Illustrator, Procreate</dd>
              </div>
            </dl>

            <div className="hab-metrics">
              <div className="hab-metric">
                <strong>2,200+</strong>
                <span>Website visitors</span>
              </div>

              <div className="hab-metric">
                <strong>400+</strong>
                <span>Sign-ups</span>
              </div>

              <div className="hab-metric">
                <strong>$10k+</strong>
                <span>Sponsorship funding</span>
              </div>
            </div>
          </section>

          {/* Problem */}

          <section className="hab-section hab-prose">
            <h2>The Challenge</h2>

            <p>
              Hack@Brown brings together students of different backgrounds and
              experience levels for Brown University's annual hackathon. Every
              year, we develop a new visual identity that shapes the experience
              across its digital and physical touchpoints.
            </p>

            <p>
              Our challenge was to{" "}
              <u>create an engaging and recognizable identity</u> while ensuring
              that prospective hackers could easily understand the event,
              explore its opportunities, and register.
            </p>
          </section>

          {/* Design decisions */}

          <section className="hab-section">
            <h2>From Concept to Experience</h2>

            <div className="hab-decisions">
              {/* 01 — Brand vision */}

              <article className="hab-decision">
                <h3>Finding a theme with purpose</h3>

                <p>
                  We considered several creative directions, including
                  Storybook, centered around narrative, and Carnival, centered
                  around community. I facilitated collaborative moodboarding and
                  guided the team toward a shared visual direction.
                </p>

                <p>
                  We ultimately chose <strong>Ocean</strong> for its connection
                  to Rhode Island, the Ocean State, its creative potential, and
                  its ability to complement socially impactful hacking tracks
                  such as sustainability.
                </p>

                <div className="hab-gallery hab-gallery-pair">
                  <ProjectImage
                    file="moodboard.png"
                    alt="Early ocean theme moodboard"
                    caption="Exploring different interpretations of the ocean, from coastal landscapes to deep-sea environments."
                  />

                  <ProjectImage
                    file="design-system.png"
                    alt="Finalized Ocean design system"
                    caption="Our shared visual language: colors, typography, and logo."
                  />
                </div>

                <p>
                  Through collage and moodboarding, we narrowed our direction to
                  a colorful underwater world. We envisioned sea creatures as
                  guides throughout the website, treasure as a visual metaphor
                  for prizes and hacking tracks, and a gradual descent into the
                  ocean as visitors scroll. These elements reinforced the theme
                  while preserving Hack@Brown's lighthearted and welcoming
                  identity.
                </p>
              </article>

              {/* 02 — User experience */}

              <article className="hab-decision">
                <h3>Making exploration feel intuitive</h3>

                <p>
                  I led the synthesis of individual design concepts into a
                  unified website structure, from initial sketches through
                  high-fidelity prototyping. We wanted the website to feel like
                  a journey beneath the ocean. Rather than building an
                  unfamiliar navigation experience, we used natural vertical
                  scrolling to guide visitors from the surface into deeper
                  waters.
                </p>

                <p>
                  Everyone contributed initial sketches and ideas. Through
                  collective design reviews, I helped synthesize these concepts
                  into a shared website structure, low-fidelity wireframes, and
                  a list of assets to create.
                </p>

                <div className="hab-gallery hab-gallery-three">
                  <ProjectImage
                    file="sketch.png"
                    alt="Early website sketch"
                    caption="01 — Initial concept"
                  />

                  <ProjectImage
                    file="lofi.png"
                    alt="Low-fidelity website wireframe"
                    caption="02 — Low-fidelity layout"
                  />

                  <ProjectImage
                    file="hifi.png"
                    alt="High-fidelity website design"
                    caption="03 — High-fidelity design"
                  />
                </div>

                <p>
                  The final experience balances{" "}
                  <u>visual discovery with clear information hierarchy</u>.
                  Event dates and registration appear upfront, while persistent
                  section navigation helps visitors quickly find information
                  about the schedule, hacking tracks, and FAQs.
                </p>

                <p>
                  We also used themed interactions to make familiar interfaces
                  more engaging. The challenge was to ensure that these moments
                  of delight reinforced the functionality of each section.
                </p>

                <div className="hab-gallery hab-gallery-pair">
                  <ProjectDemo
                    file="faq-animation.mp4"
                    alt="Interactive anglerfish FAQ"
                    caption="The anglerfish's light follows the selected FAQ, drawing attention to the active question."
                  />

                  <ProjectDemo
                    file="submarine-animation.mp4"
                    alt="Animated submarine team gallery"
                    caption="A submarine transforms a conventional team gallery into a playful moment of discovery."
                  />
                </div>
              </article>

              {/* 03 — Art direction */}

              <article className="hab-decision">
                <h3>Building a cohesive underwater world</h3>

                <p>
                  With our creative direction established, I coordinated the
                  development of a custom library of 3D assets, assigning models
                  and website sections across the design team.
                </p>

                <p>
                  Through iterative group critiques, we refined the colors,
                  proportions, textures, and visual language of individual
                  assets, ensuring that work from ten different designers felt
                  like <u>part of the same underwater world</u>.
                </p>

                <AssetCarousel />

                <p>
                  Our finalized assets became the building blocks of the
                  high-fidelity website, bringing visual storytelling into
                  everything from the schedule to the team gallery.
                </p>
              </article>

              {/* 04 — Tradeoffs */}

              <article className="hab-decision">
                <h3>Balancing immersion with usability</h3>

                <p>
                  An immersive website is only valuable if visitors can
                  comfortably use it. Feedback from the previous hackathon
                  highlighted performance concerns associated with visually
                  demanding features.
                </p>

                <ul className="hab-tradeoffs">
                  <li>
                    <strong>Performance:</strong> We moved away from complex 3D
                    waves and resource-intensive interactive elements to
                    prioritize a smoother browsing experience.
                  </li>

                  <li>
                    <strong>Motion control:</strong> We introduced a Pause sea
                    life toggle so users could explore the website without
                    continuous ambient movement.
                  </li>

                  <li>
                    <strong>Usability:</strong> Core information remained
                    accessible through familiar patterns, including clearly
                    labeled navigation, readable content sections, and
                    expandable FAQs.
                  </li>
                </ul>

                <p>
                  The goal was not to maximize animation or interaction, but to{" "}
                  <u>make visual complexity serve the experience</u> rather than
                  compete with it.
                </p>

                <div className="hab-motion-demo">
                  <ProjectDemo
                    file="motion-control.mp4"
                    alt="Pause sea life accessibility control"
                    caption="Giving visitors control over ambient animation."
                  />
                </div>
              </article>

              {/* 05 — Brand extensions */}

              <article className="hab-decision">
                <h3>Extending the identity beyond the website</h3>

                <p>
                  I oversaw the translation of our visual identity across
                  merchandise, social media, and promotional materials, ensuring
                  consistency across touchpoints. The website was just one part
                  of the hackathon experience. We extended the same visual
                  language across merchandise, social media, and promotional
                  materials to maintain a recognizable identity before and
                  during the event.
                </p>

                <div className="hab-gallery hab-gallery-pair">
                  <ProjectImage
                    file="merch.png"
                    alt="Hack@Brown merchandise"
                    caption="2025 Hack@Brown merchandise (Theme: Arcade)"
                  />

                  <ProjectImage
                    file="social.png"
                    alt="Hack@Brown social media designs"
                    caption="Creating a cohesive presence across social media channels."
                  />
                </div>
              </article>
            </div>
          </section>

          {/* Leadership */}

          <section className="hab-section">
            <h2>Leading the Design Team</h2>

            <p>
              Managing a team of 10 designers required balancing individual
              creative ownership with a cohesive shared vision. I organized our
              workflow around three principles:
            </p>

            <div className="hab-principles">
              <article className="hab-principle">
                <h3>Collective Ideation</h3>

                <p>
                  Everyone contributed concepts and sketches before we narrowed
                  our direction through group discussion.
                </p>
              </article>

              <article className="hab-principle">
                <h3>Clear Ownership</h3>

                <p>
                  I assigned individual assets and website sections to establish
                  clear responsibilities and enable parallel progress.
                </p>
              </article>

              <article className="hab-principle">
                <h3>Continuous Feedback</h3>

                <p>
                  Weekly roundtable meetings provided space to share progress,
                  critique designs, and refine our work together.
                </p>
              </article>
            </div>

            <p className="hab-leadership-note">
              Once the high-fidelity designs were finalized, we handed them off
              to our development team to bring the experience to life.
            </p>
          </section>

          {/* Outcome */}

          <section className="hab-section">
            <h2>The Outcome</h2>

            <p>
              Ocean brought together a cohesive visual identity, an immersive
              website, and custom digital and physical assets for Hack@Brown
              2027.
            </p>

            <p>
              Even before the event, we surpassed the previous year's reported
              website reach, sign-ups, and sponsorship funding. Leading this
              project reinforced the importance of balancing creative ambition
              with usability, technical feasibility, and collective ownership.
            </p>

            <div className="hab-actions hab-outcome-actions">
              <a
                href="https://hackatbrown.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Dive into Hack@Brown 2027 ↗
              </a>
            </div>
          </section>

          <section className="hab-section">
            <h2>Previous Editions</h2>

            <p>
              I've also contributed to the design of previous editions of
              Hack@Brown, each with its own creative direction and visual
              identity.
            </p>

            <div className="hab-past-sites">
              <a
                href="https://2026.hackatbrown.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="hab-past-site"
              >
                <span>Hack@Brown 2026</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="https://2025.hackatbrown.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="hab-past-site"
              >
                <span>Hack@Brown 2025</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>

          {/* Footer */}

          <footer className="hab-footer">
            <Link to="/#projects" className="hab-back">
              Back to projects
            </Link>
          </footer>
        </div>
      </Page>
    </>
  );
}
