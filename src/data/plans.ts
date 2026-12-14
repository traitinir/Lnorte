export type PlanZone = "urbano" | "rural";

export type Plan = {
  id: string;
  zone: PlanZone;
  name: string;
  speed: number;
  price: number;
  recommended?: boolean;
};

export const urbanPlans: Plan[] = [
  { id: "urbano-100", zone: "urbano", name: "Plan 100 Megas", speed: 100, price: 50000 },
  {
    id: "urbano-200",
    zone: "urbano",
    name: "Plan 200 Megas",
    speed: 200,
    price: 80000,
    recommended: true,
  },
  { id: "urbano-300", zone: "urbano", name: "Plan 300 Megas", speed: 300, price: 100000 },
];

export const ruralPlans: Plan[] = [
  { id: "rural-5", zone: "rural", name: "Plan 5 Megas", speed: 5, price: 60000 },
  { id: "rural-7", zone: "rural", name: "Plan 7 Megas", speed: 7, price: 80000 },
  { id: "rural-10", zone: "rural", name: "Plan 10 Megas", speed: 10, price: 100000 },
  { id: "rural-20", zone: "rural", name: "Plan 20 Megas", speed: 20, price: 150000 },
];

export const planGroups = [
  {
    id: "urbanos",
    index: "01",
    eyebrow: "Categoría 01",
    title: "Zona urbana",
    description: "Planes disponibles para la zona urbana.",
    plans: urbanPlans,
  },
  {
    id: "rurales",
    index: "02",
    eyebrow: "Categoría 02",
    title: "Zona rural",
    description: "Planes disponibles para la zona rural.",
    plans: ruralPlans,
  },
] as const;
