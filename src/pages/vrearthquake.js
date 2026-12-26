import React from "react";
import { Link } from "gatsby";
import { Page, Seo } from "gatsby-theme-portfolio-minimal";
import "./vrearthquake.css";

function ProjectImage({
  file,
  alt,
  caption,
  width,
  height,
  eager = false,
  clickable = false,
}) {
  const src = `/images/VREarthquake/${file}`;

  const image = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );

  return (
    <figure className="vreq-shot">
      {clickable ? (
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View full-size image: ${alt}`}
        >
          {image}
        </a>
      ) : (
        image
      )}

      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function VrEarthquake() {
  return (
    <>
      <Seo title="Haptic Earthquake Visualization" />

      <Page useSplashScreenAnimation>
        <div className="vreq-wrapper">
          {/* Hero */}

          <section className="vreq-hero">
            <h1 className="vreq-title">
              <span className="vreq-title-text">
                Haptic Earthquake Visualization
              </span>

              <span className="vreq-seismic-wave" aria-hidden="true" />
            </h1>

            <p className="vreq-tagline">
              Making complex seismic data easier to understand, explore, and
              feel.
            </p>

            <p className="vreq-intro">
              An interactive augmented reality application for Meta Quest,
              exploring how spatial visualization and haptic feedback influence
              data comprehension and engagement.
            </p>

            <div className="vreq-actions">
              <a
                href="https://github.com/Skitty1238/AREarthquake"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub ↗
              </a>
            </div>

            <ProjectImage
              file="vr.jpg"
              alt="Earthquake data visualized in augmented reality"
              caption="Exploring earthquake data from Indonesia's Sumatra region (2000–2025) in augmented reality."
              width={3840}
              height={2160}
              eager
            />

            <dl className="vreq-overview">
              <div>
                <dt>My Role</dt>
                <dd>
                  Product design, research, AR development, data processing, and
                  user testing.
                </dd>
              </div>

              <div>
                <dt>Tools</dt>
                <dd>Unity, Mapbox, Meta Quest, Python, Meta Haptics Studio</dd>
              </div>
            </dl>
          </section>

          {/* Problem */}

          <section className="vreq-section vreq-prose">
            <h2>The Problem</h2>

            <p>
              Conventional earthquake maps communicate geographic location
              effectively, but understanding relationships between depth,
              magnitude, and surrounding terrain can require considerable mental
              effort.
            </p>

            <p>
              Augmented reality offers an opportunity to make these
              relationships more intuitive. However, adding more dimensions,
              interactions, and sensory information also risks overwhelming
              users.
            </p>

            <p className="vreq-question">
              <u>
                How can we make complex seismic data more accessible without
                increasing cognitive load?
              </u>
            </p>
          </section>

          {/* Product decisions */}

          <section className="vreq-section">
            <h2>Key Product Decisions</h2>

            <div className="vreq-decisions">
              {/* Decision 1 */}

              <article className="vreq-decision">
                <h3>Making spatial relationships intuitive</h3>

                <p>
                  Rather than representing depth through abstract markers on a
                  flat map, I positioned earthquakes at their corresponding
                  depths within a 3D environment. Users can explore the map from
                  different perspectives, making{" "}
                  <u>relationships between location, depth, and terrain</u>{" "}
                  easier to investigate.
                </p>

                <p>
                  Interactive controls allow users to move and zoom the map,
                  change map styles, display fault lines, and exaggerate terrain
                  elevation.
                </p>

                <div className="vreq-gallery vreq-gallery-pair">
                  <ProjectImage
                    file="tabl-viz.jpg"
                    alt="Tabletop view of the earthquake visualization"
                    caption="A tabletop perspective for geographic exploration."
                    width={3840}
                    height={2160}
                  />

                  <ProjectImage
                    file="underside.jpg"
                    alt="Earthquake visualization viewed from underneath"
                    caption="An alternative perspective for exploring earthquake depth."
                    width={3840}
                    height={2160}
                  />
                </div>
              </article>

              {/* Decision 2 */}

              <article className="vreq-decision">
                <h3>Balancing information density and user control</h3>

                <p>
                  Showing every available variable simultaneously can introduce
                  unnecessary visual complexity. Conversely, simplifying the
                  visualization too much can limit meaningful exploration.
                </p>

                <p>
                  I introduced toggleable data layers for magnitude, depth,
                  depth error, and elevation, allowing users to{" "}
                  <u>choose how much information they engage with</u> rather
                  than imposing a single level of detail.
                </p>
              </article>

              {/* Decision 3 */}

              <article className="vreq-decision">
                <h3>Turning earthquake magnitude into a tactile experience</h3>

                <p>
                  Numerical values communicate magnitude precisely, but they can
                  feel abstract. I wanted to explore whether supplementing
                  visual information with physical sensations could make
                  differences between earthquakes more memorable.
                </p>

                <p>
                  By placing their controller on an earthquake epicenter, users
                  can hear its corresponding audio and experience vibrations
                  based on its magnitude and seismic waveform.
                </p>

                <div className="vreq-process">
                  <ProjectImage
                    file="haptics.png"
                    alt="Processing seismic waveforms for haptic feedback"
                    caption="Converting seismic waveform data into haptic feedback."
                    width={1137}
                    height={1000}
                  />

                  <div className="vreq-process-text">
                    <h4>From seismic data to haptics</h4>

                    <p>
                      Using waveform and audio data obtained through SAGE Wilber
                      3, I developed a Python script to adjust audio amplitudes
                      to match the recorded seismic waveform.
                    </p>

                    <p>
                      These outputs were converted into haptic files for Meta
                      Haptics Studio, providing a data-driven tactile
                      representation of each earthquake.
                    </p>
                  </div>
                </div>

                <p className="vreq-source">
                  Data sources: USGS Earthquake Catalog and SAGE Wilber 3.
                </p>
              </article>
            </div>
          </section>

          {/* User research */}

          <section className="vreq-section">
            <h2>Evaluating the Experience</h2>

            <p>
              To understand whether these design decisions improved the
              experience, I conducted an exploratory study with{" "}
              <u>10 participants</u>, comparing three visualization conditions.
            </p>

            <div className="vreq-modes">
              <article className="vreq-mode">
                <h3>2D Visualization</h3>
                <p>
                  A conventional flat visualization used as a baseline for
                  comparison.
                </p>
              </article>

              <article className="vreq-mode">
                <h3>Focused AR</h3>
                <p>
                  A simplified immersive visualization displaying scale and
                  magnitude, without toggles or haptic feedback.
                </p>
              </article>

              <article className="vreq-mode">
                <h3>Comprehensive AR</h3>
                <p>
                  A richer immersive experience with additional variables,
                  customizable controls, and haptic feedback.
                </p>
              </article>
            </div>

            <ProjectImage
              file="2D.png"
              alt="Conventional two-dimensional earthquake visualization"
              caption="The 2D visualization used for comparison with the immersive experience."
              width={2824}
              height={1470}
            />

            <p className="vreq-study-note">
              The study explored engagement, perceived comprehension, and
              recall, while investigating the tradeoff between simplicity and
              richer interaction.
            </p>
          </section>

          {/* Results */}

          <section className="vreq-section">
            <h2>What We Learned</h2>

            <ul className="vreq-findings">
              <li>
                <span aria-hidden="true">🌐</span>
                <div>
                  <strong>
                    Immersion helped participants make sense of the data.
                  </strong>
                  <p>
                    Participants strongly preferred AR over 2D, reporting
                    greater engagement, clearer understanding, and better
                    recall.
                  </p>
                </div>
              </li>

              <li>
                <span aria-hidden="true">🎛️</span>
                <div>
                  <strong>
                    Customization was valuable, but complexity had a cost.
                  </strong>
                  <p>
                    Most participants found toggleable layers helpful, although
                    some felt overwhelmed by the number of available controls.
                  </p>
                </div>
              </li>

              <li>
                <span aria-hidden="true">🤲</span>
                <div>
                  <strong>Haptics made the experience more memorable.</strong>
                  <p>
                    Participants used tactile feedback to compare earthquake
                    magnitudes, although some still needed visual cues to
                    distinguish intensity levels.
                  </p>
                </div>
              </li>

              <li>
                <span aria-hidden="true">🕹️</span>
                <div>
                  <strong>
                    Intuitive controls mattered as much as richer features.
                  </strong>
                  <p>
                    Button-based interactions were generally intuitive, while
                    trigger-based map movement caused confusion. Error bars were
                    useful but sometimes visually dense.
                  </p>
                </div>
              </li>
            </ul>

            <div className="vreq-gallery vreq-gallery-pair">
              <ProjectImage
                file="chart.jpg"
                alt="Participant study response chart"
                width={1200}
                height={742}
                clickable
              />

              <ProjectImage
                file="chart-1.jpg"
                alt="Participant study comparison chart"
                width={1200}
                height={742}
                clickable
              />
            </div>

            <p className="vreq-caption">
              Participant responses from the exploratory study (n = 10).
            </p>

            <details className="vreq-study-charts">
              <summary>View additional study results</summary>

              <div className="vreq-chart-content">
                <p className="vreq-caption">
                  Response scale: 1 = Strongly Disagree, 5 = Strongly Agree.
                </p>

                <ProjectImage
                  file="chart-2.jpg"
                  alt="Detailed participant questionnaire responses"
                  width={1280}
                  height={609}
                  clickable
                />

                <ProjectImage
                  file="chart-3.jpg"
                  alt="Additional participant questionnaire responses"
                  width={1280}
                  height={608}
                  clickable
                />

                <ProjectImage
                  file="chart-5.png"
                  alt="Comparison of focused and comprehensive visualization modes"
                  caption="Part 1: Focused AR. Part 2: Comprehensive AR."
                  width={1280}
                  height={718}
                  clickable
                />
              </div>
            </details>

            <div className="vreq-takeaway">
              <h3>Key Takeaway</h3>

              <p>
                The most valuable experience was not necessarily the one with
                the most features. Participants benefited from richer spatial
                and sensory information, but its usefulness depended on how
                easily they could interpret and control it.
              </p>
            </div>

            <p className="vreq-study-note">
              These findings are exploratory. Because the focused and
              comprehensive modes differed across several features, the study
              does not isolate the individual effects of haptics or
              customization.
            </p>
          </section>

          {/* Next steps */}

          <section className="vreq-section vreq-prose">
            <h2>What I'd Improve Next</h2>

            <ol className="vreq-next-steps">
              <li>
                <strong>Progressive disclosure:</strong> Start with a focused
                visualization and introduce additional data layers as users need
                them.
              </li>

              <li>
                <strong>Simpler navigation:</strong> Redesign map movement
                around more discoverable and intuitive interactions.
              </li>

              <li>
                <strong>Complementary sensory cues:</strong> Pair haptic
                feedback with clearer visual magnitude indicators.
              </li>

              <li>
                <strong>More rigorous evaluation:</strong> Test haptics and
                visualization complexity independently, using standardized
                comprehension and recall tasks with a larger participant group.
              </li>
            </ol>
          </section>

          {/* Footer */}

          <footer className="vreq-footer">
            <Link to="/#projects" className="vreq-back">
              Back to projects
            </Link>
          </footer>
        </div>
      </Page>
    </>
  );
}
