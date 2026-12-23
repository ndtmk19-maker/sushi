import * as React from "react";
import { MessageSquare, Phone } from "lucide-react";
import { LOCATIONS, RESTAURANT } from "@/data/menu";

export const SMS_NUMBER = "+213541007676";
export const smsHref = (body: string) => `sms:${SMS_NUMBER}?body=${encodeURIComponent(body)}`;

/** The next four Saturdays (Algiers time is close enough to local time for a date picker). */
function nextSaturdays(count = 4) {
  const out: { value: string; label: string }[] = [];
  const day = new Date();
  day.setHours(12, 0, 0, 0);
  day.setDate(day.getDate() + ((6 - day.getDay() + 7) % 7));
  for (let i = 0; i < count; i++) {
    out.push({
      value: day.toISOString().slice(0, 10),
      label: day.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }),
    });
    day.setDate(day.getDate() + 7);
  }
  return out;
}

const TIMES = ["12:30", "13:30", "14:30", "19:00", "20:00", "21:00", "22:00"];

const field = "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-salmon focus:bg-white/10";
const label = "mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/60";

export default function BuffetReservation() {
  const saturdays = React.useMemo(() => nextSaturdays(), []);
  const [form, setForm] = React.useState({ name: "", people: "2", date: saturdays[0].value, time: TIMES[0], place: LOCATIONS[0].id });
  const [sent, setSent] = React.useState(false);
  const set = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((old) => ({ ...old, [key]: event.target.value }));

  const place = LOCATIONS.find((entry) => entry.id === form.place) ?? LOCATIONS[0];
  const dateLabel = saturdays.find((entry) => entry.value === form.date)?.label ?? form.date;
  const message = `Bonjour SushiBall, je souhaite réserver le buffet du ${dateLabel} à ${form.time.replace(":", " h ")}, pour ${form.people} personne${Number(form.people) > 1 ? "s" : ""}, à ${place.area}. Nom : ${form.name.trim()}.`;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setSent(true);
    window.location.href = smsHref(message);
  };

  return (
    <form onSubmit={submit} className="mt-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-7">
      <p className="font-serif text-2xl italic text-salmon">Réserver le buffet</p>
      <p className="mt-1 text-sm text-white/60">Réservation conseillée. Votre demande part par SMS au {RESTAURANT.phoneDisplay}.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="resa-name" className={label}>Nom</label>
          <input id="resa-name" required autoComplete="name" value={form.name} onChange={set("name")} placeholder="Votre nom" className={field} />
        </div>
        <div>
          <label htmlFor="resa-place" className={label}>Restaurant</label>
          <select id="resa-place" value={form.place} onChange={set("place")} className={`${field} [&>option]:text-ink`}>
            {LOCATIONS.map((entry) => <option key={entry.id} value={entry.id}>{entry.area}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="resa-people" className={label}>Personnes</label>
          <select id="resa-people" value={form.people} onChange={set("people")} className={`${field} [&>option]:text-ink`}>
            {Array.from({ length: 12 }, (_, i) => String(i + 1)).map((n) => <option key={n} value={n}>{n}</option>)}
            <option value="plus de 12">Plus de 12</option>
          </select>
        </div>
        <div>
          <label htmlFor="resa-date" className={label}>Samedi</label>
          <select id="resa-date" value={form.date} onChange={set("date")} className={`${field} capitalize [&>option]:text-ink`}>
            {saturdays.map((entry) => <option key={entry.value} value={entry.value}>{entry.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="resa-time" className={label}>Arrivée</label>
          <select id="resa-time" value={form.time} onChange={set("time")} className={`${field} [&>option]:text-ink`}>
            {TIMES.map((time) => <option key={time} value={time}>{time.replace(":", " h ")}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-tomato px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-tomato/30 transition hover:-translate-y-0.5 hover:bg-tomato-dark">
          <MessageSquare className="size-4" aria-hidden="true" />
          Envoyer par SMS
        </button>
        <a href={RESTAURANT.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-salmon hover:text-salmon">
          <Phone className="size-4" aria-hidden="true" />
          Appeler
        </a>
      </div>
      <p aria-live="polite" className="mt-3 text-xs text-white/50">
        {sent ? "Votre application SMS s'ouvre avec la demande pré-remplie. La réservation est confirmée par le restaurant." : "La réservation est confirmée par le restaurant."}
      </p>
    </form>
  );
}
