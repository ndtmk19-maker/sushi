import * as React from "react";
import { ArrowDown, ArrowUpRight, Clock, MapPin, Menu as MenuIcon, Phone, ShoppingBag, X } from "lucide-react";
import SushiConveyorMenu, { type ConveyorDish } from "@/components/ui/sushi-conveyor-menu";
import OceanBackdrop from "@/components/sushiball/OceanBackdrop";
import MenuSection from "@/components/sushiball/MenuSection";
import CartDrawer, { type CartLine } from "@/components/sushiball/CartDrawer";
import PrintMenu from "@/components/sushiball/PrintMenu";
import Reveal from "@/components/sushiball/Reveal";
import BuffetReservation from "@/components/sushiball/BuffetReservation";
import { LOCATIONS, RESTAURANT, formatDA } from "@/data/menu";
import rollsPhoto from "@/assets/sushiball/rolls-or.jpeg";
import chefPhoto from "@/assets/sushiball/chef.jpeg";
import buffetPhoto from "@/assets/sushiball/buffet.jpeg";
import bowlsPhoto from "@/assets/sushiball/bowls.jpeg";
import mochiPhoto from "@/assets/sushiball/mochi.jpeg";
import dynamitePlate from "@/assets/sushiball/plate-dynamite-shrimp.png";

const CDN = "https://cdn.21st.dev/assets/mirror";
const CART_KEY = "sushiball-cart";

function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </svg>
  );
}

/** Plates on the belt: menu items and prices from the SushiBall card. */
const BELT: (ConveyorDish & { value: number; variant?: string })[] = [
  { id: "nigiri-saumon", name: "Nigiri saumon", price: formatDA(600), value: 600, tier: 1, description: "Saumon frais sur riz vinaigré.", details: ["Nigiri", "Poisson cru"], image: `${CDN}/e2/e2e31360457e8c31fe830c89bb3e618ef982a6a04ba3f988b074abefad47ab4d.webp` },
  { id: "fresh-salmon", name: "Fresh salmon", price: formatDA(1100), value: 1100, variant: "4 pcs", tier: 2, description: "California saumon, avocat, fromage.", details: ["4 pcs", "California"], image: `${CDN}/7a/7a57f85603a9a61497066e45bf6fbfb10dbf7b9369f83469221eb0e9ee9fd899.webp` },
  { id: "dynamite-shrimp", name: "Dynamite shrimp", price: formatDA(1900), value: 1900, tier: 3, description: "Crevettes crunchy épicées, sauce dynamite.", details: ["Grab & Go", "Crevette"], image: dynamitePlate },
  { id: "nigiri-thon", name: "Nigiri thon", price: formatDA(500), value: 500, tier: 1, description: "Thon rouge sur riz tiède.", details: ["Nigiri", "Poisson cru"], image: `${CDN}/dc/dc231956590214c669df43d2a95134c610bc01c4c8d5d245393fd48febc7b85d.webp` },
  { id: "dragon-roll", name: "Dragon roll (cuit)", price: formatDA(1150), value: 1150, variant: "4 pcs", tier: 2, description: "Crevette tempura, concombre, cheese, couvert d'avocat.", details: ["4 pcs", "Rouleau du chef", "Cuit"], image: `${CDN}/81/816eddcbedeb62d59f7102783e13afd81ce1207e8180a9a83cde396a2d95f5f7.webp` },
  { id: "fresh-ebi", name: "Fresh Ebi", price: formatDA(2450), value: 2450, variant: "8 pcs", tier: 4, description: "Crevette marinée et avocat, topping avocat.", details: ["8 pcs", "Signature"], image: `${CDN}/ed/ed19038aa3d0ffb2b16e8daa4b21968e16038e1638446a55c90551e1e16b6b9f.webp` },
];
const BELT_LEGEND = { 1: "500 – 600 DA", 2: "1 100 – 1 150 DA", 3: "1 900 DA", 4: "2 450 DA" };

const NAV = [
  { href: "#menu", label: "Menu" },
  { href: "#histoire", label: "Notre histoire" },
  { href: "#restaurants", label: "Restaurants" },
  { href: "#contact", label: "Contact" },
];

const DAY = [
  { time: "10:00", minutes: 600, title: "Ouverture", text: "Rolls, bowls et plats chauds à la carte, tous les jours.", saturday: false },
  { time: "12:30", minutes: 750, title: "Le buffet du samedi", text: "Le comptoir se remplit : sashimis, rolls, salades et verrines. Sur réservation.", saturday: true },
  { time: "23:30", minutes: 1410, title: "Fin du buffet", text: "La carte prend le relais jusqu'à la fermeture.", saturday: true },
  { time: "01:00", minutes: 1500, title: "Fermeture", text: "Dernière box de la nuit. On se retrouve à 10 h.", saturday: false },
];

function useAlgiersClock() {
  const read = React.useCallback(() => {
    const parts = new Intl.DateTimeFormat("fr-FR", { timeZone: "Africa/Algiers", weekday: "long", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
    const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
    return { weekday: get("weekday"), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
  }, []);
  const [now, setNow] = React.useState(read);
  React.useEffect(() => {
    const timer = window.setInterval(() => setNow(read()), 60_000);
    return () => window.clearInterval(timer);
  }, [read]);
  const open = now.minutes >= 600 || now.minutes < 60;
  const buffet = now.weekday === "samedi" && now.minutes >= 750 && now.minutes < 1410;
  // Minutes after midnight belong to the previous service day.
  const service = now.minutes < 600 ? now.minutes + 1440 : now.minutes;
  return { ...now, open, buffet, service };
}

export default function App() {
  const [cart, setCart] = React.useState<CartLine[]>(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(CART_KEY) ?? "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = React.useState(false);
  const [navOpen, setNavOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);
  const [step, setStep] = React.useState<number | null>(null);
  const [locationId, setLocationId] = React.useState(LOCATIONS[0].id);
  const location = LOCATIONS.find((place) => place.id === locationId) ?? LOCATIONS[0];
  const clock = useAlgiersClock();
  const count = cart.reduce((sum, line) => sum + line.qty, 0);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addToCart = React.useCallback((entry: { name: string; variant?: string; price: number }) => {
    const key = `${entry.name}|${entry.variant ?? ""}|${entry.price}`;
    setCart((lines) => {
      const found = lines.find((line) => line.key === key);
      if (found) return lines.map((line) => (line.key === key ? { ...line, qty: line.qty + 1 } : line));
      return [...lines, { key, ...entry, qty: 1 }];
    });
    setToast(`${entry.name}${entry.variant ? ` · ${entry.variant}` : ""} ajouté`);
  }, []);

  const changeQty = React.useCallback((key: string, delta: number) => {
    setCart((lines) => lines.flatMap((line) => (line.key !== key ? [line] : line.qty + delta <= 0 ? [] : [{ ...line, qty: line.qty + delta }])));
  }, []);

  const closeCart = React.useCallback(() => setCartOpen(false), []);

  // Keep the box between visits.
  React.useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Storage unavailable (private mode): the cart simply isn't kept.
    }
  }, [cart]);

  // Page metadata.
  React.useEffect(() => {
    document.documentElement.lang = "fr";
    document.title = "SushiBall Alger · Le goût du Japon à Alger";
    const meta = (name: string, content: string) => {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = name;
        document.head.appendChild(tag);
      }
      tag.content = content;
    };
    meta("description", "SushiBall, restaurant japonais à Alger : Dely Ibrahim et Sidi Yahia (Hydra). Sushis, rolls, poké, ramens et buffet chaque samedi. Ouvert tous les jours de 10 h à 1 h.");
    meta("theme-color", "#f2917f");
    let icon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.type = "image/svg+xml";
    icon.href = "/sushiball-icon.svg";
  }, []);

  React.useEffect(() => {
    if (!navOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setNavOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [navOpen]);

  const liveStep = clock.open ? DAY.reduce((found, entry, index) => (clock.service >= entry.minutes && (!entry.saturday || clock.weekday === "samedi") ? index : found), -1) : -1;
  const shownStep = step ?? (liveStep >= 0 ? liveStep : 0);

  return (
    <>
      <div className="screen-only">
        <a href="#main" className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition focus:translate-y-0">
          Aller au contenu
        </a>
        {/* NAVBAR */}
        <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? "bg-white/85 shadow-[0_10px_30px_-20px_rgba(29,22,21,0.4)] backdrop-blur-xl" : "bg-transparent"}`}>
          <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Navigation principale">
            <a href="#top" className="font-display text-2xl uppercase tracking-tight text-ink">
              Sushi<span className="text-tomato">Ball</span>
            </a>
            <ul className="hidden items-center gap-9 md:flex">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="group relative text-sm font-semibold text-ink/80 transition hover:text-ink">
                    {item.label}
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-tomato transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-tomato px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-tomato/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-tomato/30"
              >
                <span className="absolute inset-0 -translate-x-full bg-tomato-dark transition-transform duration-500 group-hover:translate-x-0" />
                <ShoppingBag className="relative size-4" aria-hidden="true" />
                <span className="relative">{count > 0 ? "Voir le panier" : "Commander"}</span>
                {count > 0 && <span className="relative grid min-w-5 place-items-center rounded-full bg-white px-1.5 text-xs font-bold tabular-nums text-tomato">{count}</span>}
              </button>
              <button type="button" onClick={() => setNavOpen((value) => !value)} aria-expanded={navOpen} aria-label="Ouvrir le menu de navigation" className="grid size-10 place-items-center rounded-full bg-white/70 text-ink md:hidden">
                {navOpen ? <X className="size-5" aria-hidden="true" /> : <MenuIcon className="size-5" aria-hidden="true" />}
              </button>
            </div>
          </nav>
          {navOpen && (
            <ul className="mx-5 mb-4 flex flex-col rounded-3xl bg-white p-3 shadow-xl md:hidden">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setNavOpen(false)} className="block rounded-2xl px-4 py-3 font-semibold text-ink hover:bg-salmon-soft">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </header>

        <main id="main">
          {/* HERO */}
          <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-40 pt-28">
            <OceanBackdrop />
            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Reveal>
                  <p className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-ink/80 backdrop-blur">
                    <span className={`size-2 rounded-full ${clock.open ? "bg-emerald-500" : "bg-ink/30"}`} />
                    {clock.buffet ? "Buffet en cours" : clock.open ? "Ouvert · jusqu'à 1 h" : "Fermé · ouvre à 10 h"}
                  </p>
                </Reveal>
                <Reveal delay={120}>
                  <h1 className="mt-6 font-display text-[clamp(4.5rem,15vw,12rem)] uppercase leading-[0.85] tracking-tight text-ink">
                    Sushi<span className="text-tomato">ball</span>
                  </h1>
                </Reveal>
                <Reveal delay={240}>
                  <p className="mt-4 font-serif text-4xl italic leading-tight text-ink sm:text-5xl">Le goût du Japon à Alger</p>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.35em] text-ink/60">Japanese food. Algerian vibes.</p>
                </Reveal>
                <Reveal delay={360} className="mt-10 flex flex-wrap gap-3">
                  <a href="#menu" className="group inline-flex items-center gap-3 rounded-full bg-tomato px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-xl shadow-tomato/30 transition hover:-translate-y-1 hover:bg-tomato-dark">
                    Découvrir le menu
                    <ArrowDown className="size-4 transition group-hover:translate-y-0.5" aria-hidden="true" />
                  </a>
                  <a href="#incontournables" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/50 px-7 py-4 text-sm font-semibold uppercase tracking-wider text-ink backdrop-blur transition hover:-translate-y-1 hover:bg-white">
                    Le tapis à sushis
                  </a>
                </Reveal>
              </div>
              <Reveal delay={300} className="relative mx-auto w-full max-w-sm lg:max-w-none">
                <div className="animate-float">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border-[10px] border-white/70 shadow-[0_40px_80px_-30px_rgba(125,20,36,0.55)]">
                    <img src={rollsPhoto} alt="Rolls au saumon garnis de mayonnaise, d'œufs de poisson noirs et de feuille d'or" className="size-full object-cover" />
                  </div>
                  <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-left-10">
                    <p className="font-serif text-lg italic text-salmon-deep">Rouleaux du chef</p>
                    <p className="text-sm font-semibold text-ink">à partir de {formatDA(1050)}</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* NOS INCONTOURNABLES — sushi conveyor belt */}
          <section id="incontournables" className="relative bg-background">
            <SushiConveyorMenu
              items={BELT}
              legend={BELT_LEGEND}
              eyebrow="Nos incontournables · Le tapis"
              heading="Le comptoir SushiBall tourne, juste ici."
              caption="Survolez pour arrêter le tapis, faites-le glisser, touchez une assiette pour l'ajouter à votre box."
              autoplay
              onAdd={(item) => {
                const dish = BELT.find((entry) => entry.id === item.id);
                addToCart({ name: item.name, variant: dish?.variant, price: dish?.value ?? 0 });
              }}
              labels={{ add: "Ajouter à ma box", close: "Fermer", previous: "Assiette précédente", next: "Assiette suivante", pause: "Mettre le tapis en pause" }}
              action={
                <a href="#menu" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-tomato">
                  Voir toute la carte
                  <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
                </a>
              }
              className="py-10 [&_h2]:font-display [&_h2]:uppercase [&_h2]:tracking-tight"
            />
          </section>

          {/* L'UNIVERS SUSHIBALL */}
          <section id="histoire" className="relative overflow-hidden bg-background py-24 sm:py-32">
            <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
              <Reveal className="relative">
                <div className="overflow-hidden rounded-[2.5rem]">
                  <img src={chefPhoto} alt="Un sushiman dresse des plateaux de rolls derrière le comptoir en bois" className="aspect-[4/5] w-full object-cover transition duration-[1.5s] hover:scale-105" />
                </div>
                <div className="absolute -right-3 bottom-10 hidden rounded-full bg-sea px-6 py-3 font-serif text-xl italic text-ink shadow-lg sm:block">fait minute, au comptoir</div>
              </Reveal>
              <div>
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-tomato">L’univers SushiBall</p>
                  <h2 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
                    Le Japon, <br />
                    <span className="text-salmon-deep">avec l’accent d’Alger</span>
                  </h2>
                </Reveal>
                <Reveal delay={150}>
                  <p className="mt-8 text-lg leading-relaxed text-ink/75">
                    À Dely Ibrahim comme à Sidi Yahia, les rolls se préparent sous vos yeux, derrière un comptoir en bois et des carreaux roses. Saumon, thon, dorade, crevette : la carte va du nigiri tout simple aux rouleaux du chef, en passant par les poké bowls, les ramens et le wok.
                  </p>
                  <p className="mt-5 text-lg leading-relaxed text-ink/75">
                    Une cuisine japonaise généreuse, pensée pour se partager, de la box à emporter au grand buffet du samedi.
                  </p>
                </Reveal>
                <Reveal delay={300} className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8">
                  {[
                    ["100+", "plats à la carte"],
                    ["2", "adresses à Alger"],
                    ["Sam.", "buffet 12 h 30 – 23 h 30"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="font-display text-4xl text-tomato">{value}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </Reveal>
              </div>
            </div>
          </section>

          <MenuSection onAdd={addToCart} />

          {/* BUFFET + CHRONOLOGIE */}
          <section id="buffet" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
            <div aria-hidden="true" className="absolute inset-0 opacity-40 bg-[radial-gradient(50%_60%_at_85%_20%,#f2917f_0%,transparent_60%),radial-gradient(40%_50%_at_0%_100%,#9fd3e3_0%,transparent_60%)]" />
            <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-salmon">Chaque samedi</p>
                  <h2 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-7xl">Le buffet SushiBall</h2>
                  <p className="mt-6 max-w-md text-lg text-white/70">Dans nos deux restaurants, de 12 h 30 à 23 h 30, le comptoir se couvre de sashimis, de rolls, de salades et de verrines.</p>
                  <BuffetReservation />
                </Reveal>

                <Reveal delay={150} className="mt-12">
                  <p className="mb-6 flex items-center gap-2 text-sm font-semibold text-white/60">
                    <Clock className="size-4" aria-hidden="true" />
                    Une journée chez SushiBall
                  </p>
                  <ol className="relative border-l border-white/15 pl-8">
                    {DAY.map((entry, index) => {
                      const selected = shownStep === index;
                      const live = liveStep === index;
                      return (
                        <li key={entry.time} className="relative pb-6 last:pb-0">
                          <span className={`absolute -left-[39px] top-1.5 grid size-[15px] place-items-center rounded-full border-2 transition ${selected ? "border-salmon bg-salmon" : "border-white/30 bg-ink"}`}>
                            {live && <span className="absolute size-full animate-ping rounded-full bg-salmon/60" />}
                          </span>
                          <button
                            type="button"
                            onClick={() => setStep(index)}
                            onMouseEnter={() => setStep(index)}
                            aria-pressed={selected}
                            className="w-full text-left"
                          >
                            <span className="flex flex-wrap items-baseline gap-3">
                              <span className={`font-display text-3xl tabular-nums transition ${selected ? "text-salmon" : "text-white/40"}`}>{entry.time}</span>
                              <span className={`font-semibold transition ${selected ? "text-white" : "text-white/60"}`}>{entry.title}</span>
                              {entry.saturday && <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sea">Samedi</span>}
                              {live && <span className="rounded-full bg-salmon px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">Maintenant</span>}
                            </span>
                            <span className={`grid transition-all duration-500 ${selected ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                              <span className="overflow-hidden text-sm text-white/70">{entry.text}</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </Reveal>
              </div>
              <Reveal delay={200} className="relative">
                <div className="overflow-hidden rounded-[2.5rem]">
                  <img src={buffetPhoto} alt="Le buffet du samedi : plateau de sashimis de saumon et de thon, rolls et verrines sur le comptoir" className="aspect-square w-full object-cover" />
                </div>
                <a href={RESTAURANT.phoneHref} className="absolute -bottom-6 right-6 inline-flex items-center gap-2 rounded-full bg-tomato px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-xl transition hover:-translate-y-1 hover:bg-tomato-dark">
                  <Phone className="size-4" aria-hidden="true" />
                  Réserver le buffet
                </a>
              </Reveal>
            </div>
          </section>

          {/* SUSHIBALL EXPERIENCE — gallery */}
          <section className="bg-background py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-tomato">SushiBall experience</p>
                  <h2 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">Vu sur @sushiball.alger</h2>
                </div>
                <a href={RESTAURANT.instagram} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 self-start rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink transition hover:border-tomato hover:text-tomato">
                  <Instagram className="size-4" aria-hidden="true" />
                  Suivre sur Instagram
                  <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
                </a>
              </Reveal>
              <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:grid-cols-4">
                {[
                  { src: rollsPhoto, alt: "Rolls au saumon et feuille d'or", className: "row-span-2" },
                  { src: bowlsPhoto, alt: "Deux bols Grab & Go : poulet croustillant et crevettes sauce dynamite", className: "col-span-1 row-span-2 lg:col-span-2" },
                  { src: mochiPhoto, alt: "Mochis à la fraise et à l'avocat dans des coupelles en céramique", className: "row-span-1" },
                  { src: chefPhoto, alt: "Rolls dressés sur le comptoir", className: "row-span-1" },
                  { src: buffetPhoto, alt: "Plateau de sashimis du buffet", className: "col-span-2 row-span-1 lg:col-span-2" },
                ].map((photo, index) => (
                  <Reveal key={photo.alt} delay={index * 110} className={`group relative overflow-hidden rounded-[1.75rem] ${photo.className}`}>
                    <img src={photo.src} alt={photo.alt} className="size-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* NOS RESTAURANTS */}
          <section id="restaurants" className="bg-sea/50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-tomato">Nos restaurants</p>
                  <h2 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">Deux adresses à Alger</h2>
                </div>
                <p className="max-w-sm text-ink/70">Choisissez un restaurant pour afficher son plan et l’itinéraire.</p>
              </Reveal>
              <Reveal delay={150} className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col gap-4">
                  {LOCATIONS.map((place) => {
                    const selected = place.id === location.id;
                    return (
                      <article
                        key={place.id}
                        className={`relative rounded-[2rem] border-2 bg-white p-7 transition duration-300 sm:p-8 ${selected ? "border-tomato shadow-[0_30px_60px_-35px_rgba(215,38,56,0.55)]" : "border-transparent shadow-[0_20px_50px_-40px_rgba(29,22,21,0.45)] hover:-translate-y-0.5"}`}
                      >
                        <button
                          type="button"
                          onClick={() => setLocationId(place.id)}
                          aria-pressed={selected}
                          aria-label={`Afficher ${place.name} sur la carte`}
                          className="absolute inset-0 rounded-[2rem]"
                        />
                        <div className="pointer-events-none relative flex items-start justify-between gap-4">
                          <div>
                            <p className="inline-flex items-center gap-2 font-serif text-2xl italic text-salmon-deep">
                              <MapPin className="size-5" aria-hidden="true" />
                              {place.area}
                            </p>
                            <h3 className="mt-2 font-display text-3xl uppercase text-ink">{place.name}</h3>
                          </div>
                          <span className={`mt-2 grid size-6 shrink-0 place-items-center rounded-full border-2 transition ${selected ? "border-tomato" : "border-ink/20"}`}>
                            <span className={`size-2.5 rounded-full transition ${selected ? "bg-tomato" : "bg-transparent"}`} />
                          </span>
                        </div>
                        <dl className="pointer-events-none relative mt-5 space-y-3 text-sm text-ink/80">
                          <div>
                            <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Adresse</dt>
                            <dd className="mt-0.5">
                              {place.address}
                              {place.plusCode && <span className="ml-2 rounded-full bg-sea px-2 py-0.5 text-xs font-semibold tabular-nums text-ink">{place.plusCode}</span>}
                            </dd>
                          </div>
                          {place.hours && (
                            <div>
                              <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Horaires</dt>
                              <dd className="mt-0.5">{place.hours}</dd>
                              {place.buffet && <dd className="mt-0.5 font-semibold text-tomato">{place.buffet} · sur réservation</dd>}
                            </div>
                          )}
                          {place.phoneDisplay && (
                            <div>
                              <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Téléphone</dt>
                              <dd className="mt-0.5 font-semibold text-ink">{place.phoneDisplay}</dd>
                            </div>
                          )}
                        </dl>
                        <div className="relative mt-6 flex flex-wrap gap-3">
                          <a href={place.mapsHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-tomato">
                            Itinéraire
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </a>
                          {place.phoneHref && (
                            <a href={place.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-tomato hover:text-tomato">
                              <Phone className="size-4" aria-hidden="true" />
                              {place.buffet ? "Réserver le buffet" : "Appeler"}
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
                <div className="relative overflow-hidden rounded-[2.5rem] bg-white shadow-[0_40px_80px_-50px_rgba(29,22,21,0.45)]">
                  <iframe
                    key={location.id}
                    title={`Carte : ${location.name}`}
                    src={location.embed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-96 w-full border-0 grayscale-[40%] lg:h-full lg:min-h-[520px]"
                  />
                  <p className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-ink shadow-md backdrop-blur">{location.area}</p>
                </div>
              </Reveal>
            </div>
          </section>

          {/* CTA */}
          <section className="relative overflow-hidden bg-tomato py-24 text-white sm:py-32">
            <div aria-hidden="true" className="absolute inset-0 opacity-30 bg-[radial-gradient(40%_60%_at_10%_10%,#f2917f_0%,transparent_70%),radial-gradient(40%_60%_at_90%_90%,#7d1424_0%,transparent_70%)]" />
            <Reveal className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
              <p className="font-serif text-3xl italic text-salmon-soft">Une envie de sushi ?</p>
              <h2 className="mt-4 font-display text-6xl uppercase leading-[0.9] tracking-tight sm:text-8xl">Commandez votre box</h2>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => setCartOpen(true)} className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold uppercase tracking-wider text-tomato shadow-2xl transition hover:-translate-y-1 hover:bg-salmon-soft">
                  <ShoppingBag className="size-4" aria-hidden="true" />
                  Commander
                </button>
                <a href="#menu" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition hover:-translate-y-1 hover:bg-white/10">
                  Voir le menu
                </a>
              </div>
            </Reveal>
          </section>
        </main>

        {/* FOOTER */}
        <footer id="contact" className="bg-ink pb-10 pt-20 text-white/70">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-4">
            <div>
              <p className="font-display text-4xl uppercase text-white">
                Sushi<span className="text-salmon">Ball</span>
              </p>
              <p className="mt-2 font-serif text-lg italic">Japanese food. Algerian vibes.</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white">Adresses</p>
              {LOCATIONS.map((place) => (
                <p key={place.id} className="mt-3 text-sm">
                  <span className="font-semibold text-white/90">{place.area}</span>
                  <br />
                  {place.address}
                  {place.plusCode ? ` (${place.plusCode})` : ""}
                </p>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white">Horaires</p>
              <p className="mt-3 text-sm">{RESTAURANT.hours}</p>
              <p className="mt-1 text-sm">{RESTAURANT.buffet}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white">Contact</p>
              <a href={RESTAURANT.phoneHref} className="mt-3 block text-sm hover:text-salmon">{RESTAURANT.phoneDisplay}</a>
              <a href={RESTAURANT.instagram} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm hover:text-salmon">
                <Instagram className="size-4" aria-hidden="true" />
                @sushiball.alger
              </a>
            </div>
          </div>
          <div className="mx-auto mt-16 flex max-w-7xl flex-wrap justify-between gap-4 border-t border-white/10 px-5 pt-8 text-xs text-white/40 sm:px-8">
            <p>© {new Date().getFullYear()} SushiBall Alger</p>
            <p>Les visuels des assiettes sur le tapis sont indicatifs.</p>
          </div>
        </footer>

        {/* Toast */}
        <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
          {toast && (
            <button type="button" onClick={() => setCartOpen(true)} className="pointer-events-auto inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-sm font-semibold text-white shadow-2xl">
              {toast}
              <span className="rounded-full bg-tomato px-3 py-1.5 text-xs">Voir le panier</span>
            </button>
          )}
        </div>

        <CartDrawer
          open={cartOpen}
          lines={cart}
          onClose={closeCart}
          onChange={changeQty}
          onClear={() => setCart([])}
          onBrowse={() => {
            setCartOpen(false);
            document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </div>

      <PrintMenu />
    </>
  );
}
