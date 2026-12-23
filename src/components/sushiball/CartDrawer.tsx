import * as React from "react";
import { Check, Copy, MessageSquare, Minus, Phone, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { LOCATIONS, RESTAURANT, formatDA } from "@/data/menu";
import { smsHref } from "@/components/sushiball/BuffetReservation";

export type CartLine = { key: string; name: string; variant?: string; price: number; qty: number };

type Props = {
  open: boolean;
  lines: CartLine[];
  onClose: () => void;
  onChange: (key: string, delta: number) => void;
  onClear: () => void;
  onBrowse: () => void;
};

export default function CartDrawer({ open, lines, onClose, onChange, onClear, onBrowse }: Props) {
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const total = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const [placeId, setPlaceId] = React.useState(LOCATIONS[0].id);
  const [copied, setCopied] = React.useState(false);
  const place = LOCATIONS.find((entry) => entry.id === placeId) ?? LOCATIONS[0];

  const recap = [
    `Commande SushiBall · ${place.area}`,
    ...lines.map((line) => `${line.qty} × ${line.name}${line.variant ? ` (${line.variant})` : ""} · ${formatDA(line.price * line.qty)}`),
    `Total : ${formatDA(total)}`,
  ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(recap);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  React.useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Votre commande"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-tomato">Panier</p>
            <h2 className="font-display text-3xl uppercase leading-none text-ink">Votre box</h2>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Fermer le panier" className="grid size-10 place-items-center rounded-full bg-muted text-ink transition hover:bg-salmon-soft">
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="grid size-16 place-items-center rounded-full bg-salmon-soft text-tomato">
              <ShoppingBag className="size-7" aria-hidden="true" />
            </div>
            <p className="font-serif text-2xl italic text-ink">Votre box est encore vide.</p>
            <p className="text-sm text-muted-foreground">Choisissez vos rolls sur le tapis ou dans la carte.</p>
            <button type="button" onClick={onBrowse} className="rounded-full bg-tomato px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-tomato-dark">
              Voir la carte
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.key} className="flex items-center gap-4 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{line.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {line.variant ? `${line.variant} · ` : ""}
                      {formatDA(line.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-muted p-1">
                    <button type="button" onClick={() => onChange(line.key, -1)} aria-label={`Retirer un ${line.name}`} className="grid size-7 place-items-center rounded-full bg-white text-ink transition hover:text-tomato">
                      {line.qty === 1 ? <Trash2 className="size-3.5" aria-hidden="true" /> : <Minus className="size-3.5" aria-hidden="true" />}
                    </button>
                    <span className="w-6 text-center text-sm font-semibold tabular-nums">{line.qty}</span>
                    <button type="button" onClick={() => onChange(line.key, 1)} aria-label={`Ajouter un ${line.name}`} className="grid size-7 place-items-center rounded-full bg-white text-ink transition hover:text-tomato">
                      <Plus className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="w-20 text-right text-sm font-semibold tabular-nums text-ink">{formatDA(line.price * line.qty)}</p>
                </li>
              ))}
            </ul>
            <footer className="border-t border-border bg-white px-6 py-6">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">
                  Total · {count} article{count > 1 ? "s" : ""}
                </span>
                <span className="font-display text-3xl tabular-nums text-ink">{formatDA(total)}</span>
              </div>
              <fieldset className="mt-5">
                <legend className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Restaurant</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {LOCATIONS.map((entry) => {
                    const selected = entry.id === placeId;
                    return (
                      <label
                        key={entry.id}
                        className={`cursor-pointer rounded-2xl border-2 px-3 py-2.5 text-sm font-semibold transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-tomato ${selected ? "border-tomato bg-salmon-soft text-ink" : "border-border text-ink/70 hover:border-salmon"}`}
                      >
                        <input type="radio" name="restaurant" value={entry.id} checked={selected} onChange={() => setPlaceId(entry.id)} className="sr-only" />
                        {entry.area}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <a
                href={RESTAURANT.phoneHref}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-tomato px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-tomato/25 transition hover:-translate-y-0.5 hover:bg-tomato-dark"
              >
                <Phone className="size-4" aria-hidden="true" />
                Commander au {RESTAURANT.phoneDisplay}
              </a>
              <div className="mt-2 grid grid-cols-2 gap-2">
              <a
                href={smsHref(recap)}
                className="flex items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-3 text-sm font-semibold text-ink transition hover:border-tomato hover:text-tomato"
              >
                <MessageSquare className="size-4" aria-hidden="true" />
                Par SMS
              </a>
              <button
                type="button"
                onClick={copy}
                className="flex items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-3 text-sm font-semibold text-ink transition hover:border-tomato hover:text-tomato"
              >
                {copied ? <Check className="size-4 text-tomato" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                {copied ? "Copié" : "Copier"}
              </button>
              </div>
              <p aria-live="polite" className="mt-3 text-center text-xs text-muted-foreground">
                Appelez, ou envoyez votre box par SMS avec le restaurant choisi. Le total est indicatif.
              </p>
              <button type="button" onClick={onClear} className="mx-auto mt-2 block text-xs font-medium text-muted-foreground underline-offset-4 hover:text-tomato hover:underline">
                Vider le panier
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
