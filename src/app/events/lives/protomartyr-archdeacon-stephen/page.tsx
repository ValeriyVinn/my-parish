"use client";

import styles from "./page.module.css";
import Stephen from "./images/protomartyr-archdeacon-stephen.jpg";
import Image from "next/image";
import { useState } from "react";

export default function GreatMartyrCatherine() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={styles.container}>
      {/* <h1 className={styles.mainHeader}>
        Апостол, першомученик і архідиякон Стефан
        <small>Лк. 21:15</small>
      </h1> */}
      <article className={styles.article}>
        <figure className={styles.mediaFloat}>
          <div className={styles.imageWrapper}>
            <Image
              src={Stephen}
              alt="Святий апостол Стефан, першомученик і архідиякон, ікона."
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
          <figcaption className={styles.caption}>
            Святий апостол Стефан, першомученик і архідиякон, ікона.
          </figcaption>
        </figure>
        <div className={!expanded ? styles.preview : ""}>
          <h3 className={styles.historyHeader}>Історія</h3>
          <p className={styles.paragraph}>
Святий апостол Стефан жив у I столітті та був одним із перших семи дияконів, обраних апостолами для служіння християнській громаді в Єрусалимі. Він вирізнявся міцною вірою, мудрістю та благодаттю Божою, проповідував Євангеліє і творив чудеса серед народу. Стефан відкрито свідчив про Господа Ісуса Христа, за що був звинувачений противниками християнства в богохульстві. Поставши перед синедріоном, він мужньо сповідував віру та викрив невірність тих, хто відкинув Спасителя. За це святого вивели за місто Єрусалим і побили камінням. Під час мученицької смерті Стефан молився за своїх убивць і просив Господа не ставити їм цього гріха. Він став першим християнином, який прийняв мученицьку смерть за віру в Христа, тому Церква називає його першомучеником. Святий Стефан прославляється як ревний проповідник Євангелія, архідиякон і приклад любові та прощення навіть перед лицем смерті.
          </p>
          <p className={styles.paragraph}></p>
          <p className={styles.paragraph}></p>
          <p className={styles.paragraph}></p>
          <p className={styles.paragraph}></p>
          <p className={styles.paragraph}></p>
          <p className={styles.paragraph}></p>
          <p className={styles.paragraph}></p>

          <p className={styles.paragraph}></p>
          <p className={styles.paragraph}></p>
          <p className={styles.paragraph}></p>
        </div>
        <button
          className={styles.readMore}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Згорнути..." : "Читати далі..."}
        </button>
      </article>
      {/* <article className={styles.article}>
        <blockquote className={styles.gospel}>
          <h3 className={styles.gospelTitle}>Євангеліє від Іоана 11:1-45</h3>Був
          один недужий — Лазар з Вифанії, села Марії та її сестри Марфи.
        </blockquote>
      </article> */}
      <article className={styles.article}></article>
      <article className={styles.article}></article>
    </div>
  );
}
