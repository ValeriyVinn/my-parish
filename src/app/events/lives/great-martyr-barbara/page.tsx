"use client";

import styles from "./page.module.css";
import Barbara from "./images/great-martyr-barbara.jpg";
import Image from "next/image";
import { useState } from "react";

export default function GreatMartyrCatherine() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={styles.container}>
      {/* <h1 className={styles.mainHeader}>
        Вмц. Варвара
        <small>Лк. 21:15</small>
      </h1> */}
      <article className={styles.article}>
        <figure className={styles.mediaFloat}>
          <div className={styles.imageWrapper}>
            <Image
              src={Barbara}
              alt="Свята Варвара. Лукас Кранах Старший, Іоаннітська церква в Швебіш-Халль (Німеччина), бл. 1530"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
          <figcaption className={styles.caption}>
            Свята Варвара. Лукас Кранах Старший, Іоаннітська церква в Швебіш-Халль (Німеччина), бл. 1530
          </figcaption>
        </figure>
        <div className={!expanded ? styles.preview : ""}>
          <h3 className={styles.historyHeader}>Історія</h3>
          <p className={styles.paragraph}>
        Свята великомучениця Варвара жила наприкінці III — на початку IV століття в місті Іліополі Фінікійському. Вона походила зі знатної родини, а її батько Діоскор був ревним прихильником язичництва. Вихована в усамітненні, Варвара вирізнялася красою, розумом і прагненням до пізнання істини. Споглядаючи навколишній світ, вона прийшла до віри в єдиного Бога, а згодом прийняла Святе Хрещення. Дізнавшись про її християнську віру, батько піддав святу переслідуванням і передав її на суд. Варвара мужньо сповідувала Господа Ісуса Христа та відмовилася зректися віри, попри катування й погрози. За переказом, її батько власноруч виконав смертний вирок, усікши святу мечем. Церква прославляє Варвару як великомученицю, вірну сповідницю Христову та небесну заступницю тих, хто звертається до неї з молитвою.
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
