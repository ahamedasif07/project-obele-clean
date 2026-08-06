import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import LegalDocument, {
  LegalSection,
  LegalList,
  LegalNotice,
} from "@/components/LegalDocument";
import { getBusiness } from "@/lib/business";
import { getFoodLegalList } from "@/lib/food-legal";
import styles from "../page.module.css";
import docStyles from "@/components/LegalDocument.module.css";

export const metadata = {
  title: "Livsmedelsinformation — Obele",
  description:
    "Ingredienser, allergener och näringsdeklaration för Obele produkter — obligatoriskt före köp.",
};

function NutritionTable({ nutrition }) {
  const per100g = nutrition?.per100g;
  if (!per100g) return null;
  return (
    <table className={docStyles.table}>
      <thead>
        <tr>
          <th scope="col">Näringsvärde</th>
          <th scope="col">Per 100 g</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Energi</td>
          <td>
            {per100g.energyKj ?? 0} kJ / {per100g.energyKcal ?? 0} kcal
          </td>
        </tr>
        <tr>
          <td>Fett</td>
          <td>{per100g.fat ?? 0} g</td>
        </tr>
        <tr>
          <td>varav mättat fett</td>
          <td>{per100g.saturatedFat ?? 0} g</td>
        </tr>
        <tr>
          <td>Kolhydrater</td>
          <td>{per100g.carbohydrates ?? 0} g</td>
        </tr>
        <tr>
          <td>varav sockerarter</td>
          <td>{per100g.sugars ?? 0} g</td>
        </tr>
        <tr>
          <td>Fiber</td>
          <td>{per100g.fiber ?? 0} g</td>
        </tr>
        <tr>
          <td>Protein</td>
          <td>{per100g.protein ?? 0} g</td>
        </tr>
        <tr>
          <td>Salt</td>
          <td>{per100g.salt ?? 0} g</td>
        </tr>
      </tbody>
    </table>
  );
}

export default async function LivsmedelPage() {
  const [FOOD_LEGAL_LIST, BUSINESS] = await Promise.all([
    getFoodLegalList(),
    getBusiness(),
  ]);
  return (
    <main className={styles.main}>
      <Navbar />
      <div className={styles.container}>
        <LegalDocument
          title="Livsmedelsinformation"
          subtitle="Obligatorisk information enligt EU-förordning 1169/2011 — ska vara tillgänglig innan köp avslutas (utom bäst-före-datum på förpackningen)."
          updatedAt="13 juli 2026"
        >
          <LegalNotice>
            Bäst-före-datum anges på varje förpackning och medföljer vid leverans.
            Näringsvärden och ingredienser enligt produktetikett.
          </LegalNotice>

          {FOOD_LEGAL_LIST.map((food) => {
            const allergens = food.allergens || {};
            const nutrition = food.nutrition || {};
            const origin = food.origin || {};
            const manufacturer = food.manufacturer || {};
            const warnings = Array.isArray(food.warnings) ? food.warnings : [];
            const mayContain = Array.isArray(allergens.mayContain) ? allergens.mayContain : [];
            const freeFrom = Array.isArray(allergens.freeFrom) ? allergens.freeFrom : [];

            return (
              <LegalSection key={food.productId} title={food.name}>
                <p>
                  <strong>Försäljningsbenämning:</strong> {food.salesName}
                  <br />
                  <strong>Nettovikt:</strong> {food.netQuantity}
                </p>

                {food.labelImage && (
                  <>
                    <h3>Produktetikett</h3>
                    <Image
                      src={food.labelImage}
                      alt={`Etikett för ${food.name}`}
                      width={680}
                      height={520}
                      className={docStyles.labelImage}
                    />
                  </>
                )}

                <h3>Ingredienser</h3>
                <p>{food.ingredients}</p>

                <h3>Allergener</h3>
                <p>{allergens.statement || "Ingen information"}</p>
                {mayContain.length > 0 && (
                  <p>
                    <strong>Kan innehålla spår av:</strong>{" "}
                    {mayContain.join(", ")}
                  </p>
                )}
                {freeFrom.length > 0 && (
                  <p>
                    <strong>Fri från (enligt recept):</strong>{" "}
                    {freeFrom.join(", ")}
                  </p>
                )}

                <h3>Näringsdeklaration</h3>
                {nutrition.disclaimer && (
                  <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                    {nutrition.disclaimer}
                  </p>
                )}
                <NutritionTable nutrition={nutrition} />
                {nutrition.referenceIntakeNote && (
                  <p style={{ fontSize: "0.82rem" }}>{nutrition.referenceIntakeNote}</p>
                )}

                {food.storage && (
                  <>
                    <h3>Förvaring</h3>
                    <p>{food.storage}</p>
                  </>
                )}

                {food.durability && (
                  <>
                    <h3>Hållbarhet</h3>
                    <p>{food.durability}</p>
                  </>
                )}

                {(origin.rawMaterial || origin.manufacturedIn) && (
                  <>
                    <h3>Ursprung</h3>
                    <p>
                      {origin.rawMaterial && <>Råvara: {origin.rawMaterial}<br /></>}
                      {origin.manufacturedIn && <>Tillverkad i: {origin.manufacturedIn}</>}
                    </p>
                  </>
                )}

                {(manufacturer.name || manufacturer.address || manufacturer.email || manufacturer.website) && (
                  <>
                    <h3>Tillverkare</h3>
                    <p>
                      {manufacturer.name || ""}{manufacturer.address ? `, ${manufacturer.address}` : ""}
                      {manufacturer.email && (
                        <>
                          <br />
                          E-post:{" "}
                          <a href={`mailto:${manufacturer.email}`}>
                            {manufacturer.email}
                          </a>
                        </>
                      )}
                      {manufacturer.website && (
                        <>
                          <br />
                          Webb:{" "}
                          <a href={manufacturer.website}>{manufacturer.website}</a>
                        </>
                      )}
                    </p>
                  </>
                )}

                {food.instructions && (
                  <>
                    <h3>Användning</h3>
                    <p>{food.instructions}</p>
                  </>
                )}

                {warnings.length > 0 && <LegalList items={warnings} />}
              </LegalSection>
            );
          })}

          <LegalSection title="Allmän livsmedelssäkerhet">
            <LegalList
              items={[
                "Produkterna är färdigförpackade och ska inte konsumeras om förpackningen är skadad.",
                "Vid frågor om allergi — kontakta oss innan köp.",
                "Klagomål om livsmedelssäkerhet: " + (BUSINESS?.email || ""),
              ]}
            />
          </LegalSection>
        </LegalDocument>
      </div>
      <Footer />
    </main>
  );
}
