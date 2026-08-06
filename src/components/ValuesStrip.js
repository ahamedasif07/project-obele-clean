import styles from "./ValuesStrip.module.css";
import { Leaf, Heart, Globe, ShieldCheck } from "lucide-react";

export default function ValuesStrip() {
  const values = [
    {
      title: "Authentic",
      description: "Original Kurdish recipes",
      icon: <Globe size={28} strokeWidth={1.5} />,
    },
    {
      title: "Clean",
      description: "No additives or preservatives",
      icon: <ShieldCheck size={28} strokeWidth={1.5} />,
    },
    {
      title: "Heritage",
      description: "From Shaqlawa to your table",
      icon: <Heart size={28} strokeWidth={1.5} />,
    },
    {
      title: "Sustainable",
      description: "Ethically sourced ingredients",
      icon: <Leaf size={28} strokeWidth={1.5} />,
    },
  ];

  return (
    <section className={styles.valuesSection} aria-label="Our Values">
      <div className={`container ${styles.valuesContainer}`}>
        <div className={styles.grid}>
          {values.map((val, idx) => (
            <div key={idx} className={styles.valueItem}>
              <div className={styles.iconWrapper}>{val.icon}</div>
              <h3 className={styles.title}>{val.title}</h3>
              <p className={styles.description}>{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
