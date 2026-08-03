import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>
          <Compass size={16} className={styles.badgeIcon} />
          <span>Adventure Never Stops • Trusted since 2016</span>
        </div>
        <h1 className={styles.title}>
          Trekking & Mountaineering<br />
          <span className="text-gradient">Expeditions in Pakistan</span>
        </h1>
        <p className={styles.subtitle}>
          Conquer the world's most dramatic summits with expert-led treks and climbs. Explore the untamed beauty of the Karakoram, Himalayas, and Hindu Kush today.
        </p>
        <div className={styles.actions}>
          <Link href="/destinations" className={`btn btn-primary ${styles.btnPrimary}`}>
            <Compass size={18} />
            Explore Tours
          </Link>
          <Link href="/custom-tour" className={`btn btn-outline ${styles.btnOutline} glass`}>
            Plan a Custom Trip
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
