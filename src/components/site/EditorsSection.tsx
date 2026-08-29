import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

import { EDITORS, type Editor } from "@/data/portfolio";


function EditorCard({
  editor,
  index,
}: {
  editor: Editor;
  index: number;
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[26px]
        border
        border-border/70
        bg-card
        p-5
        text-center
        transition-all
        duration-500
        hover:-translate-y-3
        hover:border-primary/40
        hover:shadow-[0_25px_70px_-20px_hsl(var(--primary)/0.35)]
      "
    >
     
      <div
        className="
          pointer-events-none
          absolute
          -right-20
          -top-20
          h-48
          w-48
          rounded-full
          bg-primary/10
          blur-3xl
          opacity-0
          transition-all
          duration-500
          group-hover:opacity-100
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -bottom-24
          -left-20
          h-52
          w-52
          rounded-full
          bg-primary/5
          blur-3xl
          opacity-0
          transition-all
          duration-700
          group-hover:opacity-100
        "
      />

      {/* =================================================
          TOP LABEL
      ================================================= */}

      <div className="relative mb-5 flex items-center justify-between">
        <span
          className="
            rounded-full
            border
            border-border
            bg-background/60
            px-3
            py-1
            text-[9px]
            font-bold
            uppercase
            tracking-[0.16em]
            text-ink-soft
            backdrop-blur-sm
          "
        >
          Editor
        </span>

        <span
          className="
            flex
            h-7
            w-7
            items-center
            justify-center
            rounded-full
            border
            border-border
            text-ink-soft
            transition-all
            duration-300
            group-hover:border-primary/40
            group-hover:bg-primary
            group-hover:text-primary-foreground
          "
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* =================================================
          PROFILE IMAGE
      ================================================= */}

      <div className="relative mx-auto w-fit">
        {/* Image Glow */}

        <div
          className="
            absolute
            inset-[-8px]
            rounded-full
            bg-primary/20
            blur-xl
            opacity-0
            transition-all
            duration-500
            group-hover:opacity-100
          "
        />

        {/* Gradient Ring */}

        <div
          className="
            relative
            aspect-square
            h-[150px]
            w-[150px]
            rounded-full
            bg-[image:var(--gradient-cta)]
            p-[3px]
            transition-transform
            duration-500
            group-hover:scale-[1.04]
          "
        >
          <div
            className="
              relative
              h-full
              w-full
              overflow-hidden
              rounded-full
              bg-background
            "
          >
            <img
              src={editor.portrait}
              alt={`${editor.name}, ${editor.role}`}
              width={816}
              height={816}
              loading="lazy"
              className="
                absolute
                inset-0
                !h-full
                !w-full
                object-cover
                object-center
                transition-transform
                duration-700
                ease-out
                group-hover:scale-[1.08]
              "
            />

            {/* Image Overlay */}

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/20
                via-transparent
                to-white/10
                opacity-0
                transition-opacity
                duration-500
                group-hover:opacity-100
              "
            />
          </div>
        </div>
      </div>

      {/* =================================================
          EDITOR NAME
      ================================================= */}

      <h3
        className="
          relative
          mt-6
          font-display
          text-xl
          font-extrabold
          tracking-[-0.02em]
          text-primary
        "
      >
        {editor.name}
      </h3>

      {/* =================================================
          EDITOR ROLE
      ================================================= */}

      <p
        className="
          relative
          mt-1.5
          text-[11px]
          font-bold
          uppercase
          tracking-[0.13em]
          text-ink
        "
      >
        {editor.role}
      </p>

      {/* =================================================
          DESCRIPTION
      ================================================= */}

      <p
        className="
          relative
          mx-auto
          mt-3
          max-w-[17rem]
          text-[13px]
          leading-6
          text-ink-soft
        "
      >
        {editor.description}
      </p>

      {/* =================================================
          SOCIAL ICONS
      ================================================= */}

      <div className="relative mt-5 flex items-center justify-center gap-2.5">
        <a
          href="#contact"
          aria-label={`${editor.name} LinkedIn`}
          className="
            grid
            h-9
            w-9
            place-items-center
            rounded-xl
            border
            border-border
            bg-background/60
            text-ink-soft
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-primary/30
            hover:bg-primary
            hover:text-primary-foreground
          "
        >
          <Linkedin className="h-4 w-4" />
        </a>

        <a
          href="#contact"
          aria-label={`${editor.name} Instagram`}
          className="
            grid
            h-9
            w-9
            place-items-center
            rounded-xl
            border
            border-border
            bg-background/60
            text-ink-soft
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-primary/30
            hover:bg-primary
            hover:text-primary-foreground
          "
        >
          <Instagram className="h-4 w-4" />
        </a>

        <a
          href="#contact"
          aria-label={`${editor.name} YouTube`}
          className="
            grid
            h-9
            w-9
            place-items-center
            rounded-xl
            border
            border-border
            bg-background/60
            text-ink-soft
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-primary/30
            hover:bg-primary
            hover:text-primary-foreground
          "
        >
          <Youtube className="h-4 w-4" />
        </a>
      </div>

      {/* =================================================
          VIEW THEIR WORK
          GOOGLE DRIVE
      ================================================= */}

      <motion.a
        href={`/editors/${editor.slug}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{
          scale: 1.025,
        }}
        whileTap={{
          scale: 0.97,
        }}
        className="
          group/btn
          relative
          mt-6
          flex
          w-full
          items-center
          justify-center
          gap-2
          overflow-hidden
          rounded-xl
          border
          border-primary/20
          bg-primary
          px-5
          py-3.5
          text-[10px]
          font-extrabold
          uppercase
          tracking-[0.14em]
          text-primary-foreground
          transition-all
          duration-300
          hover:border-primary
          hover:shadow-[0_10px_35px_-10px_hsl(var(--primary)/0.7)]
        "
      >
        {/* Shine Animation */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-y-0
            -left-[80%]
            w-[45%]
            -skew-x-12
            bg-white/25
            transition-all
            duration-700
            group-hover/btn:left-[130%]
          "
        />

        <span className="relative">
          VIEW THEIR WORK
        </span>

        <ArrowUpRight
          className="
            relative
            h-4
            w-4
            transition-transform
            duration-300
            group-hover/btn:translate-x-0.5
            group-hover/btn:-translate-y-0.5
          "
        />
      </motion.a>
    </motion.article>
  );
}

/* =========================================================
   EDITORS SECTION
   ========================================================= */

export function EditorsSection() {
  return (
    <section
      id="editors"
      className="
        bg-background
        py-16
        sm:py-20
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
            SECTION TITLE
        ================================================= */}

        <div className="mb-10 flex items-center justify-center gap-4">
          <span
            className="
              h-[2px]
              w-10
              rounded-full
              bg-primary
            "
          />

          <h2
            className="
              font-display
              text-sm
              font-extrabold
              tracking-[0.16em]
              text-primary
              sm:text-base
            "
          >
            MEET THE EDITORS
          </h2>

          <span
            className="
              h-[2px]
              w-10
              rounded-full
              bg-primary
            "
          />
        </div>

        {/* =================================================
            EDITOR GRID
        ================================================= */}

        <div
          className="
            grid
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {EDITORS.map((editor, index) => (
            <EditorCard
              key={editor.name}
              editor={editor}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}