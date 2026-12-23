export type MenuDish = {
  name: string;
  description?: string;
  /** Prices in DA, aligned with the group's sizes. */
  prices: number[];
};

export type MenuGroup = {
  title: string;
  note?: string;
  /** Column labels for multi-price dishes, e.g. "4 pcs" / "8 pcs". */
  sizes?: string[];
  dishes: MenuDish[];
};

export type MenuCategory = {
  id: string;
  label: string;
  groups: MenuGroup[];
};

const d = (name: string, prices: number[], description?: string): MenuDish => ({ name, prices, description });

export const MENU: MenuCategory[] = [
  {
    id: "rolls",
    label: "Rolls",
    groups: [
      {
        title: "Crunchy Roll",
        sizes: ["4 pcs", "8 pcs"],
        dishes: [
          d("Chili Crunchy", [850, 1350], "Crabe, avocat, sauce chili, oignon frit"),
          d("Chicken Crunchy", [850, 1350], "Poulet, avocat, oignon frit"),
          d("Crunchy Poulpe", [850, 1600], "Poulpe, avocat, mayo épicée, oignon frit"),
          d("Crunchy Thon", [950, 1900], "Thon, avocat, mayo épicée, oignon frit"),
          d("Royal Tempura", [1000, 2000], "Crevette, avocat, mayo épicée, oignon frit"),
          d("Crispy", [1150, 2100], "Saumon, avocat, mayo épicée, oignon frit"),
          d("Crunchy Dorade", [1050, 2100], "In : dorade, avocat · Top : mayo épicée, oignon frit"),
        ],
      },
      {
        title: "Les rouleaux du chef",
        sizes: ["4 pcs", "8 pcs"],
        dishes: [
          d("Manga", [1150, 2300], "In : saumon, avocat, cheese · couvert de mangue"),
          d("Dragon roll (cuit)", [1150, 2300], "Crevette tempura, concombre, cheese · couvert d'avocat"),
          d("Green roll", [1050, 2100], "In : crabe pané · Top : avocat"),
          d("Rainbow", [1150, 2300], "Crabe couvert d'avocat, dorade et saumon"),
          d("Spring Roll", [1150, 2300], "Galette de riz, laitue, avocat, saumon, cheese"),
          d("Gravlax", [1150, 2300], "In : avocat, fromage · Top : saumon gravlax"),
        ],
      },
      {
        title: "Crunchy Futomaki",
        sizes: ["5 pcs", "10 pcs"],
        dishes: [d("Crunchy Futomaki", [1150, 2300], "Crabe, avocat, saumon, mayo épicée")],
      },
      {
        title: "California",
        sizes: ["4 pcs", "8 pcs"],
        dishes: [
          d("California poulet", [850, 1350], "In : poulet, avocat · Top : sésame"),
          d("California poulpe", [950, 1500], "Poulpe mariné, légume sauté, avocat · Top : sésame"),
          d("Hot salmon", [1150, 2100], "In : saumon tempura, avocat · Top : sésame, fromage"),
          d("Fresh salmon", [1100, 2000], "Saumon, avocat, fromage"),
          d("Salmon cheese", [1100, 1950], "Saumon, cheese"),
          d("Tiger roll (cuit)", [1000, 1900], "Crevette tempura, avocat, laitue, oignon séché, sésame"),
          d("Tuna roll", [1100, 1900], "Thon, avocat, laitue, oignon séché, sésame"),
          d("Avocado", [1000, 1600], "In : avocat, fromage · Top : fromage, sésame"),
        ],
      },
    ],
  },
  {
    id: "maki",
    label: "Maki & nigiri",
    groups: [
      {
        title: "Maki · Futo-maki",
        sizes: ["5 pcs", "10 pcs"],
        dishes: [
          d("Maki végé", [800, 1400], "Avocat, concombre, chou rouge, carotte"),
          d("Maki chicken (cuit)", [900, 1500], "Avocat, poulet, fromage"),
          d("Maki poulpe (cuit)", [1000, 1800], "Avocat, poulpe, fromage"),
          d("Maki thon (cuit)", [1050, 1900], "Avocat, thon, fromage"),
          d("Fuji maki", [1050, 1900], "Dorade tempura, avocat, mayo épicée"),
          d("Ebi maki (cuit)", [1100, 2000], "Crevette tempura, avocat, laitue"),
          d("Geisha", [1100, 2100], "Saumon, avocat, cheese"),
        ],
      },
      {
        title: "Hosomaki · 6 pcs",
        sizes: ["Classique", "Crispy"],
        dishes: [
          d("Hosomaki avocat", [850, 1000]),
          d("Hosomaki thon", [950, 1100]),
          d("Hosomaki dorade", [950, 1100]),
          d("Hosomaki saumon", [950, 1100]),
        ],
      },
      {
        title: "Hosomaki · 12 pcs",
        sizes: ["Classique", "Crispy"],
        dishes: [
          d("Hosomaki avocat", [1600, 1750]),
          d("Hosomaki saumon thon", [1800, 1950]),
          d("Hosomaki saumon dorade", [1800, 1950]),
          d("Hosomaki saumon avocat", [1800, 1950]),
        ],
      },
      {
        title: "Nigiri",
        dishes: [d("Nigiri saumon", [600]), d("Nigiri dorade", [500]), d("Nigiri thon", [500]), d("Nigiri poulpe", [500]), d("Nigiri avocat", [500])],
      },
    ],
  },
  {
    id: "signatures",
    label: "Signatures & box",
    groups: [
      {
        title: "Nos signatures · 8 pcs",
        dishes: [
          d("Snack roll", [2550], "In : crevette, avocat · Top : saumon snaké"),
          d("Mexico", [2650], "Saumon mariné, guacamole et boules de crevettes"),
          d("Nassau", [2650], "In : saumon, avocat · Top : dorade snakée"),
          d("Le Trio", [2550], "In : trio poisson · Top : mangue"),
          d("Tataki Roll", [2450], "In : haricot vert, poivron rouge et vert, avocat · Top : bœuf"),
          d("Fresh Ebi", [2450], "In : crevette marinée, avocat · Top : avocat"),
          d("Eldorado", [2650], "In : saumon mariné, avocat · Top : mangue et dorade"),
        ],
      },
      {
        title: "Mix box",
        dishes: [
          d("Mix 8", [2100], "4 nigiri saumon, 4 tiger roll"),
          d("Mix 10", [2300], "6 hosomaki avocat, 4 fresh salmon"),
          d("Mix 18", [3850], "2 nigiri saumon, 2 nigiri dorade, 4 crispy, 4 tiger roll, 6 hosomaki avocat"),
          d("Mix 23", [4900], "2 nigiri saumon, 2 nigiri dorade, 4 crispy, 4 tiger roll, 6 hosomaki avocat, 5 futomaki"),
          d("Mix 35", [6500], "2 nigiri saumon, 2 nigiri dorade, 8 crispy, 8 fresh salmon, 6 hosomaki avocat, 4 tiger, 5 futomaki"),
          d("Mix 54", [9000], "8 nigiri saumon dorade (thon selon arrivage), 8 tiger roll, 8 fresh salmon, 12 hosomaki saumon avocat, 10 crunchy futomaki, 8 rainbow"),
        ],
      },
      {
        title: "Nos box signatures",
        note: "Sélection du chef",
        dishes: [d("Signature 24 pcs", [6500]), d("Signature 40 pcs", [10500]), d("Signature 56 pcs", [13500])],
      },
    ],
  },
  {
    id: "poke",
    label: "Poké & sashimi",
    groups: [
      {
        title: "Poke bowl",
        note: "Riz, légumes, avocat et sauce poke",
        dishes: [d("Poke végé", [1200]), d("Poke poulet", [1300]), d("Poke thon", [1700]), d("Poke crevette", [1800]), d("Poke saumon", [2000])],
      },
      {
        title: "Chirashi",
        note: "Nid de riz, fleur d'avocat, poisson et sauce chirashi",
        dishes: [d("Chirashi saumon", [2400]), d("Chirashi dorade", [2100]), d("Chirashi thon", [1800]), d("Chirashi mix", [2500])],
      },
      {
        title: "Sashimi · 120 g",
        dishes: [d("Sashimi saumon", [2300]), d("Sashimi dorade", [2200]), d("Sashimi thon", [1800]), d("Sashimi mix", [2500])],
      },
    ],
  },
  {
    id: "plats",
    label: "Plats & wok",
    groups: [
      {
        title: "Nos plats",
        dishes: [
          d("Asian Sticky Chicken (200 g)", [2200], "Cuisse de poulet marinée à l'asiatique, légèrement épicée, riz blanc"),
          d("Le pavé de saumon (200 g)", [2900], "Riz blanc et purée d'aubergines grillées"),
          d("Poulpe grillé", [2300], "Poulpe mariné grillé, riz cantonais et salade"),
          d("Bœuf mongole", [2200], "Salade et riz thaï"),
          d("Poulet pané", [1700], "Riz cantonais et salade coleslaw japonaise"),
          d("Crevette tempura", [2800], "Crevettes panées à la chapelure japonaise, riz thaï et salade"),
        ],
      },
      {
        title: "Ramens",
        note: "Nouilles, légumes, champignons noirs, algues et œufs",
        dishes: [d("Ramen végé", [1200]), d("Ramen poulet", [1400]), d("Ramen bœuf", [1700])],
      },
      {
        title: "Nos grillades",
        note: "Riz cantonais et salade coleslaw japonaise",
        dishes: [
          d("Yakitori saumon", [2300]),
          d("Yakitori poulet", [1600]),
          d("Yakitori bœuf fromage", [1800]),
          d("Mix grillade", [3500], "2 yakitori poulet, 2 bœuf, 2 saumon"),
        ],
      },
      {
        title: "Japanese fried-rice",
        note: "Riz de sushi, œuf, carottes, poivrons et sauce yakimeshi",
        dishes: [d("Fried-rice chicken", [1700]), d("Fried-rice bœuf", [1950])],
      },
      {
        title: "Pad thaï",
        note: "Nouilles de riz et œufs",
        dishes: [d("Pad thaï poulet", [1900]), d("Pad thaï bœuf", [2300])],
      },
      {
        title: "Nouilles",
        note: "Nouilles de blé et légumes",
        dishes: [d("Nouilles végé", [1200]), d("Nouilles poulet", [1500]), d("Nouilles bœuf", [1700]), d("Nouilles crevette", [1900])],
      },
      {
        title: "Wok riz thaï",
        note: "Riz thaï et légumes · sauce au choix : sucré citronnelle, citron gingembre, curry coco (+200 DA)",
        dishes: [d("Wok végé", [1200]), d("Wok poulet", [1500]), d("Wok bœuf", [1700]), d("Wok crevette", [1900])],
      },
    ],
  },
  {
    id: "entrees",
    label: "Entrées & street",
    groups: [
      {
        title: "Soupes Tom-yum",
        note: "Vermicelles de soja, légumes, champignons noirs et blancs",
        dishes: [d("Tom-yum végé", [900]), d("Tom-yum poulet", [1200]), d("Tom-yum crevette", [1400])],
      },
      {
        title: "Soupes Tom-khai",
        note: "Vermicelles de soja, légumes, curry coco et champignons",
        dishes: [d("Tom-khai végé", [1000]), d("Tom-khai poulet", [1300])],
      },
      {
        title: "Nems · 3 pcs",
        dishes: [d("Nems végé", [650]), d("Nems poulet", [800]), d("Nems crevette", [1000])],
      },
      {
        title: "Rouleaux de printemps · 2 pcs",
        dishes: [d("Rouleaux végé", [700]), d("Rouleaux poulet", [950]), d("Rouleaux crevette", [1350])],
      },
      {
        title: "Gyozas · 4 pcs",
        dishes: [
          d("Gyoza poulet", [950]),
          d("Gyoza crevette", [1300]),
          d("Mushroom gyozas", [1300], "Champignons, chou blanc, gingembre, carotte"),
        ],
      },
      {
        title: "Crevettes",
        dishes: [
          d("Crevette panko · 5 pcs", [1800], "Servie avec une sauce sweet chili"),
          d("Dynamite shrimp", [1900], "Crevettes crunchy épicées, sauce dynamite"),
        ],
      },
      {
        title: "Salades",
        dishes: [
          d("Salade SushiBall", [1800], "Laitue, avocat, fruits de saison, lait de coco et crevette"),
          d("Salade Mango", [1700], "Poivron rouge, concombre, mangue, purée de mangue"),
          d("Salade Crispy-Crabe", [1400], "Crabe, concombre"),
        ],
      },
      {
        title: "Pour les petites faims · 3 pcs",
        dishes: [d("Yakitori poulet et riz blanc", [1100]), d("Yakitori bœuf fromage et riz blanc", [1350]), d("Yakitori saumon et riz blanc", [1650])],
      },
      {
        title: "Bao bun",
        dishes: [d("Bao poulet", [1600]), d("Bao crevette", [1800])],
      },
      {
        title: "Club sandwich crunch · 2 pcs",
        note: "Feuilles d'algue, riz, fromage et avocat",
        dishes: [d("Club poulet", [1400]), d("Club saumon", [2000])],
      },
      {
        title: "Sushi burger",
        dishes: [d("Burger saumon-avocat", [2000]), d("Burger poulet-avocat", [1400])],
      },
    ],
  },
];

export const formatDA = (value: number) => `${value.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ")} DA`;

export const RESTAURANT = {
  name: "SushiBall Dely Ibrahim",
  address: "16 Route Aïn Allah, Dely Ibrahim 16000, Alger",
  phoneDisplay: "0541 00 76 76",
  phoneHref: "tel:+213541007676",
  hours: "Tous les jours · 10 h – 1 h",
  buffet: "Buffet chaque samedi · 12 h 30 – 23 h 30",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=36.7633581,2.993186",
  instagram: "https://www.instagram.com/sushiball.alger/",
};

export type Location = {
  id: string;
  area: string;
  name: string;
  address: string;
  plusCode?: string;
  hours?: string;
  buffet?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  mapsHref: string;
  embed: string;
};

export const LOCATIONS: Location[] = [
  {
    id: "dely-ibrahim",
    area: "Dely Ibrahim",
    name: "SushiBall Dely Ibrahim",
    address: RESTAURANT.address,
    hours: RESTAURANT.hours,
    buffet: RESTAURANT.buffet,
    phoneDisplay: RESTAURANT.phoneDisplay,
    phoneHref: RESTAURANT.phoneHref,
    mapsHref: RESTAURANT.mapsHref,
    embed: "https://www.google.com/maps?q=36.7633581,2.993186&z=16&output=embed",
  },
  {
    id: "sidi-yahia",
    area: "Sidi Yahia · Hydra",
    name: "SushiBall Sidi Yahia",
    address: "Chemin Sidi Yahia, Hydra, Alger",
    plusCode: "P2QM+CCR",
    hours: RESTAURANT.hours,
    buffet: RESTAURANT.buffet,
    phoneDisplay: RESTAURANT.phoneDisplay,
    phoneHref: RESTAURANT.phoneHref,
    // Coordinates decoded from the plus code P2QM+CCR (Hydra).
    mapsHref: "https://www.google.com/maps/search/?api=1&query=36.738613,3.033516",
    embed: "https://www.google.com/maps?q=36.738613,3.033516&z=16&output=embed",
  },
];
