"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import "../globals.css";
import { projects } from "./projects-data";

// The three tag types. Each project can list one or many values for any of them
// (a string or an array), e.g. roles: ["Producer", "Programmer"].
// `param` is the name used in the URL, e.g. /projects?engine=Unity
const TAG_GROUPS = [
  { key: "engine", label: "Engine", param: "engine" },
  { key: "language", label: "Language", param: "language" },
  { key: "roles", label: "Role", param: "role" },
];

const CATEGORIES = ["Game Jams", "School Projects", "Personal Projects"];
const SORTS = ["Featured", "Newest", "Oldest", "Title"];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const toArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

// "2025-11" -> "November 2025", "2017" -> "2017"
const formatDate = (d) => {
  if (!d) return "";
  const [year, month] = d.split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
};

export default function ProjectsPage() {
  // --- Filter & Sort states ---
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Featured");
  // One selected value per tag group (null = no filter). Groups combine with AND.
  const [tagFilters, setTagFilters] = useState({
    engine: null,
    language: null,
    roles: null,
  });
  const [urlReady, setUrlReady] = useState(false);

  const toggleTag = (key, value) =>
    setTagFilters((prev) => ({ ...prev, [key]: prev[key] === value ? null : value }));

  const setTagFilter = (key, value) =>
    setTagFilters((prev) => ({ ...prev, [key]: value }));

  const clearTags = () => setTagFilters({ engine: null, language: null, roles: null });
  const clearAll = () => {
    clearTags();
    setFilter("All");
  };
  const anyTagActive = Object.values(tagFilters).some(Boolean);

  // Every value used in the data for a group, with how many projects use it.
  const optionsFor = (key) => {
    const counts = {};
    projects.forEach((p) =>
      toArray(p[key]).forEach((v) => (counts[v] = (counts[v] || 0) + 1))
    );
    return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  };

  // --- Read filters from the URL once, when the page loads ---
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);

    const category = q.get("category");
    if (CATEGORIES.includes(category)) setFilter(category);

    const sort = q.get("sort");
    if (SORTS.includes(sort)) setSortBy(sort);

    const fromUrl = {};
    TAG_GROUPS.forEach(({ key, param }) => {
      const value = q.get(param);
      fromUrl[key] = value && optionsFor(key).some(([v]) => v === value) ? value : null;
    });
    setTagFilters(fromUrl);

    setUrlReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- Keep the URL in sync whenever a filter changes ---
  useEffect(() => {
    if (!urlReady) return;
    const q = new URLSearchParams();
    if (filter !== "All") q.set("category", filter);
    if (sortBy !== "Featured") q.set("sort", sortBy);
    TAG_GROUPS.forEach(({ key, param }) => {
      if (tagFilters[key]) q.set(param, tagFilters[key]);
    });
    const qs = q.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [urlReady, filter, sortBy, tagFilters]);

  // --- Filtering logic ---
  const filteredProjects = projects.filter(
    (proj) =>
      (filter === "All" || proj.category === filter) &&
      TAG_GROUPS.every(
        ({ key }) => !tagFilters[key] || toArray(proj[key]).includes(tagFilters[key])
      )
  );

  // --- Sorting logic (uses the real `date` field, with id as a tiebreaker) ---
  const newestFirst = (a, b) =>
    (b.date || "").localeCompare(a.date || "") || b.id - a.id;

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === "Featured")
      return Number(!!b.featured) - Number(!!a.featured) || newestFirst(a, b);
    if (sortBy === "Newest") return newestFirst(a, b);
    if (sortBy === "Oldest") return -newestFirst(a, b);
    if (sortBy === "Title") return a.title.localeCompare(b.title);
    return 0;
  });

  return (
    <div className="projects-page">
      {/* --- One toolbar of pill dropdowns: Category, Engine, Language, Role ... Sort on the right --- */}
      <div className="toolbar">
        <div className="toolbar-selects">
          <select
            aria-label="Category"
            className={`toolbar-select ${filter !== "All" ? "active" : ""}`}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All projects</option>
            {CATEGORIES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          {TAG_GROUPS.map(({ key, label }) => (
            <select
              key={key}
              aria-label={label}
              className={`toolbar-select ${tagFilters[key] ? "active" : ""}`}
              value={tagFilters[key] || ""}
              onChange={(e) => setTagFilter(key, e.target.value || null)}
            >
              <option value="">{label}: All</option>
              {optionsFor(key).map(([value, count]) => (
                <option key={value} value={value}>
                  {value} ({count})
                </option>
              ))}
            </select>
          ))}
        </div>

        <select
          aria-label="Sort"
          className="toolbar-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="Featured">Sort: Featured first</option>
          <option value="Newest">Sort: Newest</option>
          <option value="Oldest">Sort: Oldest</option>
          <option value="Title">Sort: Title (A–Z)</option>
        </select>
      </div>

      {/* --- Active tag filters show up here as removable chips (only when something is selected) --- */}
      {anyTagActive && (
        <div className="active-filters">
          {TAG_GROUPS.filter(({ key }) => tagFilters[key]).map(({ key, label }) => (
            <button
              key={key}
              className="active-chip"
              onClick={() => toggleTag(key, tagFilters[key])}
              title="Remove this filter"
            >
              {label}: {tagFilters[key]} ✕
            </button>
          ))}
          <button className="clear-tags-btn" onClick={clearTags}>
            Clear all
          </button>
        </div>
      )}

      <p className="results-count">
        Showing {sortedProjects.length} of {projects.length} projects
      </p>

      {/* --- Empty state --- */}
      {sortedProjects.length === 0 && (
        <div className="empty-state">
          <p>No projects match those filters.</p>
          <button className="project-btn" onClick={clearAll}>
            Clear filters
          </button>
        </div>
      )}

      {/* --- Project Cards (2 columns on wide screens, see .projects-grid in CSS) --- */}
      <div className="projects-grid">
        {sortedProjects.map((proj) => {
          const meta = [proj.dateLabel || formatDate(proj.date), proj.event]
            .filter(Boolean)
            .join(" · ");
          return (
            <div
              key={proj.id}
              className={`project-card ${proj.featured ? "featured" : ""}`}
            >
              <div className="project-media-wrap">
                {proj.featured && <span className="featured-badge">★ Featured</span>}

                {proj.youtube && (
                  <div className="project-media" style={{ aspectRatio: "16/9" }}>
                    <iframe
                      width="560"
                      height="315"
                      src={proj.youtube}
                      title={proj.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                {!proj.youtube && proj.video && (
                  <video
                    // preload="metadata" only fetches the first bit of each video, not the whole file.
                    // The #t=0.001 makes browsers (especially iPhones) show the first frame
                    // when there is no poster image.
                    src={proj.poster ? proj.video : `${proj.video}#t=0.001`}
                    poster={proj.poster}
                    preload="metadata"
                    playsInline
                    className="project-media"
                    controls
                  />
                )}

                {!proj.youtube && !proj.video && proj.image && (
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="project-media"
                  />
                )}

                {!proj.youtube && !proj.video && !proj.image && (
                  <div className="project-media media-placeholder">
                    <span>{proj.title}</span>
                  </div>
                )}
              </div>

              <div className="project-body">
                <h2>
                  {proj.slug ? (
                    <Link href={`/projects/${proj.slug}`} className="project-title-link">
                      {proj.title}
                    </Link>
                  ) : (
                    proj.title
                  )}
                </h2>
                {meta && <p className="project-meta">{meta}</p>}

                {/* --- Clickable tag bubbles --- */}
                <div className="tag-row">
                  {TAG_GROUPS.flatMap(({ key, label }) =>
                    toArray(proj[key]).map((value) => {
                      const active = tagFilters[key] === value;
                      return (
                        <button
                          type="button"
                          key={`${key}-${value}`}
                          onClick={() => toggleTag(key, value)}
                          aria-pressed={active}
                          title={`Show all ${value} projects`}
                          className={`tag tag-${key} ${active ? "active" : ""}`}
                        >
                          {key !== "roles" && <span className="tag-label">{label}</span>}
                          <span className="tag-value">{value}</span>
                        </button>
                      );
                    })
                  )}
                </div>

                <p>{proj.description}</p>

                {proj.team && proj.team.length > 0 && (
                  <p className="project-team">With {proj.team.join(", ")}</p>
                )}

                {(proj.slug || proj.link) && (
                  <div className="project-links">
                    {proj.slug && (
                      <Link href={`/projects/${proj.slug}`} className="project-btn">
                        Read more here
                      </Link>
                    )}
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={proj.slug ? "landing-btn-outline" : "project-btn"}
                      >
                        {proj.linkLabel || "Play on itch.io"}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
