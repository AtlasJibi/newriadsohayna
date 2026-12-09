import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, Check, ChevronLeft, ChevronRight, Loader2, Mail, Menu, Phone, Star, User, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useServerFn } from "@tanstack/react-start";
import { gallery } from "@/lib/gallery";
import { submitReservation } from "@/lib/reservations.functions";

import img1 from "@/assets/riad/DSCF2840-HDR-2.jpg.asset.json";
import img2 from "@/assets/riad/DSCF2843-HDR.jpg.asset.json";
import img3 from "@/assets/riad/DSCF2852-HDR.jpg.asset.json";
import img4 from "@/assets/riad/DSCF2855-HDR.jpg.asset.json";
import img6 from "@/assets/riad/DSCF2861-HDR.jpg.asset.json";
import img8 from "@/assets/riad/DSCF2867-HDR.jpg.asset.json";
import room1 from "@/assets/riad/DSCF2876-HDR.jpg.asset.json";
import dressing from "@/assets/riad/DSCF2879-HDR.jpg.asset.json";
import bath1 from "@/assets/riad/DSCF2882-HDR.jpg.asset.json";
import shower from "@/assets/riad/DSCF2885-HDR.jpg.asset.json";
import bath2 from "@/assets/riad/DSCF2888-HDR.jpg.asset.json";
import room2 from "@/assets/riad/DSCF2894-HDR.jpg.asset.json";
import room3 from "@/assets/riad/DSCF2897-HDR.jpg.asset.json";
import room4 from "@/assets/riad/DSCF2900-HDR.jpg.asset.json";
import room5 from "@/assets/riad/DSCF2903-HDR.jpg.asset.json";
import room6 from "@/assets/riad/DSCF2906-HDR.jpg.asset.json";
import bath3 from "@/assets/riad/DSCF2909-HDR.jpg.asset.json";
import bath4 from "@/assets/riad/DSCF2912-HDR.jpg.asset.json";
import dining1 from "@/assets/riad/DSCF2915-HDR.jpg.asset.json";
import dining2 from "@/assets/riad/DSCF2918-HDR.jpg.asset.json";
import dining3 from "@/assets/riad/DSCF2921-HDR.jpg.asset.json";
import dining4 from "@/assets/riad/DSCF2924-HDR.jpg.asset.json";
import kitchen from "@/assets/riad/DSCF2927-HDR.jpg.asset.json";
import dining5 from "@/assets/riad/DSCF2930-HDR.jpg.asset.json";
import dining6 from "@/assets/riad/DSCF2933-HDR.jpg.asset.json";
import salon from "@/assets/riad/DSCF2936-HDR.jpg.asset.json";
import { Button } from "@/components/ui/button";

import logoDark from "@/assets/logo-riad-clean.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Riad Sohayna — Séjour dans la médina de Marrakech" },
      {
        name: "description",
        content:
          "Réservez Riad Sohayna au cœur de la médina de Marrakech : piscine privée, terrasse, petit-déjeuner et hospitalité marocaine.",
      },
      { property: "og:title", content: "Riad Sohayna — Marrakech" },
      {
        property: "og:description",
        content: "Une maison marocaine confidentielle avec piscine et terrasse au cœur de la médina.",
      },
      { property: "og:image", content: img3.url },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Outfit:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});


const NIGHTLY_RATE = 250;

const formatDate = (iso: string) => {
  try {
    return new Date(iso).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
  } catch {
    return iso;
  }
};

function Index() {
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState(2);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    arrival: string;
    departure: string;
    guests: number;
    nights: number;
    total: number;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const submit = useServerFn(submitReservation);

  const nights = useMemo(() => {
    if (!arrival || !departure) return 0;
    const duration = new Date(departure).getTime() - new Date(arrival).getTime();
    return Math.max(0, Math.ceil(duration / 86_400_000));
  }, [arrival, departure]);

  const activeIndex = active ? gallery.findIndex((photo) => photo.src === active) : -1;
  const changePhoto = (direction: number) => {
    if (activeIndex < 0) return;
    const next = (activeIndex + direction + gallery.length) % gallery.length;
    setActive(gallery[next]?.src ?? null);
  };

  // Gallery carousel (Embla + autoplay)
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", containScroll: false },
    [Autoplay({ delay: 4200, stopOnInteraction: false, stopOnMouseEnter: true })],
  );
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    setSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed top-0 z-50 w-full border-b border-background/20 bg-foreground/65 text-background backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="font-display text-xl tracking-wide">Riad <span className="italic text-accent">Sohayna</span></span>
          </a>
          <ul className="hidden items-center gap-9 text-[11px] uppercase tracking-[0.22em] md:flex">
            <li><a href="#histoire" className="transition hover:text-accent">Le riad</a></li>
            <li><a href="#galerie" className="transition hover:text-accent">Galerie</a></li>
            <li><a href="#chambre" className="transition hover:text-accent">La suite</a></li>
            <li><a href="#avis" className="transition hover:text-accent">Avis</a></li>
            <li><a href="#contact" className="transition hover:text-accent">Contact</a></li>
          </ul>
          <Button asChild className="hidden rounded-none bg-accent px-6 text-[11px] uppercase tracking-[0.22em] shadow-none hover:bg-background hover:text-foreground md:inline-flex"><a href="#reservation">Réserver</a></Button>
          <Button variant="ghost" size="icon" aria-label="Ouvrir le menu" className="text-background hover:bg-background/10 hover:text-background md:hidden" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
        </nav>
        {menuOpen && <div className="border-t border-background/20 bg-foreground px-6 py-6 md:hidden"><div className="flex flex-col gap-5 text-sm uppercase tracking-[0.2em]">{[["Le riad", "#histoire"], ["Galerie", "#galerie"], ["La suite", "#chambre"], ["Avis", "#avis"], ["Réserver", "#reservation"]].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</div></div>}
      </header>

      <section className="relative h-screen min-h-[680px] w-full overflow-hidden">
        <img
          src={img6.url}
          alt="Le bassin du Riad Sohayna à Marrakech"
          className="animate-hero absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/10 to-foreground/80" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 text-background md:px-8 md:pb-24">
          <p className="animate-rise mb-6 text-xs uppercase tracking-[0.4em] text-background/80">
            Marrakech · Médina · Maison d’exception
          </p>
          <h1 className="animate-rise-delay max-w-5xl font-display text-6xl leading-[0.9] md:text-8xl lg:text-9xl">
            Le secret le mieux <br className="hidden md:block" />
            <span className="italic text-accent">gardé</span> de la médina.
          </h1>
          <div className="animate-rise-delay mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-auto rounded-none bg-accent px-8 py-4 text-xs uppercase tracking-[0.25em] shadow-none hover:bg-background hover:text-foreground"><a href="#reservation">Réserver votre séjour</a></Button>
            <Button asChild variant="outline" size="lg" className="h-auto rounded-none border-background/50 bg-transparent px-8 py-4 text-xs uppercase tracking-[0.25em] text-background shadow-none hover:bg-background/10 hover:text-background"><a href="#galerie">Découvrir le riad</a></Button>
          </div>
          <p className="absolute bottom-8 right-8 hidden text-xs uppercase tracking-[0.3em] text-background/70 md:block">À partir de <strong className="font-normal text-background">250 $ / nuit</strong></p>
        </div>
      </section>

      <section id="histoire" className="mx-auto max-w-6xl px-6 py-28 md:py-36">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">L’esprit Sohayna</p>
            <h2 className="font-display text-5xl md:text-6xl leading-tight">
              Le silence <span className="italic">précieux</span> de la médina.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              Au détour d’un derb paisible, Riad Sohayna dévoile une maison marocaine
              restaurée avec délicatesse. Tadelakt couleur sable, zellige émeraude,
              bois sculpté et lumière dorée composent un refuge profondément vivant.
            </p>
            <p>
              Ici, chaque détail invite à ralentir : un petit-déjeuner sur le patio,
              quelques heures au bord du bassin, puis le soleil couchant sur la terrasse.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="overflow-hidden"><img src={salon.url} alt="Salon du riad sous les lanternes" className="h-[520px] w-full object-cover transition-transform duration-1000 hover:scale-105 md:h-[640px]" /></div>
          <div className="flex flex-col justify-center py-10 md:pl-14">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">Le bassin</p>
            <h3 className="font-display text-4xl md:text-5xl mb-6 leading-tight">
              Une parenthèse <span className="italic">émeraude</span> sous les roseaux.
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Le zellige vert profond, la canopée tressée et les lanternes en raphia
              filtrent la lumière de Marrakech. Un lieu intime, réservé à nos hôtes,
              où le temps semble enfin suspendu.
            </p>
          </div>
        </div>
      </section>

      <section id="galerie" className="px-4 py-28 md:px-6 md:py-36">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">Galerie</p>
              <h2 className="font-display text-5xl md:text-6xl">
                Une maison <span className="italic">façonnée</span> par la lumière.
              </h2>
            </div>
          <Button
            asChild
            variant="outline"
            className="rounded-none border-foreground/30 bg-transparent text-xs uppercase tracking-[0.22em] shadow-none hover:bg-foreground hover:text-background"
          >
            <Link to="/galerie">Voir toutes les photos →</Link>
          </Button>
          </div>

          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex touch-pan-y">
                {gallery.map((g, i) => (
                  <div key={i} className="relative min-w-0 shrink-0 grow-0 basis-[88%] pl-3 md:basis-[58%] lg:basis-[46%]">
                    <button
                      type="button"
                      onClick={() => setActive(g.src)}
                      aria-label={`Agrandir : ${g.alt}`}
                      className={`group relative block h-[58vh] w-full overflow-hidden md:h-[70vh] transition-all duration-700 ${i === selected ? "opacity-100 scale-100" : "opacity-55 scale-[0.96]"}`}
                    >
                      <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/55 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                      <span className="pointer-events-none absolute bottom-5 left-5 right-5 text-left text-xs uppercase tracking-[0.25em] text-background opacity-0 transition group-hover:opacity-100">{g.alt}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Photo précédente"
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-background/20 bg-foreground/30 text-background backdrop-blur-md transition hover:bg-foreground/50 hover:scale-105 md:left-5"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Photo suivante"
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-background/20 bg-foreground/30 text-background backdrop-blur-md transition hover:bg-foreground/50 hover:scale-105 md:right-5"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {snaps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  aria-label={`Aller à la photo ${i + 1}`}
                  className={`h-[2px] transition-all ${i === selected ? "w-8 bg-accent" : "w-4 bg-foreground/20 hover:bg-foreground/40"}`}
                />
              ))}
            </div>
            <span className="font-display text-sm tracking-[0.3em] text-muted-foreground">
              {String(selected + 1).padStart(2, "0")} <span className="text-foreground/30">/</span> {String(gallery.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </section>

      <section id="chambre" className="bg-secondary py-28 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">La suite Sohayna</p>
            <h2 className="font-display text-5xl leading-[1.02] md:text-6xl">Des nuits douces, <span className="italic">loin du monde.</span></h2>
            <p className="mt-7 text-lg leading-relaxed text-muted-foreground">Literie généreuse, linge naturel, tadelakt, luminaires ciselés et salle de bain privée : la suite marie le confort contemporain à l’âme artisanale de Marrakech.</p>
            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-y border-border py-6 text-xs uppercase tracking-[0.18em] text-muted-foreground"><span>2 voyageurs</span><span>Lit double</span><span>Salle de bain privée</span></div>
            <div className="mt-8 flex items-end justify-between"><div><p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Tarif unique</p><p className="font-display text-4xl">250 $ <span className="text-base text-muted-foreground">/ nuit</span></p></div><a href="#reservation" className="text-xs uppercase tracking-[0.25em] text-accent transition hover:text-foreground">Réserver →</a></div>
          </div>
          <div className="relative md:col-span-7 md:pl-8"><img src={room5.url} alt="Suite du Riad Sohayna" className="h-[520px] w-full object-cover md:h-[680px]" /><div className="absolute -bottom-6 -left-2 hidden w-44 border-8 border-secondary md:block"><img src={bath2.url} alt="Salle de bain attenante" className="aspect-[4/5] w-full object-cover" /></div></div>
        </div>
      </section>

      <section className="px-6 py-32 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12">
          {[
            ["Bassin privé", "Un bassin en zellige, ombragé par une canopée de roseaux."],
            ["Terrasse", "Un salon au soleil couchant, au-dessus des toits de la médina."],
            ["Petit-déjeuner", "Crêpes marocaines, fruits frais et thé à la menthe sur le patio."],
            ["Conciergerie", "Hammam, guide privé et transfert aéroport sur demande."],
          ].map(([t, d]) => (
            <div key={t}>
              <div className="h-px w-10 bg-accent mb-6" />
              <h4 className="font-display text-2xl mb-3">{t}</h4>
              <p className="text-muted-foreground leading-relaxed text-sm">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="avis" className="bg-secondary/60 px-6 py-28 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">Ils ont séjourné chez nous</p>
              <h2 className="font-display text-5xl md:text-6xl leading-tight">
                Des souvenirs <span className="italic">inoubliables.</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1 text-accent" aria-label="5 étoiles sur 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <span className="uppercase tracking-[0.2em] text-xs">Note moyenne 5/5</span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Claire & Julien",
                origin: "Paris, France",
                stay: "5 nuits · Printemps",
                text: "Un petit paradis caché dans la médina. Le bassin en zellige est encore plus beau qu'en photo, et le petit-déjeuner sur le patio était un vrai moment de bonheur chaque matin.",
              },
              {
                name: "Sofia M.",
                origin: "Milan, Italie",
                stay: "3 nuits · Été",
                text: "L'accueil est exceptionnel : on se sent attendu dès l'arrivée. Le riad est d'un calme absolu alors que la médina vibre à quelques pas. La terrasse au coucher du soleil, un souvenir gravé.",
              },
              {
                name: "Karim & Lina",
                origin: "Casablanca, Maroc",
                stay: "2 nuits · Week-end",
                text: "Nous connaissions bien Marrakech, mais pas ce côté-là : une maison restaurée avec un goût rare, un service discret et attentionné. Nous reviendrons, c'est certain.",
              },
            ].map((review) => (
              <figure key={review.name} className="flex flex-col justify-between border border-border bg-background p-8 transition-shadow duration-500 hover:shadow-[var(--shadow-deep)] md:p-10">
                <div>
                  <div className="mb-6 flex items-center gap-1 text-accent" aria-label="5 étoiles sur 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="font-display text-xl italic leading-relaxed text-foreground/90">
                    « {review.text} »
                  </blockquote>
                </div>
                <figcaption className="mt-8 border-t border-border pt-5">
                  <p className="text-sm font-medium uppercase tracking-[0.18em]">{review.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{review.origin} · {review.stay}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="reservation" className="relative overflow-hidden bg-foreground px-6 py-28 text-background md:py-36">
        <img
          src={img4.url}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">Réservation</p>
          <h2 className="font-display text-5xl md:text-6xl mb-10">
            Préparez votre séjour
          </h2>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (submitting) return;
              setErrorMsg(null);
              if (nights <= 0) {
                setErrorMsg("Veuillez choisir des dates valides.");
                return;
              }
              setSubmitting(true);
              try {
                await submit({
                  data: {
                    full_name: fullName.trim(),
                    email: email.trim(),
                    phone: phone.trim(),
                    arrival,
                    departure,
                    guests,
                    nights,
                    nightly_rate: NIGHTLY_RATE,
                    total_price: nights * NIGHTLY_RATE,
                    message: message.trim() || null,
                  },
                });
                setSubmittedInfo({
                  name: fullName.trim(),
                  arrival,
                  departure,
                  guests,
                  nights,
                  total: nights * NIGHTLY_RATE,
                });
                setConfirmOpen(true);
                setFullName("");
                setEmail("");
                setPhone("");
                setMessage("");
                setArrival("");
                setDeparture("");
                setGuests(2);
              } catch (err) {
                console.error(err);
                setErrorMsg("Une erreur est survenue. Veuillez réessayer.");
              } finally {
                setSubmitting(false);
              }
            }}
            className="grid gap-5 bg-background p-6 text-left text-foreground md:grid-cols-4 md:p-8"
          >
            <label className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Arrivée</span>
              <input type="date" required value={arrival} onChange={(event) => setArrival(event.target.value)} className="border-b border-border bg-transparent py-2 outline-none focus:border-accent" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Départ</span>
              <input type="date" required min={arrival} value={departure} onChange={(event) => setDeparture(event.target.value)} className="border-b border-border bg-transparent py-2 outline-none focus:border-accent" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Voyageurs</span>
              <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="bg-transparent border-b border-border py-2 outline-none focus:border-accent">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} voyageur{n > 1 ? "s" : ""}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Tarif</span>
              <p className="border-b border-border py-2">250 $ / nuit</p>
            </label>
            <label className="md:col-span-2 flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Nom complet</span>
              <input type="text" required maxLength={120} value={fullName} onChange={(e) => setFullName(e.target.value)} className="bg-transparent border-b border-border py-2 outline-none focus:border-accent" />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">E-mail</span>
              <input type="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} className="bg-transparent border-b border-border py-2 outline-none focus:border-accent" />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Téléphone</span>
              <input type="tel" required maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} className="bg-transparent border-b border-border py-2 outline-none focus:border-accent" />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Message (optionnel)</span>
              <input type="text" maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Une demande particulière ?" className="bg-transparent border-b border-border py-2 outline-none focus:border-accent placeholder:text-muted-foreground/60" />
            </label>
            {nights > 0 && <div className="md:col-span-4 flex items-center justify-between border-t border-border pt-5"><span className="text-sm text-muted-foreground">{nights} nuit{nights > 1 ? "s" : ""} × {NIGHTLY_RATE} $</span><strong className="font-display text-3xl font-normal">{nights * NIGHTLY_RATE} $</strong></div>}
            {errorMsg && <p className="md:col-span-4 text-sm text-destructive">{errorMsg}</p>}
            <Button type="submit" disabled={submitting} className="mt-2 h-auto rounded-none bg-accent py-4 text-xs uppercase tracking-[0.3em] shadow-none hover:bg-foreground hover:text-background md:col-span-4 disabled:opacity-70">
              {submitting ? (<span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Envoi…</span>) : "Demander une réservation"}
            </Button>
          </form>

        </div>
      </section>

      <footer id="contact" className="bg-background px-6 py-20 border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <img src={logoDark.url} alt="Riad Sohayna" className="h-24 w-auto mb-4" />
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              Une maison marocaine confidentielle au cœur de la médina de Marrakech.
            </p>
          </div>
          <div className="text-sm space-y-2 text-muted-foreground">
            <p className="text-xs uppercase tracking-[0.25em] text-foreground mb-3">Adresse</p>
            <p>Médina de Marrakech</p>
            <p>40000 Marrakech, Maroc</p>
          </div>
          <div className="text-sm space-y-2 text-muted-foreground">
            <p className="text-xs uppercase tracking-[0.25em] text-foreground mb-3">Contact</p>
            <a href="mailto:contact@riadshoayna.ma" className="transition hover:text-foreground">contact@riadshoayna.ma</a>
            <p>Réponse sous quelques heures</p>
          </div>
        </div>
        <p className="max-w-7xl mx-auto mt-16 text-xs text-muted-foreground/70 uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Riad Sohayna · Marrakech
        </p>
      </footer>

      {active && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-foreground/95 p-4 animate-in fade-in md:p-10"
        >
          <img src={active} alt="Vue agrandie du Riad Sohayna" className="max-h-full max-w-full object-contain" />
          <Button variant="ghost" size="icon" aria-label="Photo précédente" onClick={(event) => { event.stopPropagation(); changePhoto(-1); }} className="absolute left-3 text-background hover:bg-background/10 hover:text-background md:left-8"><ChevronLeft /></Button>
          <Button variant="ghost" size="icon" aria-label="Photo suivante" onClick={(event) => { event.stopPropagation(); changePhoto(1); }} className="absolute right-3 text-background hover:bg-background/10 hover:text-background md:right-8"><ChevronRight /></Button>
          <Button variant="ghost" size="icon" aria-label="Fermer" onClick={() => setActive(null)} className="absolute right-4 top-4 text-background hover:bg-background/10 hover:text-background"><X /></Button>
          <span className="absolute bottom-5 text-xs tracking-[0.2em] text-background/70">{activeIndex + 1} / {gallery.length}</span>
        </div>
      )}

      {confirmOpen && submittedInfo && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-md animate-in fade-in duration-300"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-rise relative w-full max-w-xl overflow-hidden bg-background text-foreground shadow-[var(--shadow-deep)]"
          >
            {/* Decorative header band */}
            <div className="relative overflow-hidden bg-foreground px-8 py-10 text-background md:px-12">
              <img
                src={img6.url}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/90" />
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-brass to-primary" />
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                aria-label="Fermer"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center text-background/80 transition hover:text-background"
              >
                <X size={18} />
              </button>
              <div className="relative flex flex-col items-center text-center">
                <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-accent/60 bg-background/10 backdrop-blur">
                  <span className="absolute inset-0 animate-ping rounded-full border border-accent/40" />
                  <Check className="h-7 w-7 text-accent" strokeWidth={2.5} />
                </div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-accent">Demande reçue</p>
                <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                  Choukran, <span className="italic">{submittedInfo.name.split(" ")[0] || "cher voyageur"}.</span>
                </h3>
                <p className="mt-2 text-sm text-background/75">
                  Nous vous recontacterons très prochainement pour confirmer votre séjour.
                </p>
              </div>
            </div>

            {/* Reservation summary */}
            <div className="px-8 py-8 md:px-12">
              <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Récapitulatif de votre demande</p>
              <div className="grid gap-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-border pb-3">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <CalendarCheck className="h-4 w-4 text-accent" /> Séjour
                  </span>
                  <span className="text-right font-medium">
                    {formatDate(submittedInfo.arrival)} → {formatDate(submittedInfo.departure)}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-border pb-3">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <User className="h-4 w-4 text-accent" /> Voyageurs
                  </span>
                  <span className="font-medium">{submittedInfo.guests} · {submittedInfo.nights} nuit{submittedInfo.nights > 1 ? "s" : ""}</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-muted-foreground">Total estimé</span>
                  <span className="font-display text-2xl">{submittedInfo.total} $</span>
                </div>
              </div>

              <div className="mt-7 flex items-center gap-3 bg-secondary px-4 py-3 text-xs text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                Un membre de notre équipe vous contactera dans les prochaines heures.
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:+212000000000"
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-foreground/20 px-5 py-3 text-[11px] uppercase tracking-[0.28em] transition hover:bg-foreground hover:text-background"
                >
                  <Phone className="h-3.5 w-3.5" /> Nous appeler
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  className="inline-flex flex-1 items-center justify-center bg-accent px-5 py-3 text-[11px] uppercase tracking-[0.28em] text-background transition hover:bg-foreground"
                >
                  Fermer
                </button>
              </div>

              <p className="mt-6 text-center font-display text-xs italic tracking-widest text-muted-foreground/70">
                Riad Sohayna · Marrakech · Médina
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
