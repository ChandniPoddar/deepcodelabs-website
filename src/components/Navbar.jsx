import React, { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // smooth scroll handler
  const scrollToSection = (id) => {
    setOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* LOGO */}
        <Link
          to="/"
          className="logo"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img
            src="/logo.jpeg"
            alt="Company logo"
            className="logo-image"
          />
        </Link>

        {/* DESKTOP LINKS */}
        <div className="nav-links">
          <button onClick={() => scrollToSection("About_section")}>About</button>
         <button onClick={() => scrollToSection("services_section")}>
          Services
        </button>
         <button onClick={() => scrollToSection("contactus_section")}>
          Contact
        </button>
         <button onClick={() => scrollToSection("team_section")}>
          Team Members
        </button>
        <button onClick={() => scrollToSection("reviews_section")}>
          Customer Review
        </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          {/* SEARCH */}
          <div className="search">
            <Search size={16} />
            <input type="text" placeholder="Search..." />
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div className={`mobile-drawer ${open ? "open" : ""}`}>
        <button onClick={() => scrollToSection("About_section")}>About</button>
         <button onClick={() => scrollToSection("services_section")}>
          Services
        </button>
         <button onClick={() => scrollToSection("contactus_section")}>
          Contact
        </button>
        <button onClick={() => scrollToSection("reviews_section")}>
          Customer Review
        </button>
       
      </div>
    </nav>
  );
}
