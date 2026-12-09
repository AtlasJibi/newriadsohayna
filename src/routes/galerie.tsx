import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { gallery } from "@/lib/gallery";
import logo from "@/assets/logo-riad-clean.png.asset.json";

export const Route = createFileRoute("/galerie")({
  head: () => ({
    meta: [
      { title: "Galerie — Riad Sohayna" },
      { name: "description", content: "Toutes les photos du Riad Sohayna : patio, bassin, suites, salles de bain et terrasses." },
      { property: "og:title", content: "Galerie — Riad Sohayna" },
      { property: "og:description", content: "Découvrez l'intégralité du Riad Sohayna en images." },
      { property: "og:image", content: gallery[1].src },
    ],
  }),
  component: GaleriePage,
});

function GaleriePage() {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const change = useCallback((dir: number) => {
    setIndex((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length));
  }, []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") change(1);
      if (e.key === "ArrowLeft") change(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, change, close]);

  // Swipe support
  useEffect(() => {
    if (index === null) return;
    let startX = 0;
    const onStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) change(dx < 0 ? 1 : -1);
    };
    window.addEventListener("touchstart", onStart);
    window.addEventListener("touchend", onEnd);
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [index, change]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo.url} alt="Riad Sohayna" className="h-10 w-auto" />
            <span className="font-display text-xl tracking-wide hidden sm:inline">Riad <span className="italic text-accent">Sohayna</span></span>
          </Link>
          <Link
            to="/"
            className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground transition hover:text-foreground"
          >
            ← Retour
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8 md:pt-24">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">Galerie complète</p>
        <h1 className="font-display text-5xl leading-[1.02] md:text-7xl">
          Toutes les photos <span className="italic">du riad.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
          {gallery.length} photographies — cliquez sur une image pour l'agrandir, puis faites défiler.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-3 pb-28 md:px-6">
        <div className="columns-1 gap-3 sm:columns-2 md:columns-3 [&>*]:mb-3">
          {gallery.map((g, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden break-inside-avoid"
              aria-label={`Agrandir : ${g.alt}`}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <span className="pointer-events-none absolute bottom-4 left-4 right-4 text-left text-[11px] uppercase tracking-[0.22em] text-background opacity-0 transition group-hover:opacity-100">
                {g.alt}
              </span>
            </button>
          ))}
        </div>
      </section>

      {index !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/95 backdrop-blur-sm">
          <button
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-background/20 bg-background/10 text-background transition hover:bg-background/20"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={() => change(-1)}
            aria-label="Photo précédente"
            className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-background/20 bg-background/10 text-background transition hover:bg-background/20 md:left-8 md:h-14 md:w-14"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            onClick={() => change(1)}
            aria-label="Photo suivante"
            className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-background/20 bg-background/10 text-background transition hover:bg-background/20 md:right-8 md:h-14 md:w-14"
          >
            <ChevronRight size={24} />
          </button>

          <figure className="flex h-full w-full flex-col items-center justify-center px-4 py-16 md:px-20">
            <img
              src={gallery[index].src}
              alt={gallery[index].alt}
              className="max-h-[82vh] w-auto max-w-full object-contain shadow-2xl"
            />
            <figcaption className="mt-5 flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-background/70">
              <span>{String(index + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</span>
              <span className="hidden h-px w-8 bg-background/30 md:block" />
              <span className="hidden md:inline">{gallery[index].alt}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
