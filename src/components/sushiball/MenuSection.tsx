import * as React from "react";
import { Check, FileDown, Plus } from "lucide-react";
import { MENU, formatDA } from "@/data/menu";

export type AddToCart = (entry: { name: string; variant?: string; price: number }) => void;

export default function MenuSection({ onAdd }: { onAdd: AddToCart }) {
  const [tab, setTab] = React.useState(MENU[0].id);
  const [flash, setFlash] = React.useState<string | null>(null);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const category = MENU.find((entry) => entry.id === tab) ?? MENU[0];

  React.useEffect(() => {
    if (!flash) return;
    const timer = window.setTimeout(() => setFlash(null), 1200);
    return () => window.clearTimeout(timer);
  }, [flash]);

  const onTabKey = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + MENU.length) % MENU.length;
    setTab(MENU[next].id);
    tabRefs.current[next]?.focus();
    tabRefs.current[next]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };

  return (
    <section id="menu" className="relative bg-salmon-soft py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-tomato">La carte</p>
            <h2 className="mt-3 font-display text-5xl uppercase leading-none tracking-tight text-ink sm:text-7xl">Le menu</h2>
            <p className="mt-4 max-w-md text-base text-ink/70">
              Du nigiri au pad thaï : toute la carte de SushiBall, avec les prix en dinars. Touchez un prix pour l’ajouter à votre commande.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="group inline-flex items-center gap-2 self-start rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-md sm:self-auto"
          >
            <FileDown className="size-4 text-tomato transition group-hover:translate-y-0.5" aria-hidden="true" />
            Télécharger le menu (PDF)
          </button>
        </div>

        <div role="tablist" aria-label="Catégories du menu" className="no-scrollbar -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
          {MENU.map((entry, index) => {
            const selected = entry.id === tab;
            return (
              <button
                key={entry.id}
                ref={(node) => { tabRefs.current[index] = node; }}
                role="tab"
                id={`tab-${entry.id}`}
                aria-selected={selected}
                aria-controls={`panel-${entry.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setTab(entry.id)}
                onKeyDown={(event) => onTabKey(event, index)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${selected ? "bg-ink text-white shadow-md" : "bg-white/70 text-ink/70 hover:bg-white hover:text-ink"}`}
              >
                {entry.label}
              </button>
            );
          })}
        </div>

        <div
          key={category.id}
          role="tabpanel"
          id={`panel-${category.id}`}
          aria-labelledby={`tab-${category.id}`}
          className="mt-8 columns-1 gap-6 lg:columns-2 [&>*]:mb-6"
        >
          {category.groups.map((group, groupIndex) => (
            <article key={group.title} className="break-inside-avoid rounded-[1.75rem] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(125,20,36,0.35)] sm:p-8">
              <div className="flex items-end justify-between gap-4 border-b border-salmon/30 pb-4">
                <div>
                  <h3 className="font-serif text-3xl font-semibold leading-none text-ink">{group.title}</h3>
                  {group.note && <p className="mt-2 text-xs text-muted-foreground">{group.note}</p>}
                </div>
                <span className="font-serif text-lg italic text-salmon-deep">{String(groupIndex + 1).padStart(2, "0")}</span>
              </div>
              <ul className="mt-2 divide-y divide-border">
                {group.dishes.map((dish) => (
                  <li key={dish.name} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">{dish.name}</p>
                      {dish.description && <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{dish.description}</p>}
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      {dish.prices.map((price, index) => {
                        const variant = group.sizes?.[index];
                        const key = `${group.title}-${dish.name}-${index}`;
                        const done = flash === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              onAdd({ name: dish.name, variant, price });
                              setFlash(key);
                            }}
                            aria-label={`Ajouter ${dish.name}${variant ? `, ${variant}` : ""}, ${formatDA(price)}`}
                            className={`group inline-flex min-w-[8.25rem] items-center justify-between gap-2 rounded-full border py-1.5 pl-3 pr-1.5 text-sm tabular-nums transition ${done ? "border-tomato bg-tomato text-white" : "border-border bg-shell text-ink hover:border-tomato hover:bg-white"}`}
                          >
                            <span className="flex flex-col items-start leading-tight">
                              {variant && <span className={`text-[10px] uppercase tracking-wider ${done ? "text-white/80" : "text-muted-foreground"}`}>{variant}</span>}
                              <span className="font-semibold">{formatDA(price)}</span>
                            </span>
                            <span className={`grid size-7 place-items-center rounded-full transition ${done ? "bg-white/20" : "bg-tomato text-white group-hover:rotate-90"}`}>
                              {done ? <Check className="size-3.5" aria-hidden="true" /> : <Plus className="size-3.5" aria-hidden="true" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
