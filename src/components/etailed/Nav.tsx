import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpg";

const links = [
  { to: "/services" as const, label: "Services" },
  { to: "/about" as const, label: "About" },
  { to: "/partner" as const, label: "Partner with us" },
  { to: "/careers" as const, label: "Careers" },
  { to: "/faq" as const, label: "FAQ" },
  { to: "/contact" as const, label: "Contact" },
];

const mobileLinks = [{ to: "/" as const, label: "Home" }, ...links];

function isOverDarkSection(pathname: string, scrollY: number, viewportHeight: number): boolean {
  if (pathname === "/contact") return true;
  if (pathname === "/") return scrollY < viewportHeight * 0.9;
  if (pathname === "/partner") return scrollY < viewportHeight * 0.72;
  if (pathname === "/services") return scrollY < viewportHeight * 0.42;
  if (pathname === "/careers") return scrollY < viewportHeight * 0.36;
  return false;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(() =>
    typeof window !== "undefined"
      ? isOverDarkSection(window.location.pathname, window.scrollY, window.innerHeight)
      : false,
  );
  const [dockHovered, setDockHovered] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      setOverDark(isOverDarkSection(pathname, y, window.innerHeight));
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [pathname]);

  const close = () => setOpen(false);
  const isCollapsed = scrolled && !dockHovered && !open;
  const activeLabel = links.find((l) => l.to === pathname)?.label ?? "Explore";

  return (
    <>
      <header
        onMouseEnter={() => setDockHovered(true)}
        onMouseLeave={() => setDockHovered(false)}
        onFocus={() => setDockHovered(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setDockHovered(false);
          }
        }}
        className={`${
          overDark && !open ? "apple-glass-dark" : "apple-glass-light"
        } fixed top-4 right-4 md:right-auto md:left-1/2 md:-translate-x-1/2 z-50 w-fit rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCollapsed ? "md:px-1.5" : ""
        }`}
      >
        <div
          className={`flex h-11 w-11 md:w-auto md:h-14 items-center justify-center md:px-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCollapsed ? "md:gap-2" : "md:gap-5"
          }`}
        >
          <Link
            to="/"
            onClick={close}
            aria-label="E-TAILED Digital India Home"
            className="hidden md:flex z-50 items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={logo}
              alt="E-Tailed Digital India Logo"
              className={`w-8 h-8 rounded-full object-contain shrink-0 shadow-sm ring-1 ${
                overDark ? "ring-white/30" : "ring-black/10"
              }`}
            />
          </Link>

          {/* Compact Apple Dock indicator shown when collapsed on scroll */}
          <div
            aria-hidden={!isCollapsed}
            className={`hidden md:grid transition-[grid-template-columns,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isCollapsed
                ? "grid-cols-[1fr] opacity-100"
                : "grid-cols-[0fr] opacity-0 pointer-events-none"
            }`}
          >
            <div className="overflow-hidden flex items-center gap-2 pr-1">
              <span
                className={`text-xs font-semibold tracking-wide whitespace-nowrap pl-1 ${
                  overDark ? "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]" : "text-[#111329]"
                }`}
              >
                {activeLabel}
              </span>
              <span className="flex items-center gap-0.5 pl-0.5 pr-1" aria-hidden="true">
                <span
                  className={`size-1 rounded-full ${overDark ? "bg-white/55" : "bg-[#111329]/45"}`}
                />
                <span
                  className={`size-1 rounded-full ${overDark ? "bg-white/85" : "bg-[#111329]/75"}`}
                />
                <span
                  className={`size-1 rounded-full ${overDark ? "bg-white/55" : "bg-[#111329]/45"}`}
                />
              </span>
            </div>
          </div>

          {/* Full desktop navigation links */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:grid transition-[grid-template-columns,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isCollapsed
                ? "grid-cols-[0fr] opacity-0 pointer-events-none"
                : "grid-cols-[1fr] opacity-100"
            }`}
          >
            <div className="overflow-hidden flex items-center gap-1 lg:gap-1.5">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  tabIndex={isCollapsed ? -1 : 0}
                  className={({ isActive }) =>
                    `text-[12px] lg:text-[13px] font-medium tracking-wide whitespace-nowrap rounded-full px-3 py-1.5 transition-all duration-200 ${
                      overDark
                        ? isActive
                          ? "bg-white/20 text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                          : "text-white/90 hover:text-white hover:bg-white/12 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
                        : isActive
                          ? "bg-[#111329]/10 text-[#111329] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                          : "text-[#111329]/85 hover:text-[#111329] hover:bg-[#111329]/[0.06]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="flex items-center gap-2 z-50 shrink-0">
            <div
              className={`hidden md:grid transition-[grid-template-columns,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isCollapsed
                  ? "grid-cols-[0fr] opacity-0 pointer-events-none"
                  : "grid-cols-[1fr] opacity-100"
              }`}
            >
              <div className="overflow-hidden">
                <a
                  href="https://wa.me/919392898733"
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isCollapsed ? -1 : 0}
                  className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[.12em] whitespace-nowrap shadow-sm transition-all hover:scale-[1.03] active:scale-95 ${
                    overDark
                      ? "bg-white/90 hover:bg-white text-[#111329]"
                      : "bg-[#111329] hover:bg-[#1b1d38] text-white"
                  }`}
                >
                  Let's Talk
                </a>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className={`md:hidden h-11 w-11 rounded-full ${
                overDark && !open
                  ? "text-white hover:bg-white/15"
                  : "text-[#111329] hover:bg-black/5"
              }`}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex min-h-dvh flex-col justify-center overflow-y-auto bg-background px-6 py-16 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          open
            ? "visible opacity-100 translate-y-0 pointer-events-auto"
            : "invisible opacity-0 -translate-y-4 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation" className="space-y-2">
          {mobileLinks.map((link, index) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={close}
              tabIndex={open ? 0 : -1}
              className="block border-b border-border py-3.5 font-serif text-4xl sm:text-5xl italic"
              style={{ transitionDelay: `${index * 30}ms` }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a href="mailto:support@e-tailedindia.com" className="mt-12 text-sm text-primary">
          support@e-tailedindia.com
        </a>
      </div>
    </>
  );
}
