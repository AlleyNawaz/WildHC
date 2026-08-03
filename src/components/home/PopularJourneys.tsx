"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { allDestinations } from "@/lib/data";
import styles from "./PopularJourneys.module.css";

export default function PopularJourneys() {
  return (
    <section className={styles.section}>
      <div className={`container`}>
        <div className={styles.grid}>
          {allDestinations.map((journey) => (
            <Link href={`/destinations/${journey.id}`} key={journey.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={journey.image} alt={journey.name} className={styles.image} />
                {journey.rating && journey.rating >= 4.9 && (
                  <div className={styles.guestFavorite}>Guest favorite</div>
                )}
                <div className={styles.heartBtn} onClick={(e) => e.preventDefault()}>
                  <Heart size={24} strokeWidth={2} />
                </div>
              </div>
              
              <div className={styles.content}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>{journey.name}</h3>
                  {journey.rating && (
                    <div className={styles.rating}>
                      <Star size={12} /> {journey.rating}
                    </div>
                  )}
                </div>
                
                <p className={styles.cardDesc}>
                  {journey.hostType} · {journey.host}
                </p>
                <p className={styles.cardDesc}>
                  {journey.distance}
                </p>
                <p className={styles.cardDesc}>
                  {journey.dateRange}
                </p>
                
                <div className={styles.footer}>
                  <span className={styles.price}>Rs {journey.price.toLocaleString()}</span> <span className={styles.perPerson}>per person</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
