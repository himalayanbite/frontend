import { LunchDay } from "@/types/Lunch.type";

export const lunchData: LunchDay[] = [
  {
    day: "maanantai",
    label: "Maanantai 21.12",
    items: [
      {
        name: "CLOSED",
      },
    ],
  },
  {
    day: "tiistai",
    label: "Tiistai 22.12",
    items: [
      {
        name: "Tom-yum-kanakeitto (M.G)",
      },
      {
        name: "Butter Chicken (L.G.VS+sis.pähkinää)",
        description:
          "Tandoorimarinoituja kanan rintapaloja tomaatti-juusto-kermakastikkeessa.",
      },
      {
        name: "Meat-kofta chili (M.G.VS)",
        description:
          "Inkiväärillä, valkosipulilla marinoitua possua ja lampaankofta paprikan ja sipulin kanssa, tomaatti-soijakastikkeessa.",
      },
      {
        name: "Peruna pakauda (VE.G.VS)",
        description:
          "Rapeaksi friteerattuja perunoita maustetussa kikhernejauhotaikinassa.",
      },
      {
        name: "Grillatut kasvikset ja tofu sweet-chilikastikkeella (VE.G.VS)",
      },
      {
        name: "Karamellisoidut uunibanaanit (VE.G)",
        description: "Vaniljavaahdolla (L.G).",
      },
    ],
  },
  {
    day: "keskiviikko",
    label: "Keskiviikko 23.12",
    items: [
      {
        name: "Tomaatti-Koskenlaskija-juustokeitto (L.G)",
      },
      {
        name: "Swadilo Chicken (L.G.VS)",
        description:
          "Tandoorimarinoituja kanan rintapaloja tomaatti-juusto-kermakastikkeessa.",
      },
      {
        name: "Pork Red Curry (M.G.VS)",
        description:
          "Yrteillä ja mausteilla marinoitua ja grillattua porsaanlihaa kookosmaidolla ja currykastikkeessa.",
      },
      {
        name: "Nepalilaistyylisesti wokatut kasvikset ja tofu (VE.G.VS)",
      },
      {
        name: "Paneer pakora (VL.G.VS)",
        description:
          "Rapeaksi friteerattua paneer-juustoa maustetussa kikhernejauhotaikinassa.",
      },
      {
        name: "Omena-crumble (L)",
        description: "Vaniljakastikkeella (L.G).",
      },
    ],
  },
  {
    day: "torstai",
    label: "Torstai 24.12",
    items: [
      {
        name: "Ravintolamme on suljettu joulun ja uudenvuoden ajan.",
        description:
          "Hyvää joulua ja onnellista uutta vuotta 2028! 🎄❤️ (Suljettu 24.12.2026–3.1.2027.)",
      },
    ],
  },
  {
    day: "perjantai",
    label: "Perjantai 25.12",
    items: [
      {
        name: "Ravintolamme on suljettu.",
        description:
          "Olemme joululomalla 24.12.2026–3.1.2027. Hyvää joulua ja onnellista uutta vuotta 2027! 🎄❤️",
      },
    ],
  },
];