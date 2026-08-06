import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import styles from "./Story.module.css";
import pageStyles from "./OurStoryPage.module.css";

const chapters = [
  {
    id: "origin",
    label: "From Kurdistan, With Love",
    image: "/images/hero-product.webp",
    imageAlt: "Fresh plums from Kurdistan — the heart of Obele",
    imageCover: true,
    imageAspect: "2 / 3",
    imageSmaller: true,
    paragraphs: [
      "When our founder left Kurdistan for Sweden, one thing had to come along: the flavors of home. Tucked beside clothes and photographs was a suitcase filled with homemade dried fruit snacks — the same recipes shared at family gatherings, on road trips, and during quiet afternoons on the porch.",
      "Friends in Uppsala tasted them and kept asking for more. That sparked a vision: to recreate these traditional homemade recipes using modern food technology without changing what made them special. By replacing traditional sun-drying with carefully controlled dehydration, we preserve the authentic taste while ensuring the highest standards of quality and hygiene. We also leave out everything the recipes don't need — no added sugar, salt, oils, or artificial ingredients.",
      "What began as a taste of home became a mission to share the best of Kurdish tradition with the world. Obele is our answer, a mission to bring authentic Kurdish snacks to the world in their purest form — healthy, hygienically crafted, beautifully packaged, and made the way they deserve to be.",
    ],
  },
  {
    id: "homeland",
    label: "Why Obele",
    image: "/images/fruit-puree.jpg",
    imageAlt: "Overhead view of vibrant red fruit puree in metal trays next to fresh plums and a mango",
    imageCover: true,
    imageAspect: "1 / 1",
    paragraphs: [
      "Inspired by childhood memories and generations of Kurdish tradition, Obele preserves the authentic recipes that have been enjoyed for centuries. We simply reimagine them for today — cleaner, healthier, and crafted with modern standards, so they can proudly stand alongside the world's leading snack brands without ever losing their roots.",
    ],
  },
  {
    id: "sweden",
    label: "Made in Sweden",
    image: "/images/organic-plums-real.jpg",
    imageAlt: "Organic plums in a natural kitchen setting",
    imageCover: true,
    imageAspect: "1 / 1",
    paragraphs: [
      "We rebuilt the recipes here — slowly, carefully — using organic plums and the same patience our grandmothers taught us. NanaQaisi, our premium fruit leather, and the gift collection all grew from kitchen trials, late-night tastings, and a lot of stubborn pride.",
      "At the Kurdish Festival in Uppsala we sold out in under two hours. Four thousand people now follow along online, waiting for the next batch. We are scaling production in Sweden while keeping the craft small enough to honor where we came from.",
    ],
  },
  {
    id: "craft",
    label: "Heritage you can hold",
    image: "/images/packaging-nanaqaisi-front.webp",
    imageAlt: "Obele NanaQaisi packaging with Kurdish kilim patterns",
    reverse: true,
    imageContain: true,
    imageAspect: "1 / 1",
    paragraphs: [
      "Our packaging draws from Kurdish kilim patterns — geometry that tells stories of place, family, and belonging. We wanted every pouch to feel like something you would be proud to set on a table, tuck into a bag, or send to someone you miss.",
      "Obele is more than a snack. It's a story. A bridge between past and present. And a taste that dares the world to remember.",
    ],
  },
];

function groupChapters(items) {
  const groups = [];
  let textBatch = [];

  const flushText = () => {
    if (textBatch.length) {
      groups.push({ type: "text", chapters: textBatch });
      textBatch = [];
    }
  };

  for (const chapter of items) {
    if (chapter.image) {
      flushText();
      groups.push({ type: "image", chapter });
    } else {
      textBatch.push(chapter);
    }
  }

  flushText();
  return groups;
}

const chapterGroups = groupChapters(chapters);

export default function OurStoryPage() {
  return (
    <div className={pageStyles.page}>
      <section className={`section-padding ${styles.storySection}`}>
        <ScrollReveal className={`container ${pageStyles.intro}`}>
          <p className="section-label">Fruit, Memory, Magic</p>
          <p className={`${styles.description} ${pageStyles.introLead}`}>
            Obele is a bold new brand born from memory, movement, and the deep
            flavors of Kurdish tradition. Inspired by a suitcase once filled with
            childhood joy, we honor the heritage of Shaqlawa and Rawanduz, one
            bite at a time.
          </p>
        </ScrollReveal>
      </section>

      {chapterGroups.map((group) => {
        if (group.type === "text") {
          return (
            <section
              key={group.chapters.map((chapter) => chapter.id).join("-")}
              className={`section-padding ${styles.storySection}`}
            >
              <div className={`container ${pageStyles.textGroup}`}>
                {group.chapters.map((chapter, index) => (
                  <ScrollReveal
                    key={chapter.id}
                    delay={index * 80}
                    className={`${styles.content} ${pageStyles.textBlock}`}
                  >
                    <p className="section-label">{chapter.label}</p>

                    {chapter.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className={styles.description}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </ScrollReveal>
                ))}
              </div>
            </section>
          );
        }

        const chapter = group.chapter;

        return (
          <section
            key={chapter.id}
            className={`section-padding ${styles.storySection}`}
          >
            <ScrollReveal
              className={`container ${styles.storyContainer} ${
                pageStyles.withImage
              } ${chapter.reverse ? pageStyles.reverse : ""}`}
            >
              <div
                className={`${styles.imageWrapper} ${
                  chapter.imageSmaller ? pageStyles.imageSmaller : ""
                } ${chapter.reverse ? pageStyles.reverseImage : ""}`}
              >
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  width={960}
                  height={chapter.imageAspect === "2 / 3" ? 1440 : 960}
                  sizes="(max-width: 992px) 75vw, 480px"
                  className={`${styles.storyImage} ${
                    chapter.imageContain ? pageStyles.imageContain : ""
                  } ${chapter.imageCover ? pageStyles.imageCover : ""}`}
                  style={
                    chapter.imageContain && chapter.imageAspect
                      ? { aspectRatio: chapter.imageAspect }
                      : undefined
                  }
                />
              </div>
              <div
                className={`${styles.content} ${
                  chapter.reverse ? pageStyles.reverseContent : ""
                }`}
              >
                <p className="section-label">{chapter.label}</p>

                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className={styles.description}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </ScrollReveal>
          </section>
        );
      })}

      <section className={`section-padding ${styles.storySection}`}>
        <div className={`container ${pageStyles.outro}`}>
          <Link href="/#products" className={`${styles.readMoreBtn} ${pageStyles.outroBtn}`}>
            Explore Products
            <ArrowRight size={18} strokeWidth={2.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}
