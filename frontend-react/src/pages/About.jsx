import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { getProfileVisual } from "../utils/profileVisual";

function About() {
  const { data } = usePortfolioData();
  const { profile, skillGroups, timeline, certificates = [] } = data;
  const portrait = getProfileVisual(profile);
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <main className="page-shell">
      <section className="section-padding">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-5">
              <div className="portrait-card">
                <img
                  className="portrait-image"
                  src={portrait.src}
                  alt={portrait.alt}
                  loading="lazy"
                  width="640"
                  height="720"
                />
                {portrait.isPlaceholder && <small className="visual-disclaimer">Conceptual profile illustration</small>}
                <p className="mb-0">
                  A portfolio shaped around reliable systems, clear interfaces, and practical creative execution.
                </p>
              </div>
            </div>
            <div className="col-lg-7">
              <SectionTitle align="left" eyebrow="About Me" title="Technology should run reliably and feel natural to use." />
              <p className="lead about-quote">
                I believe great technology should not only work perfectly in the background. It should also feel clear, accessible, and natural for the human using it.
              </p>
              <p>
                I hold a Bachelor's degree in Computer Science from Bina Nusantara University and build my career across full-stack web & application development, L2 technical support, game development, data analytics, and multimedia production. My strength is delivering end-to-end products from interface to backend and reliable operations.
              </p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                {profile.cvUrl && (
                  <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="btn btn-dark rounded-pill px-4">
                    Open CV
                  </a>
                )}
                {profile.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline-dark rounded-pill px-4">
                    LinkedIn
                  </a>
                )}
                {profile.github && (
                  <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline-dark rounded-pill px-4">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container">
          <SectionTitle
            eyebrow="Skill Snapshot"
            title="Balanced between design, operations, code, and data."
            description="A practical, evidence-based view of how each skill area is used instead of subjective percentage scores."
          />
          <div className="row g-4 mt-2">
            {skillGroups.map((skill) => (
              <div className="col-md-6" key={skill.title}>
                <div className="skill-card">
                  <div className="d-flex flex-wrap justify-content-between gap-3">
                    <h3>{skill.title}</h3>
                    <strong className="skill-level">{skill.level}</strong>
                  </div>
                  <p>{skill.usage}</p>
                  <p>{skill.tools}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container">
          <SectionTitle align="left" eyebrow="Experience Timeline" title="CV experience, translated into a portfolio story." />
          <div className="timeline-list">
            {timeline.map((item) => (
              <div className="timeline-item" key={`${item.period}-${item.title}`}>
                <span>{item.period}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p className="timeline-org">{item.org}</p>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {certificates.length > 0 && (
        <section id="certificates" className="section-padding pt-0">
          <div className="container">
            <SectionTitle
              align="left"
              eyebrow="Certificates & Credentials"
              title="Verified training, internships, and technical credentials."
              description="Click any certificate to inspect the full credential."
            />
            <div className="cert-grid">
              {certificates.map((cert) => (
                <article className="editorial-card cert-card" key={cert.id}>
                  <button
                    type="button"
                    className="cert-thumb-btn"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View full certificate: ${cert.title}`}
                  >
                    <img src={cert.image} alt={cert.title} loading="lazy" />
                    <span className="cert-zoom-badge">VIEW FULL ↗</span>
                  </button>
                  <div className="cert-card-body">
                    <div className="cert-meta">
                      <span>{cert.category}</span>
                      <span>{cert.year}</span>
                    </div>
                    <h3>{cert.title}</h3>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <p className="cert-summary">{cert.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {selectedCert && (
        <div
          className="cert-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
        >
          <div className="cert-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <div className="cert-lightbox-header">
              <div>
                <span className="micro-label">{selectedCert.issuer} · {selectedCert.year}</span>
                <h3>{selectedCert.title}</h3>
              </div>
              <button
                type="button"
                className="cert-lightbox-close"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
              >
                ✕
              </button>
            </div>
            <div className="cert-lightbox-media">
              <img src={selectedCert.image} alt={selectedCert.title} />
            </div>
            <div className="cert-lightbox-footer">
              <p className="mb-0">{selectedCert.summary}</p>
              <a href={selectedCert.image} target="_blank" rel="noreferrer" className="btn btn-dark rounded-pill px-4">
                Open Original ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default About;
