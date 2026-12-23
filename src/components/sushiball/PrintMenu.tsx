import { LOCATIONS, MENU, RESTAURANT, formatDA } from "@/data/menu";

/** Hidden on screen; becomes the whole page when the visitor saves the menu as PDF. */
export default function PrintMenu() {
  return (
    <div className="print-menu font-sans">
      <header className="mb-8 border-b-2 border-ink pb-4 text-center">
        <p className="font-display text-5xl uppercase tracking-tight">SushiBall</p>
        <p className="font-serif text-xl italic">Le goût du Japon à Alger</p>
        <p className="mt-2 text-xs">
          {LOCATIONS.map((place) => `${place.area} : ${place.address}`).join(" · ")}
          <br />
          {RESTAURANT.phoneDisplay} · {RESTAURANT.hours} · {RESTAURANT.buffet}
        </p>
      </header>
      {MENU.map((category) => (
        <section key={category.id} className="print-category">
          <h2 className="mb-4 font-display text-3xl uppercase tracking-tight text-tomato">{category.label}</h2>
          <div className="columns-2 gap-8">
            {category.groups.map((group) => (
              <div key={group.title} className="print-group mb-5">
                <div className="flex items-end justify-between border-b border-ink/40 pb-1">
                  <h3 className="font-serif text-xl font-semibold">{group.title}</h3>
                  {group.sizes && <span className="text-[10px] uppercase">{group.sizes.join(" / ")}</span>}
                </div>
                {group.note && <p className="mt-1 text-[10px] italic">{group.note}</p>}
                {group.dishes.map((dish) => (
                  <div key={dish.name} className="mt-1.5 text-[11px]">
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold">{dish.name}</span>
                      <span className="flex-1 border-b border-dotted border-ink/40" />
                      <span className="tabular-nums">{dish.prices.map(formatDA).join(" / ")}</span>
                    </div>
                    {dish.description && <p className="text-[9.5px] text-ink/70">{dish.description}</p>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
