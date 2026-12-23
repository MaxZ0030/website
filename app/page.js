"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { projects } from "./projects/projects-data";

// The two newest featured projects. Change which ones show by editing `featured`
// in app/projects/projects-data.js.
const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (b.date || "").localeCompare(a.date || "") || b.id - a.id)
  .slice(0, 2);

function FeaturedCard({ project }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    setPlaying(true);
    videoRef.current?.play().catch(() => {});
  };

  // On mouse-out: pause, rewind, and bring the poster (the logo) back
  const stop = () => {
    setPlaying(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const details = [project.engine, project.language].filter(Boolean).join(" · ");

  return (
    <Link
      href={project.slug ? `/projects/${project.slug}` : "/projects"}
      className="landing-card"
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
    >
      <div className={playing ? "landing-card-media playing" : "landing-card-media"}>
        {project.video ? (
          <>
            <video
              ref={videoRef}
              // With a poster we don't need the #t trick for showing a first frame
              src={project.poster ? project.video : `${project.video}#t=0.001`}
              muted
              loop
              playsInline
              preload="metadata"
            />
            {/* The poster is drawn as its own image on top, so it always shows when the video isn't playing */}
            {project.poster && (
              <img src={project.poster} alt="" className="landing-card-poster" />
            )}
          </>
        ) : project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <div className="media-placeholder">
            <span>{project.title}</span>
          </div>
        )}
      </div>

      <div className="landing-card-body">
        <h3>{project.title}</h3>
        {details && <p className="landing-card-details">{details}</p>}
        <p className="landing-card-desc">{project.description}</p>
        <span className="landing-card-more">
          {project.slug ? "Read more here" : "View project"}
        </span>
      </div>
    </Link>
  );
}

export default function HomePage() {
  return (
    // The wrapper lets mouse events pass through to the orb behind it;
    // only the cards and the button catch clicks (see .landing in globals.css).
    <main className="landing">
      <header className="landing-hero">
        <h1 className="landing-name">Max Zhou</h1>
        <p className="landing-role">Software Engineer</p>
        <p className="landing-blurb">
          Master of Entertainment Technology student at Carnegie Mellon University.
          Former Software Development Engineer at Amazon Lab126.
        </p>
        <div className="landing-hero-actions">
          <Link href="/about" className="landing-btn-outline">
            About Me
          </Link>
          <a
            href="https://www.linkedin.com/in/maxzhouece/"
            target="_blank"
            rel="noopener noreferrer"
            className="landing-social"
          >
            LinkedIn
          </a>
        </div>
      </header>

      <section className="landing-featured" aria-labelledby="featured-heading">
        <h2 id="featured-heading" className="landing-featured-label">
          Featured projects
        </h2>
        <div className="landing-cards">
          {featuredProjects.map((project) => (
            <FeaturedCard key={project.id} project={project} />
          ))}
        </div>
        <Link href="/projects" className="project-btn landing-cta">
          See all projects
        </Link>
      </section>
    </main>
  );
}
