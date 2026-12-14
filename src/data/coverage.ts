export type CoverageLocation = {
  id: "chitaga" | "cacota" | "babega";
  name: string;
  index: string;
  artLabel: string;
  detail: string;
};

export const coverageLocations: CoverageLocation[] = [
  {
    id: "chitaga",
    name: "Chitagá",
    index: "01",
    artLabel: "Ilustración de un paisaje montañoso de Chitagá, Norte de Santander",
    detail: "Norte de Santander · Colombia",
  },
  {
    id: "cacota",
    name: "Cácota",
    index: "02",
    artLabel: "Ilustración de un paisaje andino de Cácota, Norte de Santander",
    detail: "Norte de Santander · Colombia",
  },
  {
    id: "babega",
    name: "Bábega",
    index: "03",
    artLabel: "Ilustración de un paisaje rural de Bábega, Norte de Santander",
    detail: "Norte de Santander · Colombia",
  },
];
