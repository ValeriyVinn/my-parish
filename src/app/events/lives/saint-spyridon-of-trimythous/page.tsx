"use client";

import styles from "./page.module.css";
import Catherine from "./images/saint-spyridon-of-trimythous.jpg";
import Image from "next/image";
import { useState } from "react";

export default function GreatMartyrCatherine() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={styles.container}>
      {/* <h1 className={styles.mainHeader}>
        Свт. Спиридон, єпископ Тримифунтський, чудотворець
        <small>Лк. 21:15</small>
      </h1> */}
      <article className={styles.article}>
        <figure className={styles.mediaFloat}>
          <div className={styles.imageWrapper}>
            <Image
              src={Catherine}
              alt="Спиридон Тримифунтський, ікона."
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
          <figcaption className={styles.caption}>
            Спиридон Тримифунтський, ікона.
          </figcaption>
        </figure>
        <div className={!expanded ? styles.preview : ""}>
          <h3 className={styles.historyHeader}>Історія</h3>
          <p className={styles.paragraph}>
 Святитель Спиридон жив у III–IV століттях на острові Кіпр. Він походив із простої родини, займався пастушим ремеслом і вирізнявся смиренням, добротою та милосердям до ближніх. Після смерті дружини Спиридон присвятив себе служінню Богові, а згодом був обраний єпископом міста Тримифунта. Навіть ставши архіпастирем, він продовжував вести просте життя, допомагав бідним, підтримував подорожніх і щедро ділився з нужденними. Господь наділив святителя даром чудотворення, і за його молитвами відбувалися зцілення та інші дивовижні події. У 325 році Спиридон брав участь у Першому Вселенському соборі в Нікеї, де мужньо захищав православне вчення про Святу Трійцю. Святитель мирно відійшов до Господа близько 348 року. Церква прославляє його як великого чудотворця, милосердного пастиря та ревного захисника православної віри.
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
