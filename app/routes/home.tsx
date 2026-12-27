import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Route } from "./+types/home";

const PHONE_DISPLAY = "0946 182 0841";
const PHONE_HREF = "tel:+639461820841";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Roque Deepwell Drilling Services | Getafe, Bohol" },
    {
      name: "description",
      content:
        "Deepwell and shallow well drilling, plumbing installation, pump installation, and pump repair and maintenance in Getafe, Bohol. Call Roque S. Enriquez at 0946 182 0841.",
    },
  ];
}

const services = [
  { group: "Wells", items: ["Deepwell drilling", "Shallow well drilling"] },
  {
    group: "Pumps",
    items: [
      "Pump installation",
      "Pump repair and maintenance",
      "Hand Pump/ Manual Pump installation",
    ],
  },
  { group: "Plumbing", items: ["Plumbing installation"] },
];

const callDetails = [
  { title: "Site", text: "Barangay, sitio or purok, and how to reach it." },
  { title: "Use", text: "Household, farming, livestock or other." },
  { title: "Existing setup", text: "Any well, pump or plumbing already there." },
  { title: "Scheduling info", text: "Preferred day/time" },
];

function Seam() {
  return (
    <div className="seam" aria-hidden="true">
      <span />
    </div>
  );
}

function IntroCrossSection() {
  return (
    <svg
      className="intro-scene"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g stroke="rgba(244,242,237,0.14)" strokeWidth="1">
        <path className="intro-draw intro-strata" d="M-40 170 C 240 156, 480 184, 760 170 C 1040 156, 1280 184, 1480 168" />
        <path className="intro-draw intro-strata" d="M-40 440 C 240 426, 480 454, 760 440 C 1040 426, 1280 454, 1480 438" />
        <path className="intro-draw intro-strata" d="M-40 750 C 240 736, 480 764, 760 750 C 1040 736, 1280 764, 1480 748" />
      </g>
      <path
        className="intro-draw intro-datum"
        d="M-40 300 H 1480"
        stroke="rgba(244,242,237,0.44)"
        strokeWidth="1.4"
      />
      <path
        className="intro-draw intro-water"
        d="M-40 620 C 240 606, 480 634, 760 620 C 1040 606, 1280 634, 1480 618"
        stroke="#5aa9b5"
        strokeWidth="1.8"
      />
      <g stroke="rgba(244,242,237,0.48)" strokeWidth="1.4">
        <path className="intro-draw intro-bore" d="M1010 300 V 796" />
        <path className="intro-draw intro-bore" d="M1054 300 V 796" />
        <path className="intro-draw intro-bore" d="M996 300 H 1068" />
      </g>
      <g stroke="rgba(244,242,237,0.24)" strokeWidth="1">
        <path className="intro-tick" d="M978 360 H 994" />
        <path className="intro-tick" d="M978 430 H 994" />
        <path className="intro-tick" d="M978 500 H 994" />
        <path className="intro-tick" d="M978 570 H 994" />
        <path className="intro-tick" d="M978 640 H 994" />
        <path className="intro-tick" d="M978 710 H 994" />
        <path className="intro-tick" d="M978 780 H 994" />
      </g>
      <circle className="intro-node" cx="1032" cy="620" r="4" fill="#5aa9b5" stroke="none" />
    </svg>
  );
}

function WellElevation() {
  return (
    <svg
      viewBox="0 0 420 520"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g stroke="rgba(23,24,26,0.34)">
        <path className="draw" d="M12 96 C 90 90, 148 102, 222 96 C 296 90, 352 98, 408 94" />
        <path className="draw" d="M12 168 C 92 162, 160 174, 232 167 C 300 161, 358 170, 408 166" />
        <path className="draw" d="M12 262 C 96 256, 158 268, 236 261 C 304 255, 360 264, 408 260" />
        <path className="draw" d="M12 360 C 92 354, 164 366, 238 359 C 304 353, 360 362, 408 358" />
        <path className="draw" d="M12 452 C 96 446, 164 458, 240 451 C 308 445, 362 454, 408 450" />
      </g>
      <path className="draw" d="M12 96 H 408" stroke="rgba(23,24,26,0.72)" strokeWidth="1.6" />
      <path
        className="draw"
        d="M12 262 C 96 256, 158 268, 236 261 C 304 255, 360 264, 408 260"
        stroke="#1f4f5a"
        strokeWidth="1.8"
      />
      <g stroke="#1f4f5a" strokeWidth="1.8">
        <path className="draw" d="M182 96 V 442" />
        <path className="draw" d="M226 96 V 442" />
        <path className="draw" d="M182 442 Q 204 460 226 442" />
      </g>
      <g stroke="rgba(31,79,90,0.55)">
        <path className="draw" d="M194 282 H 214" />
        <path className="draw" d="M194 316 H 214" />
        <path className="draw" d="M194 350 H 214" />
        <path className="draw" d="M194 384 H 214" />
        <path className="draw" d="M194 418 H 214" />
      </g>
      <g stroke="rgba(23,24,26,0.8)" strokeWidth="1.5">
        <path className="draw" d="M182 96 V 66 H 296 V 90" />
        <path className="draw" d="M296 90 H 330" />
        <path className="draw" d="M168 66 H 196" />
        <path className="draw" d="M182 52 H 226 V 66" />
      </g>
      <g fill="#1f4f5a" stroke="none" opacity="0.65">
        <circle cx="204" cy="296" r="2" />
        <circle cx="204" cy="332" r="2" />
        <circle cx="204" cy="370" r="2" />
        <circle cx="204" cy="408" r="2" />
        <circle cx="204" cy="434" r="2" />
      </g>
      <g fill="rgba(23,24,26,0.62)" stroke="none" fontSize="11" fontFamily="inherit">
        <text x="16" y="84">Ground</text>
        <text x="16" y="250" fill="#1f4f5a">Water</text>
        <text x="234" y="436">Borehole</text>
      </g>
    </svg>
  );
}

function WellsComparison() {
  return (
    <svg
      viewBox="0 0 1200 390"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g stroke="rgba(23,24,26,0.28)">
        <path className="draw" d="M0 74 H 1200" />
        <path className="draw" d="M0 132 C 200 126, 380 138, 600 132 C 820 126, 1000 138, 1200 132" />
        <path className="draw" d="M0 220 C 220 214, 390 226, 600 220 C 810 214, 990 226, 1200 220" />
        <path className="draw" d="M0 300 C 200 294, 390 306, 600 300 C 810 294, 1000 306, 1200 300" />
      </g>
      <path className="draw" d="M0 74 H 1200" stroke="rgba(23,24,26,0.7)" strokeWidth="1.6" />
      <path
        className="draw"
        d="M0 220 C 220 214, 390 226, 600 220 C 810 214, 990 226, 1200 220"
        stroke="#1f4f5a"
        strokeWidth="1.8"
      />
      <g stroke="#1f4f5a" strokeWidth="1.8">
        <path className="draw" d="M318 74 V 252" />
        <path className="draw" d="M354 74 V 252" />
        <path className="draw" d="M318 252 Q 336 264 354 252" />
        <path className="draw" d="M828 74 V 366" />
        <path className="draw" d="M864 74 V 366" />
        <path className="draw" d="M828 366 Q 846 378 864 366" />
      </g>
      <g stroke="rgba(31,79,90,0.5)">
        <path className="draw" d="M328 178 H 344" />
        <path className="draw" d="M328 206 H 344" />
        <path className="draw" d="M328 234 H 344" />
        <path className="draw" d="M838 250 H 854" />
        <path className="draw" d="M838 286 H 854" />
        <path className="draw" d="M838 322 H 854" />
        <path className="draw" d="M838 352 H 854" />
      </g>
      <g stroke="rgba(23,24,26,0.65)" strokeWidth="1.4">
        <path className="draw" d="M318 74 V 46 H 392" />
        <path className="draw" d="M828 74 V 46 H 902" />
      </g>
      <g fill="rgba(23,24,26,0.62)" stroke="none" fontSize="12" fontFamily="inherit">
        <text x="16" y="62">Ground</text>
        <text x="16" y="208" fill="#1f4f5a">Water</text>
      </g>
    </svg>
  );
}

function HandPumpDiagram() {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path className="draw" d="M20 248 H 460" stroke="rgba(23,24,26,0.7)" strokeWidth="1.6" />
      <path className="draw" d="M20 306 C 120 300, 210 312, 300 306 C 370 301, 420 310, 460 306" stroke="#1f4f5a" strokeWidth="1.8" />
      <g stroke="rgba(23,24,26,0.28)">
        <path className="draw" d="M20 274 C 120 268, 210 280, 300 274 C 370 269, 420 278, 460 274" />
        <path className="draw" d="M20 334 C 120 328, 210 340, 300 334 C 370 329, 420 338, 460 334" />
      </g>
      <g stroke="#1f4f5a" strokeWidth="1.8">
        <path className="draw" d="M206 248 V 96" />
        <path className="draw" d="M238 248 V 96" />
        <path className="draw" d="M206 96 H 238" />
        <path className="draw" d="M222 248 V 330" />
      </g>
      <g stroke="rgba(23,24,26,0.82)" strokeWidth="1.6">
        <path className="draw" d="M206 96 V 62 Q 206 48 222 48 H 300" />
        <path className="draw" d="M300 48 V 70" />
        <path className="draw" d="M222 118 H 300 V 136 H 254" />
        <path className="draw" d="M178 248 H 266 V 260 H 178 Z" />
        <path className="draw" d="M222 48 L 140 24" />
        <path className="draw" d="M132 18 Q 138 26 146 30" />
        <path className="draw" d="M266 254 H 394 V 248" />
      </g>
      <g fill="#1f4f5a" stroke="none" opacity="0.7">
        <circle cx="394" cy="238" r="2" />
        <circle cx="394" cy="226" r="2" />
        <circle cx="394" cy="214" r="2" />
      </g>
      <g fill="rgba(23,24,26,0.62)" stroke="none" fontSize="11" fontFamily="inherit">
        <text x="20" y="236">Ground</text>
        <text x="20" y="296" fill="#1f4f5a">Water</text>
      </g>
    </svg>
  );
}

function StrataLines() {
  return (
    <svg
      className="location-strata"
      viewBox="0 0 1200 150"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g stroke="rgba(23,24,26,0.32)">
        <path className="draw" d="M0 24 C 180 12, 320 36, 520 24 C 720 12, 920 36, 1200 22" />
        <path className="draw" d="M0 94 C 190 82, 340 106, 540 94 C 740 82, 940 106, 1200 92" />
        <path className="draw" d="M0 130 C 210 118, 370 142, 570 130 C 770 118, 970 142, 1200 128" />
      </g>
      <path className="draw" d="M0 58 C 200 46, 360 70, 560 58 C 760 46, 960 70, 1200 56" stroke="#1f4f5a" strokeWidth="1.7" />
    </svg>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setIntroDone(true);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);
      const intro = introRef.current;
      if (!intro) return;

      document.body.style.overflow = "hidden";

      const introDraw = intro.querySelectorAll<SVGGeometryElement>(".intro-draw");
      const introType = intro.querySelectorAll<HTMLElement>(".intro-title .reveal-line > span");
      const introTop = intro.querySelector(".intro-top");
      const introFoot = intro.querySelector(".intro-foot");

      introDraw.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });
      gsap.set(introType, { yPercent: 110, opacity: 1 });
      gsap.set(introTop, { opacity: 0, y: 8 });
      gsap.set(introFoot, { opacity: 0, y: 10 });
      gsap.set(".intro-tick", { opacity: 0 });
      gsap.set(".intro-node", { scale: 0, transformOrigin: "center center" });
      gsap.set(".intro-phone-line", { scaleX: 0, transformOrigin: "left center" });

      const startHero = () => {
        gsap.from(".hero .reveal-line > span", {
          yPercent: 110,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
        });
        gsap.from(".hero-lead, .hero-actions, .hero-figure", {
          opacity: 0,
          y: 18,
          duration: 0.75,
          stagger: 0.08,
          ease: "power2.out",
          delay: 0.12,
        });
        gsap.to(".hero .draw", {
          strokeDashoffset: 0,
          duration: 1.3,
          stagger: 0.02,
          ease: "power2.inOut",
          delay: 0.18,
        });
      };

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          introTlRef.current = null;
          setIntroDone(true);
        },
      });
      introTlRef.current = tl;

      tl.to(introTop, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 0)
        .to(".intro-strata", { strokeDashoffset: 0, duration: 0.85, stagger: 0.07, ease: "power2.out" }, 0.05)
        .to(".intro-bore", { strokeDashoffset: 0, duration: 0.7, stagger: 0.05, ease: "power3.inOut" }, 0.2)
        .to(".intro-water", { strokeDashoffset: 0, duration: 0.95, ease: "power2.inOut" }, 0.35)
        .to(".intro-tick", { opacity: 1, duration: 0.3, stagger: 0.04, ease: "power1.out" }, 0.45)
        .fromTo(".intro-node", { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(2)" }, 0.95)
        .to(introType, { yPercent: 0, duration: 0.75, stagger: 0.1, ease: "power3.out" }, 0.3)
        .to(introFoot, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.7)
        .to(".intro-phone-line", { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, 0.8)
        .to(".intro-datum", { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, 1.1)
        .set(intro, { pointerEvents: "none" }, 1.45)
        .to(intro, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "power4.inOut" }, 1.45)
        .call(startHero, undefined, 1.65);

      // Draw every illustrated line below the opening.
      document.querySelectorAll<SVGGeometryElement>(".draw").forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        if (path.closest(".hero")) return;
        const trigger = path.closest(".section") ?? document.body;
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: "power2.inOut",
          scrollTrigger: { trigger, start: "top 78%", once: true },
        });
      });

      // Section seams draw as lines during scroll.
      document.querySelectorAll<HTMLElement>(".seam > span").forEach((line) => {
        gsap.to(line, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: line.parentElement,
            start: "top 95%",
            end: "top 60%",
            scrub: 0.6,
          },
        });
      });

      // The right-edge spine follows reading progress.
      gsap.to(".spine-fill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      });

      // Smooth pop-up on scroll: text lifts and settles with a soft, unhurried ease.
      gsap.utils.toArray<HTMLElement>(".section:not(.hero) .reveal-line > span").forEach((line) => {
        gsap.fromTo(
          line,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: line.parentElement, start: "top 95%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".section:not(.hero) [data-fade]").forEach((el, index) => {
        gsap.fromTo(
          el,
          { y: 28, scale: 0.975, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: (index % 2) * 0.05,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          },
        );
      });

      gsap.to(".contact-line", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".contact-number",
          start: "top 95%",
          end: "top 65%",
          scrub: 0.3,
        },
      });
    }, rootRef);

    return () => {
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy: highlight the nav link for the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0% -50% 0%", threshold: 0.1 }
    );

    document.querySelectorAll("section[id]").forEach((section) =>
      observer.observe(section)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="page-shell">
      {!introDone && (
        <div ref={introRef} className="intro-overlay" role="status" aria-live="polite">
          <IntroCrossSection />
          <div className="intro-top">
            <span>Getafe, Bohol</span>
          </div>
          <div className="intro-body">
            <h2 className="intro-title">
              <span className="reveal-line"><span>Roque Deepwell</span></span>
              <span className="reveal-line"><span className="intro-sub">Drilling Services</span></span>
            </h2>
          </div>
          <div className="intro-foot">
            <span>Roque S. Enriquez</span>
            <span className="intro-phone">
              {PHONE_DISPLAY}
              <span className="intro-phone-line" aria-hidden="true" />
            </span>
          </div>
        </div>
      )}

      <div className="spine" aria-hidden="true">
        <span className="spine-fill" />
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <a href="#top" className="brand-mark" rel="home" aria-label="Roque Deepwell Drilling Services, home">
            <span className="brand-name">Roque Deepwell</span>
            <span className="brand-sub">Getafe, Bohol</span>
          </a>
          <nav className="header-nav" aria-label="Main navigation">
            <a
              href="#services"
              onClick={() => setActiveSection("services")}
              className={activeSection === "services" ? "is-active" : undefined}
            >
              Services
            </a>
            <a
              href="#wells"
              onClick={() => setActiveSection("wells")}
              className={activeSection === "wells" ? "is-active" : undefined}
            >
              Wells
            </a>
            <a
              href="#pumps"
              onClick={() => setActiveSection("pumps")}
              className={activeSection === "pumps" ? "is-active" : undefined}
            >
              Pumps
            </a>
            <a
              href="#location"
              onClick={() => setActiveSection("location")}
              className={activeSection === "location" ? "is-active" : undefined}
            >
              Location
            </a>
            <a href={PHONE_HREF} className="nav-call">Call now</a>
          </nav>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
          </button>
        </div>
        <nav id="mobile-nav" className={`mobile-nav${menuOpen ? " is-open" : ""}`} aria-label="Mobile navigation">
          <a
            href="#services"
            onClick={() => { setMenuOpen(false); setActiveSection("services"); }}
            className={activeSection === "services" ? "is-active" : undefined}
          >
            Services
          </a>
          <a
            href="#wells"
            onClick={() => { setMenuOpen(false); setActiveSection("wells"); }}
            className={activeSection === "wells" ? "is-active" : undefined}
          >
            Wells
          </a>
          <a
            href="#pumps"
            onClick={() => { setMenuOpen(false); setActiveSection("pumps"); }}
            className={activeSection === "pumps" ? "is-active" : undefined}
          >
            Pumps
          </a>
          <a
            href="#location"
            onClick={() => { setMenuOpen(false); setActiveSection("location"); }}
            className={activeSection === "location" ? "is-active" : undefined}
          >
            Location
          </a>
          <a href={PHONE_HREF} className="nav-call">Call now</a>
        </nav>
      </header>

      <main>
        {/* 1 — Opening */}
        <section id="top" className="section hero wrap" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <h1 id="hero-heading" className="hero-title">
              <span className="reveal-line"><span>Deepwell drilling</span></span>
              <span className="reveal-line"><span>in <em>Getafe, Bohol.</em></span></span>
            </h1>
            <p className="hero-lead" data-fade>
              Deepwell and shallow well drilling, pump work and plumbing.
            </p>
            <div className="hero-actions" data-fade>
              <a href={PHONE_HREF} className="ts-button">Call now</a>
              <a href="#services" className="ts-button is-ghost">See the services</a>
            </div>
          </div>
          <figure className="hero-figure">
            <WellElevation />
            <figcaption>Well elevation, water line and pump connection.</figcaption>
          </figure>
        </section>

        <Seam />

        {/* 2 — Services */}
        <section id="services" className="section services wrap" aria-labelledby="services-heading">
          <h2 id="services-heading" className="section-title">
            <span className="reveal-line"><span>Wells, pumps,</span></span>
            <span className="reveal-line"><span>and water lines.</span></span>
          </h2>
          <div className="ledger">
            {services.map((group) => (
              <div className="ledger-group" key={group.group}>
                <h3 className="ledger-group-name" data-fade>{group.group}</h3>
                <ul className="ledger-list">
                  {group.items.map((name) => (
                    <li className="ledger-item" key={name} data-fade>
                      <span className="ledger-item-name">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <Seam />

        {/* 3 — Wells */}
        <section id="wells" className="section wells" aria-labelledby="wells-heading">
          <div className="wrap">
            <div className="section-head">
              <h2 id="wells-heading" className="section-title">
                <span className="reveal-line"><span>Two ways to</span></span>
                <span className="reveal-line"><span>reach water.</span></span>
              </h2>
              <p className="section-intro" data-fade>
                The right borehole depends on what lies beneath your site.
              </p>
            </div>

            <figure className="wells-figure">
              <WellsComparison />
            </figure>

            <div className="wells-captions">
              <div>
                <h3 data-fade>Shallow well</h3>
                <p data-fade>Water closer to the surface.</p>
              </div>
              <div>
                <h3 data-fade>Deepwell</h3>
                <p data-fade>A deeper water source.</p>
              </div>
            </div>

            <p className="wells-note" data-fade>
              Illustration only. Depth and casing are discussed for your site.
            </p>
          </div>
        </section>

        <Seam />

        {/* 4 — Pumps */}
        <section id="pumps" className="section pumps wrap" aria-labelledby="pumps-heading">
          <div className="section-head">
            <h2 id="pumps-heading" className="section-title">
              <span className="reveal-line"><span>Pumps and plumbing.</span></span>
            </h2>
            <p className="section-intro" data-fade>
              New installations, repairs and upkeep.
            </p>
          </div>

          <div className="pumps-grid">
            <figure className="pumps-figure" data-fade>
              <HandPumpDiagram />
              <figcaption>Hand pump and water line.</figcaption>
            </figure>
            <p className="pump-copy" data-fade>
              From fitting a new pump or hand pump to servicing one that has
              stopped, with the plumbing to carry the water.
            </p>
          </div>
        </section>

        <Seam />

        {/* 5 — Before you call */}
        <section id="before-call" className="section prepare" aria-labelledby="prepare-heading">
          <div className="wrap">
            <div className="section-head">
              <h2 id="prepare-heading" className="section-title">
                <span className="reveal-line"><span>Before you call.</span></span>
              </h2>
              <p className="section-intro" data-fade>
                Have these ready so the call goes smoothly.
              </p>
            </div>

            <div className="prepare-grid">
              {callDetails.map((detail) => (
                <div className="prepare-item" key={detail.title} data-fade>
                  <h3>{detail.title}</h3>
                  <p>{detail.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Seam />

        {/* 6 — Location */}
        <section id="location" className="section location wrap" aria-labelledby="location-heading">
          <h2 id="location-heading" className="location-address">
            <span className="reveal-line"><span>Purok 4, San Jose,</span></span>
            <span className="reveal-line"><span>Getafe, Bohol.</span></span>
          </h2>
          <StrataLines />
        </section>

        <Seam />

        {/* 7 — Proprietor */}
        <section id="proprietor" className="section proprietor wrap" aria-labelledby="proprietor-heading">
          <p id="proprietor-heading" className="proprietor-line" data-fade>
            <span className="proprietor-role">Proprietor</span> Roque S. Enriquez
          </p>
        </section>

        <Seam />

        {/* 8 — Contact */}
        <section id="contact" className="section contact wrap" aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="contact-title">
            <span className="reveal-line"><span>Call to book.</span></span>
          </h2>
          <a href={PHONE_HREF} className="contact-number" aria-label={`Call ${PHONE_DISPLAY}`} data-fade>
            {PHONE_DISPLAY}
            <span className="contact-line" aria-hidden="true" />
          </a>
          <p className="contact-hint" data-fade>Tap to call about your well or pump.</p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>Roque Deepwell Drilling Services</span>
          <a href="https://www.facebook.com/profile.php?id=100063952329029" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
