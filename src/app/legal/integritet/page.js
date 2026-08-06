import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalDocument, {
  LegalSection,
  LegalList,
} from "@/components/LegalDocument";
import { getBusiness, formatAddressFrom } from "@/lib/business";
import styles from "../page.module.css";

export const metadata = {
  title: "Integritetspolicy — Obele",
  description: "GDPR-integritetspolicy för Obele webbshop och beställningar.",
};

export default async function IntegritetPage() {
  const BUSINESS = await getBusiness();
  return (
    <main className={styles.main}>
      <Navbar />
      <div className={styles.container}>
        <LegalDocument
          title="Integritetspolicy (GDPR)"
          subtitle="Hur Obele behandlar personuppgifter enligt EU:s dataskyddsförordning (GDPR) och svensk lag (2018:218)."
          updatedAt="13 juli 2026"
        >
          <LegalSection title="1. Personuppgiftsansvarig">
            <p>
              {BUSINESS.legalName}
              <br />
              {formatAddressFrom(BUSINESS)}
              <br />
              E-post: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </p>
          </LegalSection>

          <LegalSection title="2. Vilka uppgifter samlas in">
            <LegalList
              items={[
                "Namn, leveransadress, e-post och telefonnummer (vid beställning via Stripe Checkout).",
                "Betalningsuppgifter hanteras av Stripe — vi lagrar inte fullständiga kortnummer.",
                "Orderhistorik och kommunikation med kundtjänst.",
                "Teknisk data: IP-adress, webbläsare (serverloggar hos Vercel/hosting).",
                "Varukorg sparas lokalt i webbläsaren (localStorage) tills du rensar den.",
              ]}
            />
          </LegalSection>

          <LegalSection title="3. Ändamål och rättslig grund">
            <LegalList
              items={[
                "Fullgöra köpavtal (beställning, leverans, betalning) — avtal (GDPR art. 6.1 b).",
                "Bokföring och skattekrav — rättslig förpliktelse (art. 6.1 c).",
                "Kundservice och reklamation — berättigat intresse / avtal.",
                "Webbplatsens funktion (varukorg) — berättigat intresse.",
              ]}
            />
          </LegalSection>

          <LegalSection title="4. Mottagare och överföring">
            <p>Personuppgifter kan delas med:</p>
            <LegalList
              items={[
                "Stripe, Inc. (betalning) — kan behandla data utanför EU med lämpliga skyddsåtgärder.",
                "Vercel, Inc. (webbhosting).",
                "Transportör för leverans (namn, adress, telefon).",
                "Myndigheter när lagen kräver det (Skatteverket, livsmedelskontroll).",
              ]}
            />
          </LegalSection>

          <LegalSection title="5. Lagringstid">
            <LegalList
              items={[
                "Order- och fakturaunderlag: 7 år enligt bokföringslagen.",
                "Kundärenden/reklamation: 3 år efter avslutat ärende.",
                "Varukorg (localStorage): tills du rensar webbläsardata.",
              ]}
            />
          </LegalSection>

          <LegalSection title="6. Cookies och liknande teknik">
            <p>
              Vi använder nödvändig localStorage för varukorgen. Stripe kan sätta cookies
              vid betalning i kassan. Ingen marknadsföringscookies används i nuläget.
            </p>
          </LegalSection>

          <LegalSection title="7. Dina rättigheter">
            <LegalList
              items={[
                "Rätt till tillgång, rättelse och radering.",
                "Rätt att begränsa behandling och invända mot viss behandling.",
                "Rätt till dataportabilitet (för uppgifter du lämnat).",
                "Rätt att klaga till Integritetsskyddsmyndigheten (IMY), imy.se.",
              ]}
            />
            <p>
              Kontakta <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> för att
              utöva dina rättigheter.
            </p>
          </LegalSection>

          <LegalSection title="8. Säkerhet">
            <p>
              Vi använder HTTPS, betalning via PCI-DSS-certifierad leverantör (Stripe) och
              begränsar åtkomst till personuppgifter till behörig personal.
            </p>
          </LegalSection>

          <LegalSection title="9. Ändringar">
            <p>
              Denna policy kan uppdateras. Väsentliga ändringar meddelas på webbplatsen.
              Senast uppdaterad: 13 juli 2026.
            </p>
          </LegalSection>
        </LegalDocument>
      </div>
      <Footer />
    </main>
  );
}
