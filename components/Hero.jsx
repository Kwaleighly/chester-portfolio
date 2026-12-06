import { ArrowDown, FileText } from "lucide-react";
import Petals from "./Petals";
import { profile } from "../data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <img className="hero-mountains" src="/images/mountains.svg" alt="" aria-hidden="true" />
      <img className="hero-branch" src="/images/sakura-branch.svg" alt="" aria-hidden="true" />
      <Petals />

      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-kanji" lang="ja">{profile.kanji}</p>
          <h1 className="hero-title">
            <span className="line"><span>{profile.firstLine}</span></span>
            <span className="line"><span>{profile.secondLine}</span></span>
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn">
              View my projects <ArrowDown size={18} />
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn outline">
              <FileText size={18} /> Resume
            </a>
          </div>
        </div>

        <figure className="photo-frame">
          <img src={profile.photo} alt={profile.name} />
        </figure>
      </div>
    </section>
  );
}
