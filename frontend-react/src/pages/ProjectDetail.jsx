import { Link, useParams } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import DataStateBanner from "../components/DataStateBanner";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { isDemoMode } from "../config/api";
import { getCategoryLabel, getWorkTypeLabel } from "../data/projectCategories";
import { useComingSoon } from "../hooks/useComingSoon";

function DetailList({ title, items }) {
  if (!items?.length) return null;

  return (
    <section className="detail-panel">
      <h2>{title}</h2>
      <ul className="detail-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const { openComingSoon } = useComingSoon();
  const { data, isLoading, source } = usePortfolioData();
  const projects = data.projects ?? [];
  const allCertificates = data.certificates ?? [];
  const project = projects.find((item) => item.slug === slug || item.id === slug);
  const relatedCertificates = (project?.certificateIds ?? [])
    .map((certId) => allCertificates.find((cert) => cert.id === certId))
    .filter(Boolean);

  if (isLoading) {
    return (
      <main className="page-shell">
        <section className="section-padding">
          <div className="container">
            <DataStateBanner>Loading case study...</DataStateBanner>
          </div>
        </section>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="page-shell">
        <section className="section-padding">
          <div className="container">
            <div className="empty-state">
              <h1>Project not found.</h1>
              <p>The case study may have been moved, renamed, or not published yet.</p>
              <Link to="/portfolio" className="btn btn-dark rounded-pill px-4">
                Back to Portfolio
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const gallery = project.gallery?.length
    ? project.gallery
    : project.image
      ? [
          {
            type: "image",
            url: project.image,
            alt: project.visualLabel,
            caption: "Temporary visual placeholder.",
          },
        ]
      : [];
  const evidenceLinks = [
    project.githubUrl && { label: "GitHub Repository", url: project.githubUrl },
    project.liveDemoUrl && { label: "Live Demo", url: project.liveDemoUrl },
    ...(project.links ?? []).filter((link) => link.url),
  ].filter(Boolean);

  return (
    <main className="page-shell">
      <section className="project-detail-hero">
        <div className="container">
          <Link to="/portfolio" className="back-link">
            Back to Portfolio
          </Link>

          {source === "local" && !isDemoMode && (
            <DataStateBanner type="warning">Showing local fallback content because the API or database is not available.</DataStateBanner>
          )}
          {source === "local" && isDemoMode && (
            <DataStateBanner type="success">Demo mode is active. This case study is loaded from local content.</DataStateBanner>
          )}

          <div className="row align-items-end gy-4">
            <div className="col-lg-8">
              <span className="eyebrow">{getCategoryLabel(project.category)}</span>
              <h1>{project.title}</h1>
              <p>{project.summary}</p>
            </div>
            <div className="col-lg-4">
              <div className="detail-meta">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                  <span>{project.year}</span>
                  <span className={`detail-work-badge work-type-${project.workType || "personal"}`}>
                    {getWorkTypeLabel(project.workType)}
                  </span>
                </div>
                <strong>{project.type}</strong>
                <p>{project.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container">
          <div className="detail-gallery">
            {gallery.map((item) => (
              <figure key={`${item.url}-${item.caption}`} className="gallery-item">
                {item.type === "video" ? (
                  <video src={item.url} poster={project.image || undefined} controls playsInline preload="metadata" />
                ) : (
                  <img src={item.url} alt={item.alt || project.title} loading="lazy" width="960" height="600" />
                )}
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div className="detail-grid">
            <section className="detail-panel">
              <h2>Context</h2>
              <p>{project.context}</p>
            </section>
            <section className="detail-panel">
              <h2>Problem</h2>
              <p>{project.problem}</p>
            </section>
            <section className="detail-panel">
              <h2>Solution</h2>
              <p>{project.solution}</p>
            </section>
            <section className="detail-panel">
              <h2>Role</h2>
              <p>{project.role}</p>
              <div className="tag-list mt-3">
                {(project.tools ?? []).map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </section>
          </div>

          <div className="detail-grid mt-4">
            <DetailList title="Responsibilities" items={project.responsibilities} />
            <DetailList title="Results" items={project.results} />
            <DetailList title="Lessons Learned" items={project.lessonsLearned} />
            <section className="detail-panel">
              <h2>Evidence & Demo</h2>
              {evidenceLinks.length > 0 ? (
                <div className="d-flex flex-wrap gap-2">
                  {evidenceLinks.map((link) => (
                    <a key={link.label} href={link.url} className="btn btn-dark rounded-pill px-3" target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  ))}
                </div>
              ) : (
                <div>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <button
                      type="button"
                      className="btn btn-dark rounded-pill px-3"
                      onClick={() => openComingSoon(project.title, "Live Demo")}
                    >
                      Live Demo ↗
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-dark rounded-pill px-3"
                      onClick={() => openComingSoon(project.title, "Source Code / Repository")}
                    >
                      GitHub Repository ↗
                    </button>
                  </div>
                  <p className="text-muted small mb-0">
                    Tautan publik proyek ini sedang dipersiapkan. Klik tombol di atas untuk cek status.
                  </p>
                </div>
              )}
            </section>
          </div>

          {relatedCertificates.length > 0 && (
            <section className="detail-panel detail-certificates-panel mt-4">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div>
                  <span className="micro-label">SUPPORTING CREDENTIALS</span>
                  <h2 className="mb-0">Related Certificates</h2>
                </div>
                <Link to="/about#certificates" className="btn btn-outline-dark btn-sm rounded-pill px-3">
                  All Certificates ↗
                </Link>
              </div>
              <div className="detail-cert-list">
                {relatedCertificates.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.image}
                    target="_blank"
                    rel="noreferrer"
                    className="detail-cert-item"
                  >
                    <img src={cert.image} alt={cert.title} loading="lazy" />
                    <div>
                      <strong>{cert.title}</strong>
                      <small>{cert.issuer} · {cert.year}</small>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          <div className="next-work">
            <SectionTitle
              align="left"
              eyebrow="Next"
              title="Need the broader portfolio view?"
              description="Return to the project list to compare categories, roles, and available evidence."
            />
            <div className="d-flex flex-wrap gap-2">
              <Link to="/portfolio" className="btn btn-outline-dark rounded-pill px-4">
                All Projects
              </Link>
              <Link to="/contact" className="btn btn-dark rounded-pill px-4">
                Discuss a Project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProjectDetail;
