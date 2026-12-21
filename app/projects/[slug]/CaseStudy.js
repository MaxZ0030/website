import Link from "next/link";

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

/* ---------- Video slot ---------- */
function VideoSlot({ media, title }) {
  const { youtube, video, poster } = media || {};

  if (youtube) {
    return (
      <div className="cs-video">
        <iframe
          src={youtube}
          title={`${title} video`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (video) {
    return (
      <div className="cs-video">
        <video src={video} poster={poster || undefined} controls preload="metadata" playsInline />
      </div>
    );
  }

  return (
    <div className="cs-video cs-video-empty">
      <span className="cs-video-play">▶</span>
      <span>Gameplay video coming soon</span>
    </div>
  );
}

/* ---------- Content blocks ---------- */
function Block({ block }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;

    case "h3":
      return <h3>{block.text}</h3>;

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

    case "image":
      return (
        <figure className="cs-figure">
          <img src={block.src} alt={block.alt || ""} loading="lazy" />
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

  const roleBullets = study.myRole?.bullets || [];

  return (
    <article className="case-study">
      <Link href="/projects" className="cs-back">
        All projects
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

      <VideoSlot media={study.media} title={study.title} />

      {/* --- At a glance --- */}
      <section className="cs-glance" aria-label="At a glance">
        <p className="cs-summary">{study.summary}</p>
        <dl className="cs-facts">
          {study.facts.map((f) => (
            <div key={f.label} className="cs-fact">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* --- Under the hood (highlights) --- */}
      {study.highlights && (
        <section className="cs-highlights-section" aria-label={study.highlightsHeading || "Under the hood"}>
          <h2>{study.highlightsHeading || "Under the hood"}</h2>
          <div className="cs-highlights">
            {study.highlights.map((h, i) => (
              <div key={h.title} className="cs-highlight">
                <span className="cs-highlight-num">{String(i + 1).padStart(2, "0")}</span>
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

      {/* --- My role --- */}
      {study.myRole && (
        <section className="cs-role" aria-label="My role">
          <h2>My role</h2>
          <p>{study.myRole.summary}</p>
          {roleBullets.length > 0 && (
            <ul className="cs-list">
              {roleBullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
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

      {/* --- Documents + credits --- */}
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

      <footer className="cs-footer">
        <Link href="/projects" className="landing-btn-outline">
          See all projects
        </Link>
      </footer>
    </article>
  );
}
