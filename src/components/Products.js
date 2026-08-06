"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useCart } from "./CartContext";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import styles from "./Products.module.css";

const ImageLightbox = dynamic(() => import("./ImageLightbox"), { ssr: false });
const Packaging3D = dynamic(() => import("./Packaging3D"), { ssr: false });

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeProduct, setActiveProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className={styles.productsSection} id="products">
        <div className="container">
          <div className={styles.header}>
            <p className="section-label">OUR PRODUCTS</p>
          </div>
          <p style={{ textAlign: "center", color: "var(--color-text-muted)" }}>Loading products…</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className={styles.productsSection} id="products">
        <div className="container">
          <ScrollReveal className={styles.header}>
            <p className="section-label">OUR PRODUCTS</p>
          </ScrollReveal>

          <div className={`${styles.grid} ${products.length === 1 ? styles.gridSingle : ""}`}>
            {products.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 90}>
                <div className={styles.card}>
                  {product.comingSoon && (
                    <span className={styles.comingSoonBadge}>Coming Soon</span>
                  )}
                  <div
                    className={`${styles.imageContainer} ${
                      product.packaging
                        ? `${styles.imageContainerPackaging} ${styles.imageContainerIs3D}`
                        : ""
                    }`}
                  >
                    {product.packaging ? (
                      <Packaging3D scale={1.0} />
                    ) : (
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                        className={styles.productImage}
                      />
                    )}
                  </div>
                  <div className={styles.cardContent}>
                    <div className={styles.titleRow}>
                      <h3 className={styles.productTitle}>{product.title}</h3>
                      <span className={styles.priceTag}>{product.price} kr</span>
                    </div>
                    <p className={styles.productDesc}>{product.description}</p>
                    <Link href="/legal/livsmedel" className={styles.foodInfoLink}>
                      Ingredients, allergens & nutrition
                    </Link>

                    <div className={styles.actionRow}>
                      <button
                        className={styles.buyBtn}
                        onClick={() => addToCart(product)}
                        disabled={product.comingSoon}
                        aria-label={`Add ${product.title} to cart`}
                      >
                        <ShoppingBag size={16} strokeWidth={2.5} />
                        {product.comingSoon ? "Coming Soon" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {activeProduct && (
        <ImageLightbox
          isOpen={Boolean(activeProduct)}
          onClose={() => setActiveProduct(null)}
          image={
            activeProduct
              ? { src: activeProduct.image, alt: activeProduct.title }
              : null
          }
          is3D={activeProduct?.packaging}
          caption={activeProduct?.title}
          sectionLabel="OUR PRODUCTS"
        />
      )}
    </>
  );
}
