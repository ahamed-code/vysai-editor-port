import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  X,
  ExternalLink,
  Maximize2,
} from "lucide-react";

/* =========================================================
   TYPES
   ========================================================= */

export type Category =
  | "All"
  | "ON TREND"
  | "GLIMPSE"
  | "PERSONAL BRANDING"
  | "CINEMATIC"
  | "SAAS VIDEOS";

export type VideoItem = {
  id: number;
  title: string;
  category: Exclude<Category, "All">;
  duration: string;
  description: string;
  driveId: string;
  videoUrl: string;
  thumbnail: string;
  
};

/* =========================================================
   CATEGORIES
   ========================================================= */

export const CATEGORIES: Category[] = [
  "All",
  "ON TREND",
  "GLIMPSE",
  "PERSONAL BRANDING",
  "CINEMATIC",
  "SAAS VIDEOS"
];

/* =========================================================
   VIDEO DATA
   ========================================================= */

export const VIDEOS: VideoItem[] = [
  {
    id: 2,
    title: "Golden Marbles — On Trend",
    category: "ON TREND",
    duration: "9:16",
    description:
      "A premium short-form social media edit created for Golden Marbles with a modern, trend-driven visual style.",
    driveId:
      "1hBJgFqt_8YN2VZhfxvKOECwEnM1Fseda",
    videoUrl:
      "https://drive.google.com/file/d/1hBJgFqt_8YN2VZhfxvKOECwEnM1Fseda/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1hBJgFqt_8YN2VZhfxvKOECwEnM1Fseda&sz=w1000",
  },

  {
    id: 3,
    title: "Oh My Kulfi — Singing Offer",
    category: "GLIMPSE",
    duration: "9:16",
    description:
      "A creative promotional glimpse for Oh My Kulfi featuring a singing-based offer concept.",
    driveId:
      "1ID0nP_21DoM7sJ2uNKCe9qQK4048jLQM",
    videoUrl:
      "https://drive.google.com/file/d/1ID0nP_21DoM7sJ2uNKCe9qQK4048jLQM/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1ID0nP_21DoM7sJ2uNKCe9qQK4048jLQM&sz=w1000",
  },

  {
    id: 4,
    title: "Oh My Kulfi — Poonamallee Opening",
    category: "GLIMPSE",
    duration: "9:16",
    description:
      "A cinematic opening-day glimpse capturing the launch and energy of the Oh My Kulfi Poonamallee location.",
    driveId:
      "1Mw0NGEXSMGP7kpMVR0BA7e91lhia0SHJ",
    videoUrl:
      "https://drive.google.com/file/d/1Mw0NGEXSMGP7kpMVR0BA7e91lhia0SHJ/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1Mw0NGEXSMGP7kpMVR0BA7e91lhia0SHJ&sz=w1000",
  },

  {
    id: 5,
    title: "Kurumba Review — Oh My Kulfi",
    category: "ON TREND",
    duration: "9:16",
    description:
      "A customer review focused short-form edit for Oh My Kulfi, designed around authentic social proof and engagement.",
    driveId:
      "1kvhUwYv8TrMRXVgjkujDifnfY8hgSjBw",
    videoUrl:
      "https://drive.google.com/file/d/1kvhUwYv8TrMRXVgjkujDifnfY8hgSjBw/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1kvhUwYv8TrMRXVgjkujDifnfY8hgSjBw&sz=w1000",
  },

  {
    id: 6,
    title: "Chennai Agreement Signing — Oh My Kulfi",
    category: "GLIMPSE",
    duration: "9:16",
    description:
      "A polished brand-event glimpse showcasing the Chennai agreement signing for Oh My Kulfi.",
    driveId:
      "1MEp8D-vSt4wkA2Uz-emmzdbDO579MoUB",
    videoUrl:
      "https://drive.google.com/file/d/1MEp8D-vSt4wkA2Uz-emmzdbDO579MoUB/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1MEp8D-vSt4wkA2Uz-emmzdbDO579MoUB&sz=w1000",
  },

  {
    id: 7,
    title: "Oh My Kulfi — AI Video",
    category: "ON TREND",
    duration: "9:16",
    description:
      "An experimental AI-driven social media video created for Oh My Kulfi with a contemporary short-form aesthetic.",
    driveId:
      "1meRj8s6g5llOQQfmOrsrcCz_PPFOlRpr",
    videoUrl:
      "https://drive.google.com/file/d/1meRj8s6g5llOQQfmOrsrcCz_PPFOlRpr/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1meRj8s6g5llOQQfmOrsrcCz_PPFOlRpr&sz=w1000",
  },

  {
    id: 8,
    title: "Banu Promoters — Personal Branding",
    category: "PERSONAL BRANDING",
    duration: "9:16",
    description:
      "A personal branding video created for Banu Promoters, focused on authority, personality and real-estate communication.",
    driveId:
      "1PYPZPU6pahKKuXAcnpfchHNdqr5t15dh",
    videoUrl:
      "https://drive.google.com/file/d/1PYPZPU6pahKKuXAcnpfchHNdqr5t15dh/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1PYPZPU6pahKKuXAcnpfchHNdqr5t15dh&sz=w1000",
  },

  {
    id: 9,
    title: "Banu Promoters — Cinematic Land",
    category: "CINEMATIC",
    duration: "9:16",
    description:
      "A cinematic real-estate land video for Banu Promoters with an immersive visual storytelling approach.",
    driveId:
      "1S9eVPiwy-5QAHqU0XtSMugcQQbKeQ69_",
    videoUrl:
      "https://drive.google.com/file/d/1S9eVPiwy-5QAHqU0XtSMugcQQbKeQ69_/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1S9eVPiwy-5QAHqU0XtSMugcQQbKeQ69_&sz=w1000",
  },

  {
    id: 10,
    title: "Banu Promoters — Brand Film",
    category: "PERSONAL BRANDING",
    duration: "9:16",
    description:
      "A premium branding edit for Banu Promoters designed to communicate the real-estate brand with a polished visual identity.",
    driveId:
      "1zvMTvFPT-SzcB-Q2w0rU97VUQzl7Qma9",
    videoUrl:
      "https://drive.google.com/file/d/1zvMTvFPT-SzcB-Q2w0rU97VUQzl7Qma9/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1zvMTvFPT-SzcB-Q2w0rU97VUQzl7Qma9&sz=w1000",
  },
  {
    id: 11,
    title: "SaaS Product — Explainer",
    category: "SAAS VIDEOS",  
  duration: "9:16",
    description:
      "A SaaS product explainer video designed to communicate the product's value proposition and features in a clear and engaging manner.",
    driveId: "1IN5G5xEibhggBjXm_CahqaWpI-7LypDh",
    videoUrl:
      "https://drive.google.com/file/d/1IN5G5xEibhggBjXm_CahqaWpI-7LypDh/preview",
    thumbnail:
      "https://drive.google.com/thumbnail?id=1IN5G5xEibhggBjXm_CahqaWpI-7LypDh&sz=w1000",
  }

  /* 
    id: 11 (SaaS Product — Explainer) removed for now —
    it still had "YOUR_GOOGLE_DRIVE_ID" as a placeholder,
    which breaks the thumbnail and the video preview.
    Add it back once you have a real Google Drive file ID,
    following the same shape as the objects above.
  */
];

/* =========================================================
   VIDEO CARD
   ========================================================= */
function VideoCard({
  video,
  onOpen,
}: {
  video: VideoItem;
  onOpen: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      layout
      initial={{
        opacity: 0,
        y: 18,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: -10,
      }}
      transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group
        relative
        block
        w-full
        overflow-hidden
        rounded-2xl
        text-left
        shadow-[var(--shadow-card)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-[var(--shadow-card-hover)]
      "
    >
      {/* =================================================
          9:16 CARD
          ================================================= */}

      <div
        className="
          relative
          aspect-[9/16]
          w-full
          overflow-hidden
          bg-black
        "
      >
        {/* THUMBNAIL */}

        {imgError ? (
          <div
            className="
              flex
              h-full
              w-full
              items-center
              justify-center
              bg-neutral-900
              text-white/40
            "
          >
            <Play className="h-10 w-10" />
          </div>
        ) : (
          <img
            src={video.thumbnail}
            alt={video.title}
            width={900}
            height={1600}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="
              h-full
              w-full
              object-cover
              brightness-[0.82]
              transition-transform
              duration-700
              group-hover:scale-105
            "
          />
        )}

        {/* GRADIENT */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black
            via-black/20
            to-transparent
          "
        />

        {/* CATEGORY */}

        <span
          className="
            absolute
            left-3
            top-3
            rounded-full
            bg-black/55
            px-3
            py-1.5
            text-[9px]
            font-bold
            tracking-[0.12em]
            text-white
            backdrop-blur-md
          "
        >
          {video.category}
        </span>

        {/* 9:16 */}

        <span
          className="
            absolute
            right-3
            top-3
            rounded-md
            border
            border-white/15
            bg-black/50
            px-2
            py-1
            text-[9px]
            font-semibold
            text-white
            backdrop-blur-md
          "
        >
          9:16
        </span>

        {/* PLAY */}

        <span
          className="
            absolute
            left-1/2
            top-1/2
            grid
            h-14
            w-14
            -translate-x-1/2
            -translate-y-1/2
            place-items-center
            rounded-full
            bg-white/95
            text-primary
            shadow-2xl
            transition-all
            duration-300
            group-hover:scale-110
            group-hover:bg-white
          "
        >
          <Play className="ml-1 h-5 w-5 fill-current" />
        </span>

        {/* CONTENT */}

        <div
          className="
            absolute
            inset-x-0
            bottom-0
            p-4
          "
        >
          <h3
            className="
              text-[15px]
              font-bold
              leading-snug
              text-white
            "
          >
            {video.title}
          </h3>

          <div
            className="
              mt-3
              flex
              items-center
              justify-between
            "
          >
            <span
              className="
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.12em]
                text-white/65
              "
            >
              WATCH PROJECT
            </span>

            <span
              className="
                grid
                h-8
                w-8
                place-items-center
                rounded-full
                border
                border-white/20
                bg-white/10
                text-white
                backdrop-blur-md
                transition-all
                group-hover:bg-white
                group-hover:text-black
              "
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

/* =========================================================
   VIDEO MODAL
   ========================================================= */

function VideoModal({
  video,
  onClose,
}: {
  video: VideoItem;
  onClose: () => void;
}) {
  const [showIframe, setShowIframe] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    // Wait for the modal's entry animation to finish before
    // mounting the heavy Drive iframe — avoids jank on mobile.
    const timer = setTimeout(() => {
      setShowIframe(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  // Lock background scroll while modal is open —
  // prevents the page behind from moving/jank on mobile.
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="
        fixed
        inset-0
        z-[2000]
        flex
        items-center
        justify-center
        bg-black/90
        p-3
        backdrop-blur-xl
        sm:p-6
      "
    >
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.96,
          y: 12,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          scale: 0.97,
          y: 8,
        }}
        transition={{
          duration: 0.28,
          ease: [0.22, 1, 0.36, 1],
        }}
        onClick={(e) =>
          e.stopPropagation()
        }
        className="
          relative
          w-full
          max-w-[430px]
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-black
          shadow-2xl
        "
      >
        {/* CLOSE */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="
            absolute
            right-3
            top-3
            z-30
            grid
            h-10
            w-10
            place-items-center
            rounded-full
            bg-black/70
            text-white
            backdrop-blur-md
            transition-all
            duration-300
            hover:scale-105
            hover:bg-primary
          "
        >
          <X className="h-4 w-4" />
        </button>

        {/* 9:16 VIDEO */}

        <div
          className="
            relative
            aspect-[9/16]
            w-full
            overflow-hidden
            bg-black
          "
        >
          {/* THUMBNAIL + SPINNER shown until iframe finishes loading */}

          {!iframeLoaded && (
            <div className="absolute inset-0 z-10">
              <img
                src={video.thumbnail}
                alt={video.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              </div>
            </div>
          )}

          {showIframe && (
            <iframe
              src={video.videoUrl}
              title={video.title}
              loading="lazy"
              onLoad={() => setIframeLoaded(true)}
              className="
                absolute
                inset-0
                h-full
                w-full
                border-0
              "
              allow="
                autoplay;
                fullscreen;
                picture-in-picture;
                encrypted-media
              "
              allowFullScreen
            />
          )}
        </div>

        {/* INFO */}

        <div
          className="
            max-h-[28vh]
            overflow-y-auto
            bg-card
            p-5
          "
        >
          <span
            className="
              inline-flex
              rounded-full
              bg-secondary
              px-3
              py-1
              text-[10px]
              font-bold
              uppercase
              tracking-[0.08em]
              text-primary
            "
          >
            {video.category}
          </span>

          <h3
            className="
              mt-3
              font-display
              text-xl
              font-extrabold
              tracking-[-0.02em]
              text-ink
            "
          >
            {video.title}
          </h3>

          <p
            className="
              mt-2
              text-sm
              leading-6
              text-ink-soft
            "
          >
            {video.description}
          </p>

          <a
            href={`https://drive.google.com/file/d/${video.driveId}/view`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-5
              inline-flex
              items-center
              gap-2
              text-xs
              font-bold
              text-primary
              hover:opacity-70
            "
          >
            Open in Google Drive
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* =========================================================
   PORTFOLIO SECTION
   ========================================================= */

export function PortfolioSection() {
  const [category, setCategory] =
    useState<Category>("All");

  const [selected, setSelected] =
    useState<VideoItem | null>(null);

  /* =======================================================
     NAV → PORTFOLIO CATEGORY MAPPING
     
     HEADER CAN SEND:

     "All"
     "ON TREND"
     "GLIMPSE"
     "PERSONAL BRANDING"
     "CINEMATIC"

     This listener receives that event and filters
     the portfolio automatically.
     ======================================================= */

  useEffect(() => {
    const handleCategoryChange = (
      event: Event
    ) => {
      const customEvent =
        event as CustomEvent<{
          category?: string;
        }>;

      const requestedCategory =
        customEvent.detail?.category;

      if (!requestedCategory) return;

      const normalized =
        requestedCategory
          .trim()
          .toLowerCase();

      const matchedCategory =
        CATEGORIES.find(
          (item) =>
            item.toLowerCase() ===
            normalized
        );

      if (!matchedCategory) return;

      setCategory(matchedCategory);

      /* Scroll to portfolio */

      requestAnimationFrame(() => {
        document
          .getElementById("explore")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      });
    };

    window.addEventListener(
      "portfolio-category-change",
      handleCategoryChange
    );

    return () => {
      window.removeEventListener(
        "portfolio-category-change",
        handleCategoryChange
      );
    };
  }, []);

  /* =======================================================
     ESC → CLOSE MODAL
     ======================================================= */

  useEffect(() => {
    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  /* =======================================================
     FILTER VIDEOS
     ======================================================= */

  const filtered = useMemo(() => {
    if (category === "All") {
      return VIDEOS;
    }

    return VIDEOS.filter(
      (video) =>
        video.category === category
    );
  }, [category]);

  /* =======================================================
     CATEGORY BUTTON
     ======================================================= */

  const selectCategory = (
    item: Category
  ) => {
    setCategory(item);

    requestAnimationFrame(() => {
      document
        .getElementById("explore")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    });
  };

  return (
    <section
      id="explore"
      className="
        scroll-mt-[80px]
        bg-background
        pb-16
        pt-4
        sm:pb-20
      "
    >
      <div
        className="
          mx-auto
          max-w-[1240px]
          px-5
          sm:px-8
        "
      >
        {/* =================================================
            HEADER
            ================================================= */}

        <div className="text-center">
          <div
            className="
              flex
              items-center
              justify-center
              gap-4
            "
          >
            <span
              className="
                h-[2px]
                w-8
                rounded-full
                bg-primary
              "
            />

            <p
              className="
                text-[11px]
                font-semibold
                tracking-[0.18em]
                text-primary
              "
            >
              OUR VIDEO WORK
            </p>

            <span
              className="
                h-[2px]
                w-8
                rounded-full
                bg-primary
              "
            />
          </div>

          <h2
            className="
              mt-4
              font-display
              text-3xl
              font-extrabold
              tracking-[-0.03em]
              text-ink
              sm:text-4xl
              lg:text-[2.75rem]
            "
          >
            EXPLORE OUR{" "}
            <span className="text-primary">
              EDITS
            </span>
          </h2>

          <div
            className="
              mt-4
              flex
              items-center
              justify-center
              gap-3
            "
          >
            <span
              className="
                h-[2px]
                w-14
                rounded-full
                bg-primary/60
              "
            />

            <Play
              className="
                h-4
                w-4
                fill-primary
                text-primary
              "
            />

            <span
              className="
                h-[2px]
                w-14
                rounded-full
                bg-primary/60
              "
            />
          </div>
        </div>

        {/* =================================================
            CATEGORY FILTERS
            ================================================= */}

        <div
          className="
            no-scrollbar
            mt-9
            flex
            gap-3
            overflow-x-auto
            pb-1
            sm:flex-wrap
            sm:justify-center
            sm:overflow-visible
          "
        >
          {CATEGORIES.map((item) => {
            const active =
              item === category;

            return (
              <button
                key={item}
                type="button"
                onClick={() =>
                  selectCategory(item)
                }
                className={`
                  relative
                  shrink-0
                  rounded-full
                  px-5
                  py-2.5
                  text-[11px]
                  font-semibold
                  transition-colors
                  duration-300
                  ${
                    active
                      ? "text-primary-foreground"
                      : "border border-border bg-card text-ink hover:border-primary/40 hover:text-primary"
                  }
                `}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="
                      absolute
                      inset-0
                      rounded-full
                      bg-primary
                    "
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 34,
                    }}
                  />
                )}

                <span
                  className="
                    relative
                    z-10
                  "
                >
                  {item}
                </span>
              </button>
            );
          })}
        </div>

        {/* =================================================
            VIDEO GRID
            ================================================= */}

        <motion.div
          layout
          className="
            mt-8
            grid
            grid-cols-2
            gap-4
            sm:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-5
          "
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onOpen={() =>
                  setSelected(video)
                }
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* =================================================
            EMPTY STATE
            ================================================= */}

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="
              py-20
              text-center
            "
          >
            <p
              className="
                text-sm
                font-semibold
                text-ink-soft
              "
            >
              No videos available in this
              category yet.
            </p>
          </motion.div>
        )}
      </div>

      {/* ===================================================
          MODAL
          =================================================== */}

      <AnimatePresence>
        {selected && (
          <VideoModal
            key={selected.id}
            video={selected}
            onClose={() =>
              setSelected(null)
            }
          />
        )}
      </AnimatePresence>
    </section>
  );
}