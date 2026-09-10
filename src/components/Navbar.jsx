import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["Services", "/services"],
    ["Contact", "/contact"],
    ["About us", "/about"],
    ["Blog", "/news"],
  ];

  const linkClass = ({ isActive }) =>
    `text-sm ${
      isActive ? "font-semibold text-brand-navy" : "font-medium text-slate-600"
    } hover:text-brand-gold transition-colors duration-200`;

  const mobileLinkClass = ({ isActive }) =>
    `rounded-lg px-4 py-3 text-sm ${
      isActive
        ? "font-bold text-brand-navy bg-amber-50"
        : "font-semibold text-brand-navy"
    } hover:bg-amber-50 transition-colors`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <NavLink
            to="/"
            aria-label="Hidasie Telecom Home"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 group"
          >
            <img
              className="w-auto h-11 object-contain group-hover:scale-105 transition-transform duration-300"
              src="/assets/hidasietelecom.webp"
              alt="Hidasie Telecom logo"
              width="180"
              height="44"
            />
          </NavLink>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center space-x-8"
          >
            {links.map(([label, path]) => (
              <NavLink key={label} to={path} className={linkClass}>
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Support */}
            <NavLink
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-brand-navy bg-amber-50 hover:bg-brand-gold/20 border border-brand-gold/40 transition duration-200"
            >
              Support Line
            </NavLink>

            {/* Portal Login */}
            <NavLink
              to="/login"
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-sm font-bold text-brand-dark bg-gradient-to-r from-brand-gold to-brand-accent hover:from-brand-goldHover hover:to-brand-gold shadow-md hover:shadow-lg transition-all duration-300 active:scale-95"
            >
              Portal Login
              <ArrowRight size={16} className="ml-2" />
            </NavLink>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-brand-navy hover:border-brand-gold hover:text-brand-gold transition-colors"
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {open && (
          <nav className="md:hidden pb-5 pt-1 flex flex-col gap-2">
            {links.map(([label, path]) => (
              <NavLink
                key={label}
                to={path}
                onClick={() => setOpen(false)}
                className={mobileLinkClass}
              >
                {label}
              </NavLink>
            ))}

            {/* Mobile Portal Login */}
            <NavLink
              to="/login"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 text-sm font-bold bg-brand-gold text-brand-navy hover:bg-brand-accent transition-colors"
            >
              Portal Login
            </NavLink>
          </nav>
        )}
      </div>
    </header>
  );
}
