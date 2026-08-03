import Link from "next/link";
import { Mountain, Camera, MessageCircle, Globe } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            <Mountain size={32} className={styles.logoIcon} />
            Wild
          </Link>
          <p className={styles.desc}>
            Adventure Never Stops. Exploring the untamed beauty of the Karakoram, Himalayas, and Hindu Kush.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialLink}><Camera size={20} /></a>
            <a href="#" className={styles.socialLink}><MessageCircle size={20} /></a>
            <a href="#" className={styles.socialLink}><Globe size={20} /></a>
          </div>
        </div>

        <div className={styles.links}>
          <div className={styles.column}>
            <h3>Destinations</h3>
            <Link href="/destinations?category=Mountain Peaks">Mountain Peaks</Link>
            <Link href="/destinations?category=Lakes">Alpine Lakes</Link>
            <Link href="/destinations?category=Meadows">Meadows</Link>
            <Link href="/destinations?category=Valleys">Valleys</Link>
          </div>
          <div className={styles.column}>
            <h3>Company</h3>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
          <div className={styles.column}>
            <h3>Start Planning</h3>
            <Link href="/book">Book a Trip</Link>
            <Link href="/custom-tour">Custom Corporate Tours</Link>
            <Link href="/auth/login">Login</Link>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Wild Adventures. All rights reserved.</p>
      </div>
    </footer>
  );
}
