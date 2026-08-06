export const BUSINESS = {
  brand: "Obele",
  legalName: "Alsourchi, Shamam Hussain",
  tradingAs: "Obele",
  companyForm: "Enskild näringsidkare",
  orgNumber: "890616-XXXX",
  vatNumber: "SE890616XXXX01",
  vatRegisteredSince: "2020-02-25",
  isVatRegistered: true,
  fTaxApproved: true,
  isEmployer: false,
  seat: "Uppsala, Uppsala län",
  address: {
    street: "Juvansbo 53 C",
    postalCode: "743 74",
    city: "Björklinge",
    country: "Sverige",
  },
  email: "info@obele.se",
  phone: null,
  website: "https://www.obele.se",
  responsiblePerson: "Shamam Hussain Alsourchi",
  companyRegisteredAt: "2020-02-06",
  businessActivity: {
    sniCode: "10390",
    description:
      "Annan beredning och hållbarhetsbehandling av frukt, bär och grönsaker",
  },
  foodRegistration: {
    authority: "Uppsala kommun",
    facilityId: "[Anläggnings-ID — FYLL I efter livsmedelsanmälan]",
    registeredAt: "[Datum — FYLL I]",
    note:
      "Livsmedelsverksamhet ska vara anmäld/registrerad hos kommunen innan försäljning startar (livsmedelslagen). E-handel med livsmedel kräver registrering som livsmedelsanläggning.",
  },
  organic: { isOrganic: false, controlBody: null, licenseNumber: null },
  pricing: {
    currency: "SEK",
    includesVat: true,
    vatRate: 12,
    vatNote:
      "Priser anges i svenska kronor (SEK) inklusive moms (12 % på livsmedel, om tillämpligt).",
  },
  shipping: {
    areas: "Sverige (i första hand). Övriga nordiska länder kan erbjudas — se checkout.",
    time: "Normalt 2–5 vardagar efter bekräftad betalning.",
    cost: "Fraktkostnad beräknas i kassan (Stripe Checkout).",
    carrier: "[Fraktbolag — t.ex. PostNord — FYLL I]",
  },
  payment: {
    methods: "Betalkort (Visa, Mastercard m.fl.) via Stripe.",
    timing: "Betalning debiteras vid genomfört köp i kassan.",
  },
  dispute: {
    email: "info@obele.se",
    euPlatform:
      "https://ec.europa.eu/consumers/odr/main/index.cfm?event=main.home2.show&lng=SV",
  },
};
