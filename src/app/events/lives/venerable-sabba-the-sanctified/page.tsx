"use client";

import styles from "./page.module.css";
import Sabba from "./images/venerable-sabba-the-sanctified.jpg";
import Image from "next/image";
import { useState } from "react";

export default function GreatMartyrCatherine() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={styles.container}>
      {/* <h1 className={styles.mainHeader}>
        Прп. Савва Освячений
        <small>Лк. 21:15</small>
      </h1> */}
      <article className={styles.article}>
        <figure className={styles.mediaFloat}>
          <div className={styles.imageWrapper}>
            <Image
              src={Sabba}
              alt="Сава Освячений, ікона."
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
          <figcaption className={styles.caption}>
            Преподобний Сава Освячений, ікона.
          </figcaption>
        </figure>
        <div className={!expanded ? styles.preview : ""}>
          <h3 className={styles.historyHeader}>Історія</h3>
          <p className={styles.paragraph}>
            Преподобний Сава Освячений народився близько 439 року в Каппадокії.
            З юних літ він прагнув присвятити своє життя Богові, тому залишив
            мирське життя та вступив до монастиря. Згодом Сава вирушив до
            Палестини, де подвизався в пустелі поблизу Єрусалима, проводячи
            життя в молитві, пості та духовному подвижництві. Завдяки своїй
            побожності й мудрості він став наставником багатьох ченців і
            заснував знамениту монастирську обитель, відому як Лавра Сави
            Освяченого. Преподобний дбав про духовне життя братії, допомагав
            нужденним і мужньо захищав православну віру від єресей. За його
            духовним керівництвом сформувався монастирський устав, який згодом
            став важливою частиною православної богослужбової традиції. Сава
            Освячений мирно відійшов до Господа близько 532 року. Церква
            прославляє його як великого пустельника, засновника монастирів і
            ревного подвижника християнської віри.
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
