import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navItems, profile } from "../data/site";
import ThemeToggle from "./ThemeToggle";

function desktopLinkClass({ isActive }) {
  return [
    "relative py-1 text-[13px] font-medium transition-colors",
    isActive
      ? "text-ink after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-ink"
      : "text-muted hover:text-ink",
  ].join(" ");
}

function mobileLinkClass({ isActive }) {
  return [
    "block py-3.5 text-lg font-semibold tracking-[-0.02em] transition-colors",
    isActive ? "text-ink" : "text-muted hover:text-ink",
  ].join(" ");
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-line bg-paper"
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          aria-label={`${profile.name} — home`}
          className="flex shrink-0 items-center gap-3"
        >
          <span className="grid h-8 w-8 place-items-center bg-ink font-mono text-[10px] font-semibold tracking-[-0.02em] text-paper">
            VH
          </span>
          <span className="text-[15px] font-bold tracking-[-0.025em]">
            {profile.name}
          </span>
        </Link>

        <div className="flex items-center gap-2.5 lg:gap-5">
          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={desktopLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <span aria-hidden="true" className="hidden h-5 w-px bg-line lg:block" />

          <ThemeToggle />

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-ink lg:hidden"
          >
            <span className="relative block h-3.5 w-[18px]" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-px w-[18px] bg-current transition-transform ${
                  open ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-[18px] bg-current transition-transform ${
                  open ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-ink bg-paper px-5 pb-4 pt-1 sm:px-8 lg:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="divide-y divide-line">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={mobileLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
