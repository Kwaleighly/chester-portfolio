"use client";
import { useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { profile } from "../data/portfolio";

const links = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <a href="#home" className="nav-logo" onClick={() => setOpen(false)}>
        {profile.logo}<span>.</span>
      </a>

      <nav className={`nav-links ${open ? "open" : ""}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} className={l.button ? "nav-btn" : ""} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="nav-btn" onClick={() => setOpen(false)}>
          <FileText size={14} /> Resume
        </a>
      </nav>

      <button className="nav-toggle" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>
    </header>
  );
}
