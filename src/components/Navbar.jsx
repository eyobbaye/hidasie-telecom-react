import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, Menu, X, Home,
  BriefcaseBusiness,
  Phone,
  Info,
  UserCircle,
} from "lucide-react";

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
      isActive ? "font-bold text-[#0358A1]" : "font-medium text-[#0358A1]"
    } hover:text-[#D98A10] transition-colors duration-200`;

  const mobileLinkClass = ({ isActive }) =>
    `rounded-lg px-4 py-3 text-sm ${
      isActive
        ? "font-bold text-[#0358A1] bg-[#FBA71C]/15"
        : "font-semibold text-[#0358A1]"
    } hover:bg-[#FBA71C]/15 hover:text-[#D98A10] transition-colors`;

  return (
    <>
      <header className="relative bg-white/80 text-blue-900 backdrop-blur-md border-b border-gray-200/50 shadow-md transition-all duration-200">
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
              className="w-auto max-h-20 object-contain rounded-lg  px-2.5 py-1 group-hover:scale-105 transition-transform duration-300"
              src="/assets/hidasietelecom.webp"
              alt="Hidasie Telecom logo"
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
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#0358A1] hover:bg-[#013B6B] border border-[#FBA71C]/60 hover:border-[#FBA71C] hover:text-[#FBA71C] transition duration-200"
            >
              Support Line
            </NavLink>

            {/* Portal Login */}
            <NavLink
              to="/login"
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-sm font-bold text-[#013B6B] bg-[#FBA71C] hover:bg-[#D98A10] hover:text-white shadow-md hover:shadow-lg transition-all duration-300 active:scale-95"
            >
              Portal Login
              <ArrowRight size={16} className="ml-2" />
            </NavLink>

            {/* Mobile Menu Button */}
          
          </div>
          </div>

          {/* Mobile Navigation */}
          
        </div>
      </header>

      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-lg"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {[
            { label: "Home", path: "/", icon: Home },
            { label: "Services", path: "/services", icon: BriefcaseBusiness },
            { label: "Contact", path: "/contact", icon: Phone },
            { label: "About", path: "/about", icon: Info },
            { label: "Portal", path: "/login", icon: UserCircle },
          ].map(({ label, path, icon: Icon }) => (
            <NavLink
              key={label}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `relative flex h-full flex-col items-center justify-center gap-1 transition-colors duration-200 ${
                  isActive
                    ? "text-[#0358A1]"
                    : "text-slate-500 hover:text-[#0358A1]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={21} strokeWidth={isActive ? 2.5 : 1.8} />
                  <span
                    className={`text-[10px] ${
                      isActive ? "font-extrabold" : "font-medium"
                    }`}
                  >
                    {label}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 h-0.5 w-8 rounded-full bg-[#FBA71C]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
