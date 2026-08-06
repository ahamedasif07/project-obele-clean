import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalDocument, {
  LegalSection,
  LegalList,
  LegalNotice,
} from "@/components/LegalDocument";
import { getBusiness, formatContactFrom } from "@/lib/business";
import { getProductList } from "@/lib/products";
import styles from "../page.module.css";

export const metadata = {
  title: "Köpvillkor — Obele",
  description: "Köpvillkor för distansförsäljning av livsmedel från Obele.",
};

export default async function KopvillkorPage() {
  const BUSINESS = await getBusiness();
  const PRODUCT_LIST = await getProductList({ activeOnly: true });
  return (
    <main className={styles.main}>
      <Navbar />
      <div className={styles.container}>
        <LegalDocument
          title="Köpvillkor"
          subtitle="Gäller vid köp av livsmedel via www.obele.se (distansförsäljning till konsument)."
          updatedAt="13 juli 2026"
        >
          <LegalNotice>
            Genom att slutföra ett köp godkänner du dessa villkor. Svensk lag tillämpas.
            Konsumentköplagen och distansavtalslagen ger dig som konsument skydd utöver det
            som anges här.
          </LegalNotice>

          <LegalSection title="1. Parter">
            <p>
              Säljare: {BUSINESS.legalName}, org.nr {BUSINESS.orgNumber}. Kontakt:{" "}
              <a href={`mailto:${BUSINESS.email}`}>{formatContactFrom(BUSINESS)}</a>.
            </p>
            <p>Köpare: den person som genomför beställningen som privat konsument.</p>
          </LegalSection>

          <LegalSection title="2. Produkter och priser">
            <LegalList
              items={PRODUCT_LIST.map(
                (p) =>
                  `${p.title} — ${p.price} kr inkl. moms (${BUSINESS.pricing.vatRate} %)`
              )}
            />
            <p>{BUSINESS.pricing.vatNote}</p>
            <p>
              Fullständig livsmedelsinformation finns på{" "}
              <a href="/legal/livsmedel">Livsmedelsinformation</a> och ska läsas före köp.
            </p>
          </LegalSection>

          <LegalSection title="3. Beställning och avtal">
            <LegalList
              items={[
                "Du lägger varor i varukorgen och går till kassan (Stripe Checkout).",
                "Avtal ingås när betalning godkänts och orderbekräftelse skickats till din e-post.",
                "Vi förbehåller oss rätten att neka order vid misstanke om bedrägeri eller vid slutförsäljning.",
              ]}
            />
          </LegalSection>

          <LegalSection title="4. Betalning">
            <p>
              {BUSINESS.payment.methods} {BUSINESS.payment.timing} Alla priser är i SEK.
            </p>
          </LegalSection>

          <LegalSection title="5. Leverans">
            <p>
              {BUSINESS.shipping.areas} {BUSINESS.shipping.time} {BUSINESS.shipping.cost}
            </p>
            <p>
              Risken för varan övergår till dig när varan lämnats till dig eller aviserats
              enligt transportörens villkor.
            </p>
          </LegalSection>

          <LegalSection title="6. Ångerrätt (distansavtalslagen)">
            <LegalNotice>
              <strong>Viktigt för livsmedel:</strong> Enligt distansavtalslagen (2005:59)
              2 kap. 11 § och EU:s konsumenträttsdirektiv gäller <strong>inte</strong>{" "}
              ångerrätt på 14 dagar för livsmedel som är snabbt förstörbara eller har
              kort hållbarhet, eller för förseglade livsmedel som inte lämpar sig att
              returneras av hälsoskäl om förseglingen brutits efter leverans.
            </LegalNotice>
            <p>
              Genom att slutföra köpet av våra ätbara produkter bekräftar du att du
              förstått att ångerrätt normalt inte gäller för dessa varor. Felaktig eller
              skadad vara omfattas av reklamationsrätt enligt konsumentköplagen.
            </p>
          </LegalSection>

          <LegalSection title="7. Reklamation (konsumentköplagen)">
            <LegalList
              items={[
                "Reklamera inom skälig tid efter att felet upptäckts.",
                `Kontakta ${BUSINESS.email} med ordernummer, beskrivning och bilder.`,
                "Vid godkänd reklamation erbjuds omleverans, prisavdrag eller återbetalning.",
                "Produkten ska förvaras enligt angivna instruktioner — felaktig förvaring kan påverka reklamation.",
              ]}
            />
          </LegalSection>

          <LegalSection title="8. Force majeure">
            <p>
              Vi ansvarar inte för förseningar orsakade av omständigheter utanför vår
              rimliga kontroll (t.ex. extrema väderförhållanden, strejk, pandemi,
              leverantörsproblem).
            </p>
          </LegalSection>

          <LegalSection title="9. Personuppgifter">
            <p>
              Se vår <a href="/legal/integritet">integritetspolicy</a> för hur vi behandlar
              dina uppgifter.
            </p>
          </LegalSection>

          <LegalSection title="10. Tillämplig lag och tvist">
            <p>
              Svensk lag tillämpas. Tvister kan prövas av allmän domstol eller ARN. EU:s
              ODR-plattform:{" "}
              <a href={BUSINESS.dispute.euPlatform} target="_blank" rel="noreferrer">
                ec.europa.eu/consumers/odr
              </a>
              .
            </p>
          </LegalSection>
        </LegalDocument>
      </div>
      <Footer />
    </main>
  );
}
