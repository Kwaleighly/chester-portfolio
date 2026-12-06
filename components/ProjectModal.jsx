"use client";
import { useEffect, useRef } from "react";
import { X, ExternalLink, Play } from "lucide-react";

// Popup that shows the real screenshot and details of one project
export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const demo = Boolean(project.demo);
  const live = project.link && project.link !== "#";
  const repo = project.repo && project.repo !== "#";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close">
          <X size={22} />
        </button>
        <div className="modal-img">
          <img src={project.image} alt={`${project.title} screenshot`} />
        </div>
        <div className="modal-body">
          <p className="modal-type">{project.type}</p>
          <h3>{project.title}</h3>
          <p className="modal-desc">{project.description}</p>
          <ul className="modal-list">
            {project.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <ul className="tags">
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {(demo || live || repo) && (
            <div className="modal-actions">
              {demo && (
                <a className="btn" href={project.demo} target="_blank" rel="noopener noreferrer">
                  <Play size={16} /> Try live demo
                </a>
              )}
              {live && (
                <a className="btn outline" href={project.link} target="_blank" rel="noopener noreferrer">
                  Open project <ExternalLink size={16} />
                </a>
              )}
              {repo && (
                <a className="btn outline" href={project.repo} target="_blank" rel="noopener noreferrer">
                  View code <ExternalLink size={16} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
