import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { motion, type Variants } from "motion/react";
import { animate } from "animejs";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/intro1")({
  head: () => ({
    meta: [
      { title: "Formë — Intro study" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Intro1,
});

// ---------------------------------------------------------------------------
// Intro concept II — cinematic editorial cover.
//   • Motion: the image clip-reveal + slow Ken-Burns, the masked letter reveal
//     (each glyph wipes up from behind its own mask), the line sweep and the
//     fade-ups.
//   • anime.js: the endlessly rotating circular "enter" badge.
// Standalone preview at /intro1; the live homepage intro is untouched.
// ---------------------------------------------------------------------------

const LETTERS = "FORMË".split("");

const EASE = [0.22, 1, 0.36, 1] as const;

const letterMask: Variants = {
  hidden: { y: "115%" },
  show: (i: number) => ({
    y: "0%",
    transition: { delay: 0.6 + i * 0.09, duration: 1.1, ease: EASE },
  }),
};

function Intro1() {
  const badgeRef = useRef<HTMLDivElement>(null);
  // `?still` renders every element in its settled state (for static capture /
  // reduced-motion); otherwise the entrance animations play.
  const still =
    typeof window !== "undefined" && new URLSearchParams(window.location.search).has("still");

  useEffect(() => {
    if (typeof window === "undefined" || !badgeRef.current || still) return;
    const a = animate(badgeRef.current, {
      rotate: "1turn",
      duration: 16000,
      ease: "linear",
      loop: true,
    });
    return () => {
      a.revert();
    };
  }, [still]);

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden bg-[#14100d] text-panna">
      {/* Hero image — clip-wipe reveal + slow Ken-Burns */}
      <motion.div
        initial={still ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.3, ease: EASE }}
        className="absolute inset-0"
      >
        <motion.img
          src={hero}
          alt=""
          initial={still ? false : { scale: 1.25 }}
          animate={{ scale: 1 }}
          transition={{ duration: 7, ease: "easeOut" }}
          className="h-full w-full object-cover object-center"
        />
        {/* Legibility + mood gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
      </motion.div>

      {/* Viewfinder frame */}
      <motion.div
        initial={still ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
        className="pointer-events-none absolute inset-0"
      >
        <span className="absolute top-6 left-6 h-4 w-px bg-panna/60 sm:top-10 sm:left-10" />
        <span className="absolute top-6 left-6 h-px w-4 bg-panna/60 sm:top-10 sm:left-10" />
        <span className="absolute top-6 right-6 h-4 w-px bg-panna/60 sm:top-10 sm:right-10" />
        <span className="absolute top-6 right-6 h-px w-4 bg-panna/60 sm:top-10 sm:right-10 sm:ml-auto" />
        <p className="absolute top-6 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.4em] text-panna/70 uppercase sm:top-10">
          Tiranë · Est. MMXXV
        </p>
      </motion.div>

      {/* Bottom-left editorial block */}
      <div className="absolute inset-x-0 bottom-0 px-6 pb-14 sm:px-10 sm:pb-16 md:px-16">
        <motion.p
          initial={still ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: EASE }}
          className="font-mono text-[10px] tracking-[0.42em] text-panna/70 uppercase sm:text-[11px]"
        >
          Dress rental studio
        </motion.p>

        {/* Masked wordmark */}
        <h1
          aria-label="Formë"
          className="mt-3 flex font-display leading-[0.92] text-[clamp(4rem,17vw,13rem)]"
          style={{ letterSpacing: "-0.01em" }}
        >
          {LETTERS.map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden pt-[0.12em]">
              <motion.span
                custom={i}
                variants={letterMask}
                initial={still ? false : "hidden"}
                animate="show"
                className="inline-block"
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-5 flex items-center gap-5">
          <motion.span
            initial={still ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, duration: 1, ease: EASE }}
            className="hidden h-px w-24 origin-left bg-panna/50 sm:block"
          />
          <motion.p
            initial={still ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.9, ease: EASE }}
            className="font-display text-[clamp(1.2rem,3.6vw,2rem)] tracking-tight text-panna/90 italic"
          >
            your perfect dress
          </motion.p>
        </div>

        {/* Mobile enter button (the rotating badge is desktop-only) */}
        <motion.div
          initial={still ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8, ease: EASE }}
          className="mt-8 sm:hidden"
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-3 rounded-full border border-panna/40 bg-black/25 px-7 py-3.5 font-mono text-[11px] tracking-[0.22em] text-panna uppercase backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
          >
            Enter the studio
            <span className="transition-transform duration-500 group-hover:translate-x-1">↗</span>
          </Link>
        </motion.div>
      </div>

      {/* Rotating circular enter badge (anime.js) */}
      <motion.div
        initial={still ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.8, duration: 0.8, ease: EASE }}
        className="absolute right-10 bottom-16 hidden sm:block md:right-16"
      >
        <Link
          to="/"
          aria-label="Enter the studio"
          className="group relative grid h-24 w-24 place-items-center sm:h-28 sm:w-28"
        >
          {/* soft dark halo so the badge reads over bright image areas */}
          <div
            className="pointer-events-none absolute -inset-5 -z-10 rounded-full"
            style={{ background: "radial-gradient(closest-side, rgba(18,14,11,0.5), transparent)" }}
          />
          <div ref={badgeRef} className="absolute inset-0">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <defs>
                <path
                  id="badge-circle"
                  d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                  fill="none"
                />
              </defs>
              <text className="fill-panna/80" fontSize="8.2" letterSpacing="2.2">
                <textPath href="#badge-circle" startOffset="0%">
                  ENTER THE STUDIO · FORMË ·&nbsp;
                </textPath>
              </text>
            </svg>
          </div>
          <span className="grid h-12 w-12 place-items-center rounded-full border border-panna/40 bg-black/25 text-panna backdrop-blur-sm transition-colors duration-500 group-hover:border-accent group-hover:bg-accent/15 group-hover:text-accent sm:h-14 sm:w-14">
            <span className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </span>
        </Link>
      </motion.div>

      {/* Grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
