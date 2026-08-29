import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Play } from "lucide-react";
import { EDITORS } from "@/data/portfolio";
import { useEffect, useRef } from "react";

export const Route = createFileRoute("/editors/$slug")({
  component: EditorPage,
});

function EditorPage() {
  const { slug } = Route.useParams();

  const editor = EDITORS.find((item) => item.slug === slug);

  // Store all video iframe references
  const iframeRefs = useRef<(HTMLIFrameElement | null)[]>([]);

  // =========================================================
  // PAUSE ALL OTHER YOUTUBE VIDEOS
  // =========================================================

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== "https://www.youtube.com") return;

      let data;

      try {
        data =
          typeof event.data === "string"
            ? JSON.parse(event.data)
            : event.data;
      } catch {
        return;
      }

      // YouTube sends "infoDelivery" when player state changes
      if (
        data?.event === "infoDelivery" &&
        data?.info?.playerState === 1
      ) {
        iframeRefs.current.forEach((iframe) => {
          if (!iframe) return;

          // Don't pause the iframe that triggered the event
          if (iframe.contentWindow === event.source) return;

          iframe.contentWindow?.postMessage(
            JSON.stringify({
              event: "command",
              func: "pauseVideo",
              args: [],
            }),
            "https://www.youtube.com"
          );
        });
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  // =========================================================
  // EDITOR NOT FOUND
  // =========================================================

  if (!editor) {
    return (
      <div className="min-h-screen bg-background px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold text-ink">
            Editor Not Found
          </h1>

          <p className="mt-4 text-ink-soft">
            We couldn't find an editor with this name.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back Home
          </Link>
        </div>
      </div>
    );
  }

  // =========================================================
  // ADD YOUTUBE API PARAMETERS
  // =========================================================

  const getYouTubeUrl = (url: string) => {
    try {
      const parsedUrl = new URL(url);

      // Add YouTube API support
      parsedUrl.searchParams.set("enablejsapi", "1");
      parsedUrl.searchParams.set("playsinline", "1");

      return parsedUrl.toString();
    } catch {
      return url;
    }
  };

  // =========================================================
  // EDITOR PAGE
  // =========================================================

  return (
    <div className="min-h-screen bg-background">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl items-center px-6 py-5">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Vysai
          </Link>
        </div>
      </header>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <main className="px-6 py-16">
        <div className="mx-auto max-w-6xl">

          {/* =================================================
              EDITOR PROFILE
          ================================================= */}

          <div className="flex flex-col items-center gap-8 md:flex-row md:items-center">

            {/* PORTRAIT */}

            <div className="h-44 w-44 shrink-0 overflow-hidden rounded-full border-4 border-primary/20 shadow-lg">
              <img
                src={editor.portrait}
                alt={editor.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* INFORMATION */}

            <div className="text-center md:text-left">

              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary">
                {editor.role}
              </p>

              <h1 className="mt-2 text-5xl font-extrabold tracking-tight text-ink">
                {editor.name}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-ink-soft">
                {editor.description}
              </p>

            </div>
          </div>

          {/* =================================================
              PORTFOLIO SECTION
          ================================================= */}

          <section className="mt-20">

            {/* SECTION TITLE */}

            <div className="text-center">

              <p className="text-sm font-bold uppercase tracking-[0.15em] text-primary">
                Portfolio
              </p>

              <h2 className="mt-3 text-4xl font-extrabold text-ink">
                {editor.name}'s Work
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-ink-soft">
                Explore the work of {editor.name} and see their editing
                style, storytelling and visual direction.
              </p>

            </div>

            {/* =================================================
                VIDEO GRID — 9:16 PORTRAIT VIDEOS
            ================================================= */}

            {editor.videos && editor.videos.length > 0 ? (

              <div className="mt-12 grid grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 lg:grid-cols-3">

                {editor.videos.map((video, index) => (

                  <article
                    key={`${video.title}-${index}`}
                    className="group w-full max-w-[360px] overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    {/* =================================================
                        9:16 VIDEO PLAYER
                    ================================================= */}

                    <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">

                      <iframe
                        ref={(element) => {
                          iframeRefs.current[index] = element;
                        }}
                        src={getYouTubeUrl(video.url)}
                        title={video.title}
                        className="absolute inset-0 h-full w-full border-0"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />

                    </div>

                    {/* =================================================
                        VIDEO INFORMATION
                    ================================================= */}

                    <div className="flex items-center gap-3 p-5">

                      {/* PLAY ICON */}

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Play className="h-4 w-4 text-primary" />
                      </div>

                      {/* TITLE */}

                      <div className="min-w-0">

                        <h3 className="truncate font-bold text-ink">
                          {video.title}
                        </h3>

                        <p className="mt-1 text-sm text-ink-soft">
                          Video Editing Showcase
                        </p>

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            ) : (

              /* =================================================
                 NO VIDEOS
              ================================================= */

              <div className="mt-12 rounded-2xl border border-dashed border-border px-6 py-16 text-center">

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <Play className="h-6 w-6 text-primary" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-ink">
                  Portfolio Coming Soon
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft">
                  {editor.name}'s video portfolio will be available here
                  soon.
                </p>

              </div>

            )}

          </section>

        </div>
      </main>
    </div>
  );
}