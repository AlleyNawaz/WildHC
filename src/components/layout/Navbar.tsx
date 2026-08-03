"use client";

import Link from "next/link";
import { Mountain, Search, Menu, User } from "lucide-react";
import styles from "./Navbar.module.css";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        <Mountain size={32} />
        Wild
      </Link>

      <div className={styles.searchPill} onClick={() => router.push("/destinations")}>
        <div className={styles.searchItem}>Anywhere</div>
        <div className={styles.divider}></div>
        <div className={styles.searchItem}>Any week</div>
        <div className={styles.divider}></div>
        <div className={styles.searchItemLight}>Add guests</div>
        <div className={styles.searchIconWrapper}>
          <Search size={14} strokeWidth={3} />
        </div>
      </div>

      <div className={styles.actions}>
        <Link href="/book" className={styles.hostLink}>
          Plan a Custom Trip
        </Link>
        <div className={styles.profileMenu} onClick={() => router.push("/auth/login")}>
          <Menu size={18} />
          <div className={styles.avatar}>
            <User size={16} />
          </div>
        </div>
      </div>
    </nav>
  );
}
