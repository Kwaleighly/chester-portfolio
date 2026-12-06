import { Download, FileText } from "lucide-react";
import Reveal from "./Reveal";
import { about, services, profile } from "../data/portfolio";

export default function About() {
  const { education, leadership } = about;
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-top">
          <div className="deco deco-left" aria-hidden="true">
            <img src="/images/reimi-full.png" alt="" />
          </div>
        <Reveal>
          <h2 className="section-title">ABOUT ME</h2>
        </Reveal>

        <div className="about-grid">
          <Reveal>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="about-text">{p}</p>
            ))}
            <div className="about-actions">
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn">
                <FileText size={18} /> View resume (PDF)
              </a>
              <a href={profile.resume} download="Chester_Dela_Cruz_Resume.pdf" className="btn outline">
                <Download size={18} /> Download
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="info-block">
              <h3>Education</h3>
              <p className="strong">{education.school}</p>
              <p>{education.degree}</p>
              <p className="muted">{education.coursework}</p>
            </div>
            <div className="info-block">
              <h3>Leadership</h3>
              <p className="strong">{leadership.title}</p>
              <p className="pink">{leadership.org}</p>
              <p className="muted">{leadership.text}</p>
            </div>
          </Reveal>
        </div>
        </div>

        <Reveal>
          <h2 className="section-title services-title">SERVICES</h2>
        </Reveal>
        <div className="services-wrap">
        <ul className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <li className="service">
                <h3>{s.title} <span>( )</span></h3>
                <p>{s.items.join(" · ")}</p>
              </li>
            </Reveal>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
