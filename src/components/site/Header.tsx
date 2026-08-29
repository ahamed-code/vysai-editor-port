import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

import logo from "@/assets/Vysailogo.png";

/* =========================================================
   NAVIGATION

   IMPORTANT:
   These category values MUST exactly match
   PortfolioSection / portfolio.ts
   ========================================================= */

const NAV = [
  {
    label: "EXPLORE OUR EDITS",
    category: "All",
  },
  {
    label: "ON TREND",
    category: "ON TREND",
  },
  {
    label: "PERSONAL BRANDING",
    category: "PERSONAL BRANDING",
  },
  {
    label: "GLIMPSE",
    category: "GLIMPSE",
  },
  {
    label: "CINEMATIC",
    category: "CINEMATIC",
  },
  {
    label: "SAAS VIDEOS",
    category: "SAAS VIDEOS",
  },
  {
    label: "OUR EDITORS",
    category: "Editors",
  },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  const [active, setActive] = useState(0);

  /* =======================================================
     LOCK PAGE SCROLL ON MOBILE MENU
     ======================================================= */

  useEffect(() => {
    document.body.style.overflow = open
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* =======================================================
     NAVIGATION
     ======================================================= */

  const handleNavigation = (
    index: number,
    category: string
  ) => {
    setActive(index);
    setOpen(false);

    /* ================================================
       EDITORS SPECIAL CASE
       ================================================ */

    if (category === "Editors") {
      setTimeout(() => {
        document
          .getElementById("editors")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 80);

      return;
    }

    /* ================================================
       SEND CATEGORY TO PORTFOLIO SECTION
       ================================================ */

    window.dispatchEvent(
      new CustomEvent(
        "portfolio-category-change",
        {
          detail: {
            category,
          },
        }
      )
    );

    /* ================================================
       SCROLL TO PORTFOLIO
       ================================================ */

    setTimeout(() => {
      document
        .getElementById("explore")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
  };

  /* =======================================================
     CONTACT
     ======================================================= */

  const handleContact = () => {
    setOpen(false);

    setTimeout(() => {
      document
        .getElementById("contact")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 80);
  };

  /* =======================================================
     LOGO
     ======================================================= */

  const handleLogo = () => {
    setOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* =====================================================
          DESKTOP HEADER
          ===================================================== */}

      <header
        className="
          sticky
          top-0
          z-[1000]
          w-full
          border-b
          border-border
          bg-background/95
          backdrop-blur-md
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[68px]
            max-w-[1240px]
            items-center
            justify-between
            gap-4
            px-5
            sm:px-8
          "
        >
          {/* LOGO */}

          <button
            type="button"
            onClick={handleLogo}
            aria-label="Go to homepage"
            className="
              flex
              shrink-0
              items-center
              border-0
              bg-transparent
              p-0
            "
          >
            <img
              src={logo}
              alt="Vysai Digital Media"
              width={920}
              height={380}
              className="
                h-14
                w-auto
                sm:h-16
                lg:h-[72px]
              "
            />
          </button>

          {/* =================================================
              DESKTOP NAV
              ================================================= */}

          <nav
            className="
              hidden
              items-center
              gap-6
              lg:flex
            "
          >
            {NAV.map((item, index) => (
              <button
                key={item.label}
                type="button"
                onClick={() =>
                  handleNavigation(
                    index,
                    item.category
                  )
                }
                className="
                  relative
                  whitespace-nowrap
                  border-0
                  bg-transparent
                  py-2
                  text-[11px]
                  font-semibold
                  tracking-[0.05em]
                  text-ink
                  transition-colors
                  duration-200
                  hover:text-primary
                "
              >
                {item.label}

                {active === index && (
                  <motion.span
                    layoutId="nav-underline"
                    className="
                      absolute
                      -bottom-1
                      left-0
                      h-[2px]
                      w-full
                      rounded-full
                      bg-primary
                    "
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* RIGHT SIDE */}

          <div
            className="
              flex
              items-center
              gap-3
            "
          >
            <button
              type="button"
              onClick={handleContact}
              className="
                hidden
                items-center
                gap-2
                rounded-full
                bg-primary
                px-5
                py-2.5
                text-[12px]
                font-bold
                tracking-[0.03em]
                text-primary-foreground
                transition-all
                duration-300
                hover:bg-primary-bright
                hover:shadow-[var(--shadow-glow)]
                sm:inline-flex
              "
            >
              Let's Create Magic

              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {/* MOBILE MENU */}

            <button
              type="button"
              aria-label={
                open
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={open}
              onClick={() =>
                setOpen(
                  (value) => !value
                )
              }
              className="
                relative
                z-[10002]
                inline-flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-border
                bg-background
                text-ink
                transition-colors
                hover:bg-secondary
                lg:hidden
              "
            >
              {open ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================
          MOBILE MENU
          ===================================================== */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              x: "100%",
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: "100%",
            }}
            transition={{
              duration: 0.28,
              ease: [
                0.22,
                1,
                0.36,
                1,
              ],
            }}
            className="
              fixed
              inset-0
              z-[9999]
              flex
              h-[100dvh]
              w-full
              flex-col
              bg-white
              lg:hidden
            "
          >
            {/* MOBILE HEADER */}

            <div
              className="
                flex
                h-[72px]
                shrink-0
                items-center
                justify-between
                border-b
                border-gray-200
                bg-white
                px-5
              "
            >
              <button
                type="button"
                onClick={handleLogo}
                className="flex items-center"
              >
                <img
                  src={logo}
                  alt="Vysai Digital Media"
                  className="h-10 w-auto"
                />
              </button>

              <button
                type="button"
                onClick={() =>
                  setOpen(false)
                }
                aria-label="Close menu"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-gray-200
                  bg-white
                  text-gray-900
                  hover:bg-gray-100
                "
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* MOBILE NAV */}

            <div
              className="
                flex
                flex-1
                flex-col
                overflow-y-auto
                bg-white
                px-6
                py-7
              "
            >
              <p
                className="
                  mb-4
                  text-[10px]
                  font-bold
                  tracking-[0.18em]
                  text-primary
                "
              >
                NAVIGATION
              </p>

              <nav className="flex flex-col">
                {NAV.map((item, index) => (
                  <motion.button
                    key={item.label}
                    type="button"
                    initial={{
                      opacity: 0,
                      x: 20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay:
                        index * 0.04,
                    }}
                    onClick={() =>
                      handleNavigation(
                        index,
                        item.category
                      )
                    }
                    className={`
                      flex
                      w-full
                      items-center
                      justify-between
                      border-b
                      border-gray-200
                      py-5
                      text-left
                      text-[14px]
                      font-bold
                      tracking-[0.04em]
                      transition-colors
                      ${
                        active === index
                          ? "text-primary"
                          : "text-gray-900"
                      }
                    `}
                  >
                    <span>
                      {item.label}
                    </span>

                    <ArrowRight
                      className={`
                        h-4
                        w-4
                        transition-transform
                        ${
                          active === index
                            ? "translate-x-1 text-primary"
                            : "text-gray-400"
                        }
                      `}
                    />
                  </motion.button>
                ))}
              </nav>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  onClick={handleContact}
                  className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-full
                    bg-primary
                    px-6
                    py-4
                    text-[13px]
                    font-bold
                    tracking-[0.03em]
                    text-primary-foreground
                    shadow-[var(--shadow-glow)]
                  "
                >
                  Let's Create Magic

                  <ArrowRight className="h-4 w-4" />
                </button>

                <p
                  className="
                    mt-5
                    text-center
                    text-[10px]
                    font-medium
                    tracking-[0.08em]
                    text-gray-400
                  "
                >
                  VYSAI DIGITAL MEDIA
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}