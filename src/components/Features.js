import Image from "next/image";
import styles from "./Features.module.css";

const features = [
  {
    id: 1,
    icon: "/images/icon-sustainable.webp",
    title: "Sustainable Ingredients",
    desc: "Organic plums and natural ingredients, carefully sourced from the land.",
  },
  {
    id: 2,
    icon: "/images/icon-fair-partnerships.webp",
    title: "Fair Partnerships",
    desc: "We work closely with local communities and treat everyone fairly.",
  },
  {
    id: 3,
    icon: "/images/icon-community-first.webp",
    title: "Community First",
    desc: "Celebrating Kurdish culture and sharing it with the world.",
  },
  {
    id: 4,
    icon: "/images/icon-eco-packaging.webp",
    title: "Eco-Friendly Packaging",
    desc: "Thoughtful packaging choices inspired by heritage and craft.",
  },
];

export default function Features() {
  return (
    <section className={styles.featuresSection}>
      <div className={`container ${styles.grid}`}>
        {features.map((feature) => (
          <div key={feature.id} className={styles.item}>
            <div className={styles.icon}>
              <Image
                src={feature.icon}
                alt=""
                width={28}
                height={28}
                className={styles.iconImage}
              />
            </div>
            <h3 className={styles.title}>{feature.title}</h3>
            <p className={styles.desc}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
