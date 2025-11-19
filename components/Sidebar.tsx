"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

import {
  Home,
  User,
  GraduationCap,
  Briefcase,
  FileText,
  BookOpen,
  Mail,
  Menu,
  X,
  Wrench, // <-- Added icon
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // closes sidebar on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (path: string) =>
    pathname === path ? "nav-item active" : "nav-item";

  return (
    <>
      {/* ---------- MOBILE TOP BAR ---------- */}
      <div className="mobile-topbar">
        <button className="mobile-menu-btn" onClick={() => setOpen(true)}>
          <Menu size={28} />
        </button>

        <h2 className="text-xl font-semibold text-blue-900">
          Academic Portfolio
        </h2>

        <div className="w-7" />
      </div>

      {/* ---------- DARK BACKDROP ---------- */}
      <div
        className={`mobile-overlay ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
      ></div>

      {/* ---------- SIDEBAR ---------- */}
      <aside className={`sidebar ${open ? "open" : ""}`}>

        <button
          className="mobile-close-btn"
          onClick={() => setOpen(false)}
          style={{ display: open ? "block" : "none" }}
        >
          <X size={24} />
        </button>

        {/* Branding */}
        <div className="brand">
          <h1>Academic Portfolio</h1>
          <div className="brand-underline"></div>
        </div>

        {/* Navigation */}
        <nav className="nav">

          <a href="/" className={isActive("/")}>
            <span className="nav-indicator"></span>
            <Home size={18} className="nav-icon" />
            <span className="nav-text">Home</span>
          </a>

          <a href="/about" className={isActive("/about")}>
            <span className="nav-indicator"></span>
            <User size={18} className="nav-icon" />
            <span className="nav-text">About</span>
          </a>

          <a href="/academic" className={isActive("/academic")}>
            <span className="nav-indicator"></span>
            <GraduationCap size={18} className="nav-icon" />
            <span className="nav-text">Academic</span>
          </a>

          <a href="/experience" className={isActive("/experience")}>
            <span className="nav-indicator"></span>
            <Briefcase size={18} className="nav-icon" />
            <span className="nav-text">Experience</span>
          </a>

          <a href="/research" className={isActive("/research")}>
            <span className="nav-indicator"></span>
            <BookOpen size={18} className="nav-icon" />
            <span className="nav-text">Research</span>
          </a>

          <a href="/publications" className={isActive("/publications")}>
            <span className="nav-indicator"></span>
            <FileText size={18} className="nav-icon" />
            <span className="nav-text">Publications</span>
          </a>

          <a href="/tools" className={isActive("/tools")}>
            <span className="nav-indicator"></span>
            <Wrench size={18} className="nav-icon" />
            <span className="nav-text">Software & Tools</span>
          </a>

          <a href="/teaching-philosophy" className={isActive("/teaching-philosophy")}>
            <span className="nav-indicator"></span>
            <BookOpen size={18} className="nav-icon" />
            <span className="nav-text">Teaching Philosophy</span>
          </a>

          <a href="/professional-summary" className={isActive("/professional-summary")}>
            <span className="nav-indicator"></span>
            <User size={18} className="nav-icon" />
            <span className="nav-text">Professional Summary</span>
          </a>

          <a href="/contact" className={isActive("/contact")}>
            <span className="nav-indicator"></span>
            <Mail size={18} className="nav-icon" />
            <span className="nav-text">Contact</span>
          </a>

        </nav>
      </aside>
    </>
  );
}
