import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { business, navLinks } from "../components/Business";
import { ui } from "../components/ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Wait one frame so the menu has closed before measuring where to scroll.
    window.requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black text-white">
      <div className={`${ui.container} flex h-16 items-center justify-between gap-4`}>
        <Link
          to="/"
          aria-label="Nova Ride home"
          className={`flex items-center gap-2.5 rounded-md ${ui.focus}`}
        >
          <img
            src="/logo.png"
            alt="Nova Ride Premium Taxi and Limo"
            className="h-12 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={goTo(link.id)}
                  aria-current={active === link.id ? "location" : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${ui.focus} ${
                    active === link.id
                      ? "text-[#F0B010]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={business.phoneHref}
            className={`hidden rounded-md px-3 py-2 text-sm font-medium text-white/80 hover:text-white xl:inline-flex ${ui.focus}`}
          >
            {business.phone}
          </a>
          <a
            href={business.phoneHref}
            className={`rounded-md px-3 py-2 text-sm font-semibold text-[#F0B010] lg:hidden ${ui.focus}`}
          >
            Call
          </a>
          <Link to="/booking" className={`${ui.btnPrimary} hidden lg:inline-flex`}>
            Book now
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-10 w-10 place-items-center rounded-md hover:bg-white/10 lg:hidden ${ui.focus}`}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-white/10 bg-black shadow-lg lg:hidden"
        >
          <ul className={`${ui.container} flex flex-col py-2`}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={goTo(link.id)}
                  className={`block rounded-md px-2 py-3 text-base text-white/80 hover:bg-white/10 hover:text-white ${ui.focus}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className={`${ui.container} pb-4`}>
            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className={`${ui.btnPrimary} w-full`}
            >
              Book now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}