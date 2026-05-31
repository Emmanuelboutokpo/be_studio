"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Accueil", href: "#", active: true },
  { label: "Services", href: "#services", active: false },
  { label: "À Propos", href: "#about", active: false },
  { label: "Contact", href: "#contact", active: false },
];

export default function TopNavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 border-b border-on-surface/5 bg-white transition-all duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div
          className={`flex justify-between items-center px-[20px] md:px-[64px] max-w-[1440px] mx-auto transition-all duration-300 ${
            scrolled ? "py-2" : "py-4"
          }`}
        >
          {/* Logo + Brand */}
          <a href="#" className="flex items-center gap-3">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8XV0Esw6Ab9KkjDtFji7S1GMgkcruyjlnkGgth97Bic4lk7cOdYHlOS8qMuVFda34eaxGj7hh2-Ar4R5Rti7BdHwj1aXiwWcbAmokyyrvPBCK7LuqNU-HIG9MVFhNPqKbYFS-2OX4OMV_hP45E69qgXybnAQ57OOnmV7AiBuNlV3JTtEQ53Ano_HQnJsfWARMuVoKxK5fUAf9fyBBJePvrhHnu4PYpaSW891z8b3x7RCxRN_hHrH3-9Oo4Kii6CSZb28u9tsylHU"
              alt="Be.Media HOUSE Logo"
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="text-label-md font-bold text-on-surface">
              Be.Media HOUSE
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={
                  link.active
                    ? "text-label-md text-primary font-bold border-b-2 border-primary pb-1 transition-colors"
                    : "text-label-md text-on-surface hover:text-primary transition-colors"
                }
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              className="bg-primary text-white px-6 py-2 text-label-md uppercase hover:opacity-90 active:scale-95 transition-all"
            >
              Book a Session
            </a>
          </div>

          {/* Hamburger Button (Mobile) */}
          <button
            className={`md:hidden flex flex-col justify-center items-center gap-[5px] w-10 h-10 ${
              mobileMenuOpen ? "hamburger-open" : ""
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <span
              className="block w-[24px] h-[2px] bg-on-surface transition-all duration-300 origin-center"
              style={
                mobileMenuOpen
                  ? { transform: "translateY(7px) rotate(45deg)" }
                  : {}
              }
            />
            <span
              className="block w-[24px] h-[2px] bg-on-surface transition-all duration-300"
              style={mobileMenuOpen ? { opacity: 0 } : {}}
            />
            <span
              className="block w-[24px] h-[2px] bg-on-surface transition-all duration-300 origin-center"
              style={
                mobileMenuOpen
                  ? { transform: "translateY(-7px) rotate(-45deg)" }
                  : {}
              }
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`mobile-menu${mobileMenuOpen ? " open" : ""} fixed inset-y-0 right-0 w-72 bg-white shadow-xl z-50 flex flex-col pt-20 px-6 transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={
                link.active
                  ? "text-label-md text-primary font-bold border-b-2 border-primary pb-1 transition-colors"
                  : "text-label-md text-on-surface hover:text-primary transition-colors"
              }
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-primary text-white px-6 py-2 text-label-md uppercase hover:opacity-90 active:scale-95 transition-all text-center mt-4"
          >
            Book a Session
          </a>
        </div>
      </div>
    </>
  );
}
