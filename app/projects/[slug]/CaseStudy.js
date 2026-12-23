import Link from "next/link";
import MediaCarousel from "./MediaCarousel";
import ImageLightbox from "./ImageLightbox";

const toArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

/* ---------- Inline diagram: doorway sightlines (redrawn to match the site's theme) ---------- */
function SightlineDiagram() {
  return (
    <svg
      viewBox="0 0 560 300"
      className="cs-diagram"
      role="img"
      aria-label="Top-down diagram: persons A and B walk down a hallway toward a doorway. A virtual cube sits in the left corner of the room."
    >
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M90 228 V17 H460 V228" />
        <path d="M20 228 H235" />
        <path d="M316 228 H530" />
        <path d="M20 281 H530" />
        <rect x="113" y="160" width="46" height="46" stroke="#3dffa0" strokeDasharray="10 8" />
      </g>
      <g fill="#1a0d28" stroke="currentColor" strokeWidth="3">
        <circle cx="68" cy="255" r="17" />
        <circle cx="486" cy="255" r="17" />
      </g>
      <g fill="currentColor" fontSize="16" fontWeight="700" textAnchor="middle">
        <text x="68" y="261">A</text>
        <text x="486" y="261">B</text>
      </g>
    </svg>
  );
}

/* ---------- Header media: trailer first, then every image used in the article ---------- */
function collectSlides(study) {
  const slides = [];
  const { youtube, video, poster } = study.media || {};

  if (youtube) slides.push({ type: "youtube", src: youtube, caption: "Trailer" });
  else if (video) slides.push({ type: "video", src: video, poster, caption: "Trailer" });

  study.sections.forEach((section) =>
    section.blocks.forEach((block) => {
      if (block.type === "image" && block.carousel !== false) {
        slides.push({
          type: "image",
          src: block.src,
          alt: block.alt,
          caption: block.short || block.caption,
        });
      }
      if (block.type === "images" && block.carousel !== false) {
        block.items.filter((item) => item.src).forEach((item) =>
          slides.push({
            type: "image",
            src: item.src,
            alt: item.alt,
            caption: item.short || block.short || block.caption,
          })
        );
      }
    })
  );

  return slides;
}

/* ---------- Content blocks ---------- */
function Block({ block }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;

    case "h3":
      return <h3>{block.text}</h3>;

    case "h4":
      return <h4>{block.text}</h4>;

    case "list": {
      if (!block.items || block.items.length === 0) return null;
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag className="cs-list">
          {block.items.map((item, i) =>
            typeof item === "string" ? (
              <li key={i}>{item}</li>
            ) : (
              <li key={i}>
                <strong>{item.title}</strong> {item.text}
              </li>
            )
          )}
        </ListTag>
      );
    }

    case "table":
      return (
        <div className="cs-table-wrap">
          <table className="cs-table">
            <thead>
              <tr>
                {block.columns.map((c, i) => (
                  <th key={i}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (c === 0 ? <th key={c} scope="row">{cell}</th> : <td key={c}>{cell}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "callout":
      return (
        <aside className="cs-callout">
          {block.title && <strong>{block.title}</strong>}
          <p>{block.text}</p>
        </aside>
      );

    case "diagram":
      return (
        <figure className="cs-figure">
          {block.name === "sightline" && <SightlineDiagram />}
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );

    // One picture with a caption
    case "image":
      return (
        <figure className={block.dark ? "cs-figure cs-figure-single cs-figure-dark" : "cs-figure cs-figure-single"}>
          <img src={block.src} alt={block.alt || ""} className="cs-photo" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );

    // Two or more pictures side by side, e.g. before / after.
    // An item can be a still (`src`) or a looping muted clip (`video` + `poster`).
    // `ratio` (e.g. "3 / 2") crops every tile to the same shape; click a tile to see it uncropped.
    case "images":
      return (
        <figure className="cs-figure">
          <div
            className={block.ratio ? "cs-pair cs-pair-fixed" : "cs-pair"}
            style={block.ratio ? { "--pair-ratio": block.ratio } : undefined}
          >
            {block.items.map((item) => (
              <div key={item.src || item.video} className="cs-pair-item">
                {item.video ? (
                  <video
                    src={item.video}
                    poster={item.poster}
                    className="cs-photo cs-clip"
                    aria-label={item.alt || ""}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <img src={item.src} alt={item.alt || ""} className="cs-photo" />
                )}
                {item.label && <span className="cs-pair-label">{item.label}</span>}
              </div>
            ))}
          </div>
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );

    case "two-col":
      return (
        <div className="cs-two-col">
          {[block.left, block.right].map((col, i) => (
            <div key={i} className="cs-col">
              <h4>{col.title}</h4>
              <ul>
                {col.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
}

/* ---------- Page ---------- */
export default function CaseStudy({ study, project }) {
  const tags = [];
  if (project) {
    toArray(project.engine).forEach((v) => tags.push({ kind: "engine", label: "Engine", value: v }));
    toArray(project.language).forEach((v) => tags.push({ kind: "language", label: "Language", value: v }));
    toArray(project.roles).forEach((v) => tags.push({ kind: "roles", value: v }));
  }

  const slides = collectSlides(study);

  return (
    <article className="case-study">
      <Link href="/projects" className="cs-back">
        ← All projects
      </Link>

      {/* --- Hero --- */}
      <header className="cs-hero">
        <h1 className="cs-title">{study.title}</h1>
        <p className="cs-tagline">{study.tagline}</p>

        {tags.length > 0 && (
          <div className="cs-tags">
            {tags.map((t) => (
              <span key={`${t.kind}-${t.value}`} className={`tag tag-${t.kind}`}>
                {t.label && <span className="tag-label">{t.label}</span>}
                <span className="tag-value">{t.value}</span>
              </span>
            ))}
          </div>
        )}
      </header>

      {/* --- Rolling media header (trailer + article images) --- */}
      {slides.length > 0 ? (
        <MediaCarousel slides={slides} title={study.title} />
      ) : (
        <div className="cs-video cs-video-empty">
          <span className="cs-video-play">▶</span>
          <span>Gameplay video coming soon</span>
        </div>
      )}

      {/* --- At a glance --- */}
      <section className="cs-glance" aria-label="At a glance">
        <p className="cs-summary">{study.summary}</p>
        <dl className="cs-facts">
          {study.facts.map((f) => (
            <div key={f.label} className={f.wide ? "cs-fact cs-fact-wide" : "cs-fact"}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* --- What I worked on (highlights) --- */}
      {study.highlights && (
        <section className="cs-highlights-section" aria-label={study.highlightsHeading || "What I worked on"}>
          <h2>{study.highlightsHeading || "What I worked on"}</h2>
          <div className="cs-highlights">
            {study.highlights.map((h) => (
              <div key={h.title} className="cs-highlight">
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --- Outcome --- */}
      {study.outcome && (
        <section id="outcome" className="cs-outcome" aria-label="Outcome">
          <h2>{study.outcome.heading || "Outcome"}</h2>
          {study.outcome.stats && study.outcome.stats.length > 0 && (
            <div className="cs-stats">
              {study.outcome.stats.map((s) => (
                <div key={s.label} className="cs-stat">
                  <div className="cs-stat-value">{s.value}</div>
                  <div className="cs-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          )}
          {study.outcome.intro && <p>{study.outcome.intro}</p>}
          {study.outcome.bullets && study.outcome.bullets.length > 0 && (
            <ul className="cs-list">
              {study.outcome.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
          {study.outcome.outro && <p>{study.outcome.outro}</p>}
        </section>
      )}

      {/* --- Jump links --- */}
      <nav className="cs-toc" aria-label="On this page">
        <span>Jump to:</span>
        {study.sections.map((s) => (
          <a key={s.id} href={`#${s.id}`}>
            {s.heading.split(":")[0]}
          </a>
        ))}
      </nav>

      {/* --- Sections --- */}
      {study.sections.map((section) => (
        <section key={section.id} id={section.id} className="cs-section">
          <h2>{section.heading}</h2>
          {section.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </section>
      ))}

      {/* --- Personal contributions --- */}
      {study.contributions && study.contributions.bullets && study.contributions.bullets.length > 0 && (
        <section id="contributions" className="cs-section cs-contrib">
          <h2>{study.contributions.heading || "Personal Contributions"}</h2>
          {study.contributions.intro && <p>{study.contributions.intro}</p>}
          <ul className="cs-list">
            {study.contributions.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>
      )}

      {/* --- Optional downloads --- */}
      {study.documents && study.documents.length > 0 && (
        <section className="cs-docs">
          <h2>Read more</h2>
          <div className="cs-doc-links">
            {study.documents.map((d) => (
              <a key={d.href} href={d.href} target="_blank" rel="noopener noreferrer" className="project-btn">
                {d.label}
              </a>
            ))}
          </div>
        </section>
      )}

      {study.credits && (
        <section className="cs-credits">
          <h2>Credits</h2>
          <dl>
            {study.credits.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                <dd>{c.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <ImageLightbox />

      <footer className="cs-footer">
        <Link href="/projects" className="landing-btn-outline">
          ← See all projects
        </Link>
      </footer>
    </article>
  );
}
