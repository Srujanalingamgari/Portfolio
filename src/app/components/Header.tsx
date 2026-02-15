"use client";

import { useState } from "react";

const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "experience-education", label: "Experience & Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact Me" },
];

export function Header() {
  const [activeId, setActiveId] = useState<string>("hero");

  const handleScrollTo = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

   return (
     <header>
       <div className="nav">
         <div className="nav-left">
           <span>Lingamgari</span> Srujana
         </div>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleScrollTo(item.id)}
              className={activeId === item.id ? "active" : ""}
              style={{ background: "transparent", border: "none", padding: 0 }}
            >
              {item.label}
            </button>
          ))}
        </nav>

         {/* Hamburger for mobile (visual only for now) */}
         <button
           className="hamburger"
           type="button"
           aria-label="Open navigation"
         >
           <span></span>
           <span></span>
           <span></span>
         </button>
       </div>
     </header>
   );
 }

