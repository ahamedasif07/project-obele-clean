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
  const { per100g } = nutrition;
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
            {per100g.energyKj} kJ / {per100g.energyKcal} kcal
          </td>
        </tr>
        <tr>
          <td>Fett</td>
          <td>{per100g.fat} g</td>
        </tr>
        <tr>
          <td>varav mättat fett</td>
          <td>{per100g.saturatedFat} g</td>
        </tr>
        <tr>
          <td>Kolhydrater</td>
          <td>{per100g.carbohydrates} g</td>
        </tr>
        <tr>
          <td>varav sockerarter</td>
          <td>{per100g.sugars} g</td>
        </tr>
        <tr>
          <td>Fiber</td>
          <td>{per100g.fiber} g</td>
        </tr>
        <tr>
          <td>Protein</td>
          <td>{per100g.protein} g</td>
        </tr>
        <tr>
          <td>Salt</td>
          <td>{per100g.salt} g</td>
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

          {FOOD_LEGAL_LIST.map((food) => (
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
              <p>{food.allergens.statement}</p>
              {food.allergens.mayContain.length > 0 && (
                <p>
                  <strong>Kan innehålla spår av:</strong>{" "}
                  {food.allergens.mayContain.join(", ")}
                </p>
              )}
              <p>
                <strong>Fri från (enligt recept):</strong>{" "}
                {food.allergens.freeFrom.join(", ")}
              </p>

              <h3>Näringsdeklaration</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                {food.nutrition.disclaimer}
              </p>
              <NutritionTable nutrition={food.nutrition} />
              <p style={{ fontSize: "0.82rem" }}>{food.nutrition.referenceIntakeNote}</p>

              <h3>Förvaring</h3>
              <p>{food.storage}</p>

              <h3>Hållbarhet</h3>
              <p>{food.durability}</p>

              <h3>Ursprung</h3>
              <p>
                Råvara: {food.origin.rawMaterial}
                <br />
                Tillverkad i: {food.origin.manufacturedIn}
              </p>

              <h3>Tillverkare</h3>
              <p>
                {food.manufacturer.name}, {food.manufacturer.address}
                {food.manufacturer.email && (
                  <>
                    <br />
                    E-post:{" "}
                    <a href={`mailto:${food.manufacturer.email}`}>
                      {food.manufacturer.email}
                    </a>
                  </>
                )}
                {food.manufacturer.website && (
                  <>
                    <br />
                    Webb:{" "}
                    <a href={food.manufacturer.website}>{food.manufacturer.website}</a>
                  </>
                )}
              </p>

              <h3>Användning</h3>
              <p>{food.instructions}</p>

              <LegalList items={food.warnings} />
            </LegalSection>
          ))}

          <LegalSection title="Allmän livsmedelssäkerhet">
            <LegalList
              items={[
                "Produkterna är färdigförpackade och ska inte konsumeras om förpackningen är skadad.",
                "Vid frågor om allergi — kontakta oss innan köp.",
                "Klagomål om livsmedelssäkerhet: " + BUSINESS.email,
              ]}
            />
          </LegalSection>
        </LegalDocument>
      </div>
      <Footer />
    </main>
  );
}
