import React, { useState, useRef } from "react";
import { Page, Seo } from "gatsby-theme-portfolio-minimal";
import "./dash.css";

/* ==================================
   Writing assistant
   ================================== */

const writingSuggestions = [
  {
    title: "Personalized writing goals",
    src: "/images/Dash/text/text_settings.gif",
    alt: "Setting writing goals in the Dash suggestions sidebar",
    description:
      "Writers define the tone, style, and intended impact of each document. Feedback is tailored to these goals rather than applying the same writing standards to every situation.",
  },
  {
    title: "Feedback anchored to text",
    src: "/images/Dash/text/text_master.gif",
    alt: "A writing suggestion highlighting its corresponding passage",
    description:
      "Each suggestion is tied to a specific passage. Hovering over a suggestion highlights the relevant text, making feedback easier to understand and act on.",
  },
  {
    title: "Gentle inline assistance",
    src: "/images/Dash/text/text_inline.gif",
    alt: "An inline suggestion appearing during a pause in writing",
    description:
      "Suggestions appear during natural pauses or on demand through //suggest, offering assistance without interrupting every keystroke.",
  },
  {
    title: "Active writing mode",
    src: "/images/Dash/text/text_bell.gif",
    alt: "Active writing assistance generating feedback in real time",
    description:
      "Writers can opt into continuous feedback as they type. Suggestions remain grounded in individual passages, providing more active guidance when desired.",
  },
  {
    title: "Navigating saved feedback",
    src: "/images/Dash/text/text_scrolltext.gif",
    alt: "Navigating between text markers and saved suggestions",
    description:
      "Suggestions accumulate in a sidebar rather than demanding immediate attention. Linked markers let writers revisit feedback and jump directly to the relevant passage.",
  },
  {
    title: "Resolve, reject, or auto-fix",
    src: "/images/Dash/text/text-sugg-options.png",
    alt: "Options for resolving, rejecting, or applying suggestions",
    description:
      "Writers can resolve, reject, or automatically apply suggestions. This preserves editorial control while creating a feedback loop that helps the assistant adapt to their preferences.",
  },
  {
    title: "Discuss a suggestion",
    src: "/images/Dash/text/text-suggestions-agent.png",
    alt: "A conversation with the writing assistant about a specific suggestion",
    description:
      "Brief suggestions don't always provide enough context. Writers can ask follow-up questions, request examples, explore the reasoning behind feedback, or revise the relevant passage.",
  },
];

/* ==================================
   Smart context menu
   ================================== */

const quickActions = [
  {
    title: "Context-aware actions",
    src: "/images/Dash/ctxmenu/btnsoverview.gif",
    alt: "Context-aware editing actions after selecting text",
    description:
      "The context menu surfaces actions tailored to the selected text, reducing the need to search through unrelated editing options.",
  },
  {
    title: "Content-based edits",
    src: "/images/Dash/ctxmenu/contentbtn.gif",
    alt: "A content-based editing action in the context menu",
    description:
      "Suggested actions address meaning, clarity, and consistency. For example, inconsistent references can surface a Normalize Citations action.",
  },
  {
    title: "Formatting-based edits",
    src: "/images/Dash/ctxmenu/formatbtn.gif",
    alt: "A formatting-based editing action",
    description:
      "Formatting suggestions reflect the structure and purpose of the selected text, such as bolding deadlines or converting snippets into code blocks.",
  },
  {
    title: "Custom workflows",
    src: "/images/Dash/ctxmenu/custombtn.gif",
    alt: "Creating custom AI-powered action buttons",
    description:
      "Writers can create reusable actions for recurring workflows, from restructuring notes to changing tone, and apply them directly to selected text.",
  },
];

/* ==================================
   Journaling
   ================================== */

const journalingFeatures = [
  {
    title: "Daily journal nodes",
    src: "/images/Dash/journal-create.gif",
    alt: "Creating a daily journal document in Dash",
    description:
      "Customizable, dated journal entries live alongside the rest of the workspace. Users can connect their reflections to relevant notes, readings, photographs, and tasks.",
  },
  {
    title: "Contextual questions",
    src: "/images/Dash/generate.gif",
    alt: "Generating reflective questions based on a journal entry",
    description:
      "Rather than relying on a fixed list of prompts, GPT generates reflective questions based on what the user has written, encouraging them to explore their own thoughts.",
  },
  {
    title: "Reflection without interruption",
    src: "/images/Dash/inline.gif",
    alt: "A reflective question appearing during a writing pause",
    description:
      "Lightweight questions appear during pauses and disappear when the user resumes typing. Inline prompting can also be disabled, preserving the freedom to reflect independently.",
  },
  {
    title: "Prompts on demand",
    src: "/images/Dash/force.gif",
    alt: "Using the ask command to request a reflective question",
    description:
      "Typing /ask requests a new contextual question whenever a user feels stuck or wants to explore a different perspective.",
  },
];

/* ==================================
   Task management
   ================================== */

const taskFeatures = [
  {
    title: "Time-aware task nodes",
    src: "/images/Dash/tasks/task.png",
    alt: "A Dash task node with scheduling and completion controls",
    description:
      "Task nodes support titles, descriptions, all-day scheduling, and precise time windows. Completing a task prevents further edits by collaborators.",
  },
  {
    title: "Calendar and Google Tasks sync",
    src: "/images/Dash/tasks/task_calendar.gif",
    alt: "Rescheduling and resizing tasks in the Dash calendar",
    description:
      "Users can drag tasks to reschedule them, adjust their duration, and mark them complete within the calendar. Two-way Google Tasks synchronization keeps changes aligned across both systems.",
  },
  {
    title: "Tasks connected to their context",
    src: "/images/Dash/tasks/task_links.png",
    alt: "A task node connected to related documents in Dash",
    description:
      "Tasks can link directly to essays, PDFs, lecture videos, notes, or slides, keeping the work and its next action connected.",
  },
];

/* ==================================
   Project navigation
   ================================== */

const projectLinks = [
  {
    id: "writing",
    title: "Writing augmentation",
    description: "Personalized AI feedback and contextual editing.",
  },
  {
    id: "journaling",
    title: "Journaling & reflection",
    description: "Prompts that respond to what you're thinking about.",
  },
  {
    id: "tasks",
    title: "Task management",
    description: "Planning and scheduling without losing context.",
  },
];

/* ==================================
   Interactive feature gallery
   ================================== */

function FeatureGallery({ id, title, description, features }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const preloaded = useRef(new Map());
  const active = features[activeIndex];

  function preloadFeature(src) {
    if (typeof window === "undefined" || preloaded.current.has(src)) {
      return;
    }

    const image = new window.Image();
    image.src = src;

    preloaded.current.set(src, image);
  }

  return (
    <section className="dash-gallery" aria-labelledby={`${id}-heading`}>
      <div className="dash-gallery-heading">
        <h3 id={`${id}-heading`}>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="dash-gallery-layout">
        <div
          className="dash-gallery-options"
          role="group"
          aria-label={`Choose a demo: ${title}`}
        >
          {features.map((feature, index) => (
            <button
              key={feature.src}
              type="button"
              className="dash-gallery-option"
              aria-pressed={activeIndex === index}
              aria-controls={`${id}-demo`}
              onPointerEnter={() => preloadFeature(feature.src)}
              onFocus={() => preloadFeature(feature.src)}
              onClick={() => setActiveIndex(index)}
            >
              {feature.title}
            </button>
          ))}
        </div>

        <div className="dash-gallery-viewer" id={`${id}-demo`}>
          <figure className="dash-demo">
            <div className="dash-demo-frame">
              <img
                key={active.src}
                src={active.src}
                alt={active.alt}
                loading={activeIndex === 0 ? "lazy" : "eager"}
                decoding="async"
              />
            </div>

            <figcaption aria-live="polite">
              {features.map((feature, index) => (
                <div
                  key={feature.src}
                  className="dash-caption-item"
                  data-active={activeIndex === index}
                  aria-hidden={activeIndex !== index}
                >
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              ))}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ==================================
   Dash case study
   ================================== */

export default function Dash() {
  return (
    <>
      <Seo title="Dash" />

      <Page useSplashScreenAnimation>
        <article className="dash-wrapper">
          {/* HERO */}

          <header className="dash-hero">
            <h1>
              Dash
              <span className="dash-flight-trail" aria-hidden="true" />
              <span className="dash-plane" aria-hidden="true" />
            </h1>

            <p className="dash-tagline">
              A connected hypertext workspace for writing, reflection, and
              planning.
            </p>

            <p className="dash-intro">
              Summer Intern (2025) · Year-round Lead Developer
            </p>
          </header>

          {/* PRODUCT DISCOVERY */}

          <section className="dash-section dash-overview-section">
            <div className="dash-prose">
              <h2>Product Discovery</h2>

              <p>
                These projects grew out of challenges my peers and I encountered
                while taking notes and working within Dash. I proposed,
                designed, and developed three tools to better support writing,
                reflection, and task management.
              </p>

              <p>
                I explored existing solutions, including Grammarly and Google
                Docs, and iterated on my designs based on feedback from fellow
                lab members. Their feedback highlighted the importance of{" "}
                <u>
                  personalization, contextual assistance, and control over when
                  and how users receive help
                </u>
                .
              </p>
            </div>

            <nav
              className="dash-project-nav"
              aria-label="Explore the three projects"
            >
              {projectLinks.map((project, index) => (
                <a
                  key={project.id}
                  href={`#${project.id}`}
                  className="dash-project-link"
                >
                  <span className="dash-card-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="dash-project-link-title">
                    {project.title}
                  </span>

                  <span className="dash-project-link-description">
                    {project.description}
                  </span>
                </a>
              ))}
            </nav>
          </section>

          {/* PROJECT 1: WRITING AUGMENTATION */}

          <section id="writing" className="dash-section dash-project">
            <div className="dash-prose">
              <h2 className="dash-project-heading">
                <span className="dash-project-number" aria-hidden="true">
                  01
                </span>
                Writing Augmentation
              </h2>

              <p>
                <u>
                  <strong>The problem.</strong>
                </u>{" "}
                While exploring writing tools like Grammarly and Google Docs, I
                identified opportunities for more personalized feedback and
                assistance that better fits the flow of note-taking and writing.
              </p>

              <p>
                <u>
                  <strong>Iterating on feedback.</strong>
                </u>{" "}
                Lab members wanted suggestions to appear organically rather than
                having to explicitly request them. They also wanted greater
                control over the feedback they received and a clearer
                distinction between content and formatting actions.
              </p>

              <p>
                <u>
                  <strong>My approach.</strong>
                </u>{" "}
                I balanced proactive assistance with user control through
                personalized writing goals, optional real-time feedback, and
                on-demand suggestions. For quick edits, I developed an adaptive
                context menu that separates content and formatting actions while
                supporting custom workflows.
              </p>
            </div>

            <FeatureGallery
              id="suggestions"
              title="AI Writing Assistant"
              description="Personalize feedback, anchor suggestions to the text, and let writers decide when to engage with them."
              features={writingSuggestions}
            />

            <FeatureGallery
              id="quick-actions"
              title="Smart Inline Context Menu"
              description="Reduce the effort required to edit text by surfacing relevant actions at the point of selection."
              features={quickActions}
            />
          </section>

          {/* PROJECT 2: JOURNALING & REFLECTION */}

          <section id="journaling" className="dash-section dash-project">
            <div className="dash-prose">
              <h2 className="dash-project-heading">
                <span className="dash-project-number" aria-hidden="true">
                  02
                </span>
                Journaling &amp; Reflection
              </h2>

              <p>
                <u>
                  <strong>The problem.</strong>
                </u>{" "}
                Journaling has always helped me make sense of scattered
                thoughts, but existing apps felt disconnected from the
                photographs, readings, and notes I wanted to reflect on. Their
                predefined prompts also struggled to accommodate more personal
                reflections.
              </p>

              <p>
                <u>
                  <strong>My approach.</strong>
                </u>{" "}
                Rather than building another standalone journal, I designed a
                journaling system within Dash. Entries become part of the user's
                connected workspace, while contextual AI-generated questions
                encourage reflection without prescribing what to write.
              </p>

              <p>
                <u>
                  <strong>Balancing guidance and independence.</strong>
                </u>{" "}
                Prompts appear during natural pauses, disappear when writing
                resumes, and can be requested manually or disabled. The goal is
                to encourage deeper reflection without interrupting or directing
                the user's thoughts.
              </p>
            </div>

            <FeatureGallery
              id="reflection"
              title="A Journal That Responds to Your Thinking"
              description="Balance meaningful guidance with the freedom to reflect independently."
              features={journalingFeatures}
            />
          </section>

          {/* PROJECT 3: TASK MANAGEMENT */}

          <section id="tasks" className="dash-section dash-project">
            <div className="dash-prose">
              <h2 className="dash-project-heading">
                <span className="dash-project-number" aria-hidden="true">
                  03
                </span>
                Task Management
              </h2>

              <p>
                <u>
                  <strong>The problem.</strong>
                </u>{" "}
                Managing tasks separately from the documents and notes they
                reference creates unnecessary context switching. A task might
                describe what needs to be done without providing the materials
                needed to complete it.
              </p>

              <p>
                <u>
                  <strong>My approach.</strong>
                </u>{" "}
                I designed tasks as native Dash nodes, allowing users to connect
                action items directly to their work. An integrated calendar
                brings task management and scheduling into the same workspace.
              </p>

              <p>
                <u>
                  <strong>Supporting existing workflows.</strong>
                </u>{" "}
                Rather than requiring users to abandon their existing task
                management tools, I introduced two-way Google Tasks
                synchronization to keep both systems connected.
              </p>
            </div>

            <FeatureGallery
              id="planning"
              title="From Context to Action"
              description="Keep what needs to be done connected to the materials needed to do it."
              features={taskFeatures}
            />
          </section>

          {/* EARLY ADOPTION & NEXT STEPS */}

          <section className="dash-section dash-reflection">
            <div className="dash-prose">
              <h2>Early Adoption &amp; Next Steps</h2>

              <p>
                Following development, lab members began using these features
                within Dash, and friends began using the journaling system for
                their own reflections.
              </p>

              <p>
                To better understand the impact of these tools, I'd focus on
                three areas:
              </p>

              <ol className="dash-evaluation">
                <li>
                  <u>
                    <strong>Writing.</strong>
                  </u>{" "}
                  Examine suggestion acceptance, rejection, and customization
                  patterns to understand whether feedback is relevant and useful
                  without becoming disruptive.
                </li>

                <li>
                  <u>
                    <strong>Reflection.</strong>
                  </u>{" "}
                  Explore which prompting styles encourage meaningful reflection
                  and when users prefer uninterrupted writing.
                </li>

                <li>
                  <u>
                    <strong>Planning.</strong>
                  </u>{" "}
                  Assess whether contextual task linking reduces context
                  switching and how reliably tasks remain synchronized across
                  platforms.
                </li>
              </ol>
            </div>
          </section>

          {/* FOOTER */}

          <footer className="dash-footer">
            <a className="dash-back" href="/#projects">
              Back to projects
            </a>
          </footer>
        </article>
      </Page>
    </>
  );
}
