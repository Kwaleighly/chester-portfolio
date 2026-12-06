"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "../data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Opens the visitor's email app with the message already filled in
  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <p className="contact-eyebrow">
            For enquiries, collaboration requests or job opportunities, don&apos;t hesitate to reach out!
          </p>
          <h2 className="contact-title">Get in touch</h2>
        </Reveal>

        <form className="contact-form" onSubmit={send}>
          <div className="row">
            <label>Name
              <input required value={form.name} onChange={set("name")} placeholder="Your name" />
            </label>
            <label>Email
              <input required type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" />
            </label>
          </div>
          <label>Message
            <textarea required value={form.message} onChange={set("message")} placeholder="What are you building?" />
          </label>
          <div className="form-foot">
            <p className="direct">
              Or write to me directly:
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <button type="submit" className="send">
              Send message <ArrowRight size={16} />
            </button>
          </div>
        </form>

        <div className="contact-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
