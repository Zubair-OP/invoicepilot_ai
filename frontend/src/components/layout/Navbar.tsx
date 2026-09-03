"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Layers,
  HelpCircle,
  CreditCard,
  ChevronRight,
  Zap,
} from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import NavbarAuth from "./NavbarAuth";
import NavbarMobileAuth from "./NavbarMobileAuth";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const handleScrollState = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection on landing page
      if (pathname === "/") {
        const sections = ["features", "how-it-works", "pricing", "faq"];
        const scrollPosition = window.scrollY + 120;

        for (const sectionId of sections) {
          const el = document.getElementById(sectionId);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(sectionId);
              break;
            }
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollState, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollState);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    setMobileOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", `#${targetId}`);
        setActiveSection(targetId);
        window.dispatchEvent(
          new CustomEvent("navToSection", { detail: { targetId } })
        );
      }
    }
  };

  const navLinks = [
    { label: "Features", href: "/#features", id: "features", icon: Layers },
    {
      label: "How It Works",
      href: "/#how-it-works",
      id: "how-it-works",
      icon: Zap,
    },
    {
      label: "Pricing",
      href: "/#pricing",
      id: "pricing",
      icon: CreditCard,
    },
    { label: "FAQ", href: "/#faq", id: "faq", icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 pointer-events-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4">
        {/* Main Floating Glass Capsule */}
        <div
          className={`pointer-events-auto rounded-2xl sm:rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between border ${
            scrolled
              ? "bg-white/85 backdrop-blur-2xl border-slate-200/90 shadow-[0_12px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/5"
              : "bg-white/70 backdrop-blur-xl border-white/80 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
          }`}
        >
          {/* Brand Identity & Logo */}
          <div className="flex items-center">
            <BrandLogo size="sm" showBadge={true} href="/" />
          </div>

          {/* Desktop Center Segment Navigation */}
          <nav
            className="hidden md:flex items-center gap-1 bg-slate-100/80 backdrop-blur-md px-1.5 py-1 rounded-full border border-slate-200/60 shadow-inner"
            aria-label="Main Navigation"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 cursor-pointer select-none ${
                    isActive
                      ? "text-emerald-700 bg-white shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-950 hover:bg-white/80"
                  }`}
                >
                  {item.label}
                  {item.id === "features" && (
                    <span className="ml-1.5 inline-flex items-center px-1.5 py-0.2 text-[9px] font-extrabold uppercase tracking-wide bg-emerald-100 text-emerald-800 rounded-full">
                      AI
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <NavbarAuth />
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl text-slate-700 bg-slate-100/80 hover:bg-slate-200/80 active:scale-95 transition-all duration-150 cursor-pointer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <div
                className={`transition-transform duration-200 ${
                  mobileOpen ? "rotate-90 scale-105" : "rotate-0"
                }`}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5 text-slate-900" />
                ) : (
                  <Menu className="w-5 h-5 text-slate-700" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Card */}
        <div
          className={`pointer-events-auto md:hidden grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] mt-2 ${
            mobileOpen
              ? "grid-rows-[1fr] opacity-100 translate-y-0"
              : "grid-rows-[0fr] opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-2xl rounded-2xl">
            <div className="p-4 space-y-1.5">
              {navLinks.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-150 active:scale-[0.98] ${
                      isActive
                        ? "bg-emerald-50 text-emerald-800 font-bold"
                        : "text-slate-700 hover:text-emerald-700 hover:bg-slate-100/80"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                          isActive
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>
                );
              })}

              {/* Mobile CTA Area */}
              <div className="pt-3.5 mt-2 border-t border-slate-100 space-y-2">
                <NavbarMobileAuth onNavClick={() => setMobileOpen(false)} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
