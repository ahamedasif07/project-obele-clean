import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalDocument, {
  LegalSection,
  LegalList,
  LegalNotice,
} from "@/components/LegalDocument";
import { getBusiness, formatAddressFrom, formatContactFrom } from "@/lib/business";
import styles from "../page.module.css";

export const metadata = {
  title: "Företagsinformation — Obele",
  description: "Säljar- och företagsuppgifter för Obele enligt e-handelslagen.",
};

export default async function ForetagsinfoPage() {
  const BUSINESS = await getBusiness();
  return (
    <main className={styles.main}>
      <Navbar />
      <div className={styles.container}>
        <LegalDocument
          title="Företags- & säljarinformation"
          subtitle="Obligatoriska uppgifter enligt e-handelslagen (2002:562) och distansavtalslagen (2005:59)."
          updatedAt="13 juli 2026"
        >
          <LegalNotice>
            Obele drivs av {BUSINESS.legalName} ({BUSINESS.companyForm}). Vissa
            uppgifter — t.ex. fullständigt organisationsnummer och livsmedelsregistrering
            — kompletteras när de är tillgängliga för publicering.
          </LegalNotice>

          <LegalSection title="Säljare">
            <p>
              <strong>Företagsnamn:</strong> {BUSINESS.legalName}
              <br />
              <strong>Varumärke:</strong> {BUSINESS.brand}
              <br />
              <strong>Bolagsform:</strong> {BUSINESS.companyForm}
              <br />
              <strong>Organisationsnummer:</strong> {BUSINESS.orgNumber}
              <br />
              <strong>Momsregistreringsnummer:</strong> {BUSINESS.vatNumber}
              <br />
              <strong>Momsregistrerad sedan:</strong> {BUSINESS.vatRegisteredSince}
              <br />
              <strong>F-skatt:</strong> {BUSINESS.fTaxApproved ? "Registrerad" : "Ej registrerad"}
              <br />
              <strong>Arbetsgivare:</strong>{" "}
              {BUSINESS.isEmployer ? "Registrerad" : "Ej registrerad"}
            </p>
            <p>
              <strong>Säte:</strong> {BUSINESS.seat}
              <br />
              <strong>Postadress:</strong>
              <br />
              {formatAddressFrom(BUSINESS)}
            </p>
            <p>
              <strong>E-post:</strong>{" "}
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              <br />
              <strong>Telefon:</strong>{" "}
              {BUSINESS.phone ?? "Ej publicerad — kontakta via e-post"}
              <br />
              <strong>Webbplats:</strong>{" "}
              <a href={BUSINESS.website}>{BUSINESS.website}</a>
            </p>
            <p>
              <strong>Ansvarig person:</strong> {BUSINESS.responsiblePerson}
              <br />
              <strong>Registrerad:</strong> {BUSINESS.companyRegisteredAt}
            </p>
            <p>
              <strong>Verksamhet (SNI {BUSINESS.businessActivity.sniCode}):</strong>{" "}
              {BUSINESS.businessActivity.description}
            </p>
          </LegalSection>

          <LegalSection title="Livsmedelsregistrering">
            <p>{BUSINESS.foodRegistration.note}</p>
            <p>
              <strong>Kontrollmyndighet:</strong>{" "}
              {BUSINESS.foodRegistration.authority}
              <br />
              <strong>Anläggnings-ID:</strong>{" "}
              {BUSINESS.foodRegistration.facilityId}
              <br />
              <strong>Registrerad:</strong> {BUSINESS.foodRegistration.registeredAt}
            </p>
            <LegalList
              items={[
                "Egenkontrollprogram enligt livsmedelslagstiftningen ska finnas på plats.",
                "Spårbarhet och märkning ska följa EU-förordning 1169/2011.",
                "Vid ekologisk försäljning krävs godkänt kontrollorgan och korrekt märkning.",
              ]}
            />
          </LegalSection>

          {BUSINESS.organic.isOrganic && (
            <LegalSection title="Ekologisk produktion">
              <p>
                <strong>Kontrollorgan:</strong> {BUSINESS.organic.controlBody}
                <br />
                <strong>Licens/certifiering:</strong> {BUSINESS.organic.licenseNumber}
              </p>
            </LegalSection>
          )}

          <LegalSection title="Priser och moms">
            <p>{BUSINESS.pricing.vatNote}</p>
          </LegalSection>

          <LegalSection title="Betalning">
            <p>
              {BUSINESS.payment.methods} {BUSINESS.payment.timing}
            </p>
          </LegalSection>

          <LegalSection title="Leverans">
            <p>
              <strong>Leveransområde:</strong> {BUSINESS.shipping.areas}
              <br />
              <strong>Leveranstid:</strong> {BUSINESS.shipping.time}
              <br />
              <strong>Fraktkostnad:</strong> {BUSINESS.shipping.cost}
              <br />
              <strong>Transportör:</strong> {BUSINESS.shipping.carrier}
            </p>
          </LegalSection>

          <LegalSection title="Klagomål och tvist">
            <p>
              Kontakta oss först på{" "}
              <a href={`mailto:${BUSINESS.dispute.email}`}>{BUSINESS.dispute.email}</a>.
              Som konsument kan du vända dig till Allmänna reklamationsnämnden (ARN) eller
              din kommuns konsumentvägledning.
            </p>
            <p>
              EU-kommissionens plattform för onlinetvistlösning:{" "}
              <a href={BUSINESS.dispute.euPlatform} target="_blank" rel="noreferrer">
                ODR-plattformen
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
