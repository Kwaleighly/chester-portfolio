import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="card">
      <div className="card-top">
        <h3>{project.title}</h3>
        <button type="button" className="card-arrow" aria-label={`View ${project.title}`} onClick={onOpen}>
          <ArrowUpRight size={20} />
        </button>
      </div>
      <p>{project.description}</p>
      <ul className="tags">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <button type="button" className="card-img" onClick={onOpen} aria-label={`Open ${project.title} screenshot`}>
        <img src={project.image} alt={`${project.title} preview`} />
      </button>
      <button type="button" className="card-link" onClick={onOpen}>
        View project
      </button>
      {project.demo && <span className="demo-badge">Live demo available</span>}
    </article>
  );
}
