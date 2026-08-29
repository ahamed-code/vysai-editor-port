import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Play,
} from "lucide-react";

export function Hero() {
  const scrollToExplore = () => {
    document.getElementById("explore")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative min-h-[calc(100vh-68px)] overflow-hidden bg-background">
      {/* =====================================================
          SUBTLE BACKGROUND
          ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[15%] h-[420px] w-[420px] rounded-full bg-primary/10 blur-[150px]" />

        <div className="absolute bottom-[-150px] right-[10%] h-[400px] w-[400px] rounded-full bg-primary/5 blur-[140px]" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(hsl(var(--foreground))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--foreground))_1px,transparent_1px)] [background-size:80px_80px]" />
      </div>

      {/* =====================================================
          MAIN HERO
          ===================================================== */}

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-68px)] max-w-[1280px] items-center px-6 py-20 sm:px-10 lg:px-12">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          {/* =================================================
              LEFT CONTENT
              ================================================= */}

          <div className="max-w-[720px]">

            {/* EYEBROW */}

            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
              }}
              className="mb-8 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-primary" />

              <span className="text-[10px] font-bold tracking-[0.22em] text-primary">
                VYSAI DIGITAL MEDIA
              </span>
            </motion.div>

            {/* =================================================
                MAIN HEADING — short, crisp, business-first
                ================================================= */}

            <motion.h1
              initial={{
                opacity: 0,
                y: 35,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[54px] font-black leading-[0.92] tracking-[-0.055em] text-ink sm:text-[74px] md:text-[92px] lg:text-[104px]"
            >
              We cook
              <br />

              <span className="text-primary">
                CONTENT
              </span>

              <br />

              You Grow
              <br />

              <span className="text-primary">
                BUSINESS.
              </span>
            </motion.h1>

            {/* =================================================
                DESCRIPTION
                ================================================= */}

            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
              className="mt-8 max-w-[550px] text-[14px] leading-7 text-ink/55 sm:text-[15px]"
            >
              We turn raw footage into scroll-stopping
              videos, reels and motion content designed
              to build brands, reach audiences and drive
              growth.
            </motion.p>

            {/* =================================================
                CTA
                ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.3,
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              {/* PRIMARY CTA */}

              <button
                type="button"
                onClick={scrollToExplore}
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-[11px] font-bold tracking-[0.08em] text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-bright hover:shadow-[var(--shadow-glow)]"
              >
                EXPLORE OUR WORK

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {/* SECONDARY CTA */}

              <button
                type="button"
                onClick={scrollToContact}
                className="group inline-flex items-center gap-2 px-3 py-4 text-[11px] font-bold tracking-[0.08em] text-ink/70 transition-colors hover:text-primary"
              >
                LET'S WORK TOGETHER

                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
              </button>
            </motion.div>

            {/* =================================================
                BUSINESS-FOCUSED STATS
                ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.8,
                delay: 0.5,
              }}
              className="mt-14 flex flex-wrap items-center gap-6 border-t border-border pt-6 sm:gap-8"
            >
              {/* CLIENTS */}

              <div>
                <p className="text-xl font-black text-ink">
                  10+
                </p>

                <p className="mt-1 text-[8px] font-bold tracking-[0.16em] text-ink/35">
                  CLIENTS
                </p>
              </div>

              <div className="hidden h-8 w-px bg-border sm:block" />

              {/* SERVICES */}

              <div>
                <p className="text-xl font-black text-ink">
                  5+
                </p>

                <p className="mt-1 text-[8px] font-bold tracking-[0.16em] text-ink/35">
                  CONTENT TYPES
                </p>
              </div>

              <div className="hidden h-8 w-px bg-border sm:block" />

              {/* POSITIONING */}

              <div>
                <p className="text-xl font-black text-primary">
                  1
                </p>

                <p className="mt-1 text-[8px] font-bold tracking-[0.16em] text-ink/35">
                  GOAL — YOUR GROWTH
                </p>
              </div>
            </motion.div>
          </div>

          {/* =================================================
              RIGHT — PREMIUM MOBILE PLAYBACK MOCKUP
              ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[360px]"
          >
            {/* AMBIENT GLOW BEHIND PHONE */}

            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.6, 0.9, 0.6],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-[-12%] -z-10 rounded-[60px] bg-[radial-gradient(circle_at_50%_30%,hsl(var(--primary)/0.35),transparent_65%)] blur-2xl"
            />

            {/* PHONE BODY */}

            <div className="relative rounded-[46px] border border-white/10 bg-gradient-to-b from-[#1a1a1a] to-[#050505] p-[10px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.55)]">

              {/* SIDE BUTTONS */}

              <div className="absolute -left-[2px] top-24 h-8 w-[3px] rounded-r-full bg-[#2a2a2a]" />
              <div className="absolute -left-[2px] top-36 h-14 w-[3px] rounded-r-full bg-[#2a2a2a]" />
              <div className="absolute -right-[2px] top-32 h-16 w-[3px] rounded-l-full bg-[#2a2a2a]" />

              {/* SCREEN */}

              <div className="relative aspect-[9/19.5] overflow-hidden rounded-[36px] bg-[#090909]">

                {/* CINEMATIC LIGHT */}

                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    x: [0, 12, 0],
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-[-20%] bg-[radial-gradient(circle_at_35%_30%,hsl(var(--primary)/0.85),transparent_30%),radial-gradient(circle_at_70%_80%,hsl(var(--primary)/0.3),transparent_38%),linear-gradient(160deg,#121212,#050505_65%,#121212)]"
                />

                {/* DARK OVERLAY */}

                <div className="absolute inset-0 bg-black/30" />

                {/* FILM GRAIN */}

                <div className="absolute inset-0 opacity-[0.06] [background-image:url('data:image/svg+xml,%3Csvg viewBox=%220 0 180 180%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.7%22/%3E%3C/svg%3E')]" />

                {/* DYNAMIC ISLAND */}

                <div className="absolute left-1/2 top-3 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />

                {/* TOP METADATA */}

                <div className="absolute left-5 right-5 top-11 z-10 flex items-center justify-between">
                  <span className="text-[7px] font-bold tracking-[0.25em] text-white/60">
                    VYSAI / 2026
                  </span>

                  <span className="text-[7px] font-bold tracking-[0.2em] text-white/40">
                    REEL 001
                  </span>
                </div>

                {/* =================================================
                    CENTER TYPOGRAPHY
                    ================================================= */}

                <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center">
                  <div>

                    <motion.p
                      animate={{
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                      }}
                      className="mb-3 text-[8px] font-bold tracking-[0.3em] text-primary"
                    >
                      MADE FOR MOBILE
                    </motion.p>

                    <h2 className="text-3xl font-black leading-[0.9] tracking-[-0.05em] text-white sm:text-4xl">
                      STOP
                      <br />
                      THE
                      <br />
                      <span className="text-primary">
                        SCROLL.
                      </span>
                    </h2>

                  </div>
                </div>

                {/* PLAY BUTTON */}

                <button
                  type="button"
                  onClick={scrollToExplore}
                  aria-label="Explore our work"
                  className="absolute left-1/2 top-[68%] z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-primary hover:text-primary-foreground"
                >
                  <Play className="h-5 w-5 fill-current" />
                </button>

                {/* BOTTOM METADATA / PROGRESS */}

                <div className="absolute bottom-8 left-5 right-5 z-10">
                  <p className="mb-2 text-[7px] font-bold tracking-[0.2em] text-white/40">
                    REELS / ADS / BRAND CONTENT
                  </p>

                  <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      animate={{
                        scaleX: [0, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="h-full w-full origin-left rounded-full bg-primary"
                    />
                  </div>
                </div>

                {/* HOME INDICATOR */}

                <div className="absolute bottom-2 left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full bg-white/50" />
              </div>
            </div>

            {/* =================================================
                FLOATING BUSINESS LABEL
                ================================================= */}

            <motion.div
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 -left-8 rounded-2xl border border-border bg-background px-5 py-4 shadow-xl"
            >
              <p className="text-[8px] font-bold tracking-[0.18em] text-ink/35">
                BUILT FOR
              </p>

              <p className="mt-1 text-[11px] font-black tracking-[0.05em] text-ink">
                BUSINESS GROWTH
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          SCROLL INDICATOR
          ===================================================== */}

      <motion.button
        type="button"
        onClick={scrollToExplore}
        animate={{
          y: [0, 7, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[8px] font-bold tracking-[0.2em] text-ink/30 lg:flex"
      >
        SCROLL TO EXPLORE

        <span className="h-8 w-px bg-border" />
      </motion.button>
    </section>
  );
}