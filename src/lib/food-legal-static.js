export const FOOD_LEGAL = {
  1: {
    productId: 1,
    name: "NanaQaisi",
    salesName: "Torkat plommonsnack",
    netQuantity: "80 g",
    labelImage: "/images/label-nanaqaisi-from-pdf.png",
    ingredients: "Plommon (89 %), vatten (10,1 %), äppelsyra (<0,1 %).",
    allergens: {
      contains: [],
      mayContain: [],
      freeFrom: [
        "Gluten", "Mjölk", "Ägg", "Soja", "Selleri", "Senap", "Sesam",
        "Sulfiter", "Lupin", "Skaldjur", "Fisk", "Blötdjur", "Jordnötter", "Nötter",
      ],
      statement:
        "Produkten innehåller enligt recept inga av de 14 EU-huvudallergenerna.",
    },
    nutrition: {
      disclaimer: "Näringsvärden enligt produktetikett (per 100 g).",
      per100g: {
        energyKj: 1400, energyKcal: 331, fat: 0.49, saturatedFat: 0.14,
        carbohydrates: 76.2, sugars: 57.3, fiber: 7.9, protein: 2.28, salt: 0.06,
      },
      referenceIntakeNote:
        "Referensintag för en genomsnittlig vuxen (8400 kJ / 2000 kcal).",
    },
    storage: "Förvaras svalt och torrt.",
    durability:
      "Bäst-före-datum anges på förpackningen och medföljer vid leverans. Produkten ska inte konsumeras efter angivet datum.",
    origin: { rawMaterial: "Plommon", manufacturedIn: "Sverige" },
    manufacturer: {
      name: "Obele",
      address: "Juvansbo 53 C, 743 74 Björklinge, Sverige",
      email: "info@obele.se",
      website: "https://www.obele.se",
    },
    instructions:
      "Redo att ätas. Barn under 3 år bör övervakas vid intag. Naturligt hög halt socker från frukt.",
    warnings: [
      "Kontrollera förpackningen vid leverans.",
      "Vid allergi eller intolerans — läs ingrediensförteckningen noggrant.",
    ],
  },
};
