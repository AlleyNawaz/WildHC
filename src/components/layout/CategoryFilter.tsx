"use client";

import { useState } from "react";
import styles from "./CategoryFilter.module.css";
import { categories } from "@/lib/data";
import { Mountain, Waves, Flower2, Map, Tent, Droplets, Sun, Snowflake } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "Mountain": <Mountain size={24} />,
  "Waves": <Waves size={24} />,
  "Flower2": <Flower2 size={24} />,
  "Map": <Map size={24} />,
  "Tent": <Tent size={24} />,
  "Droplets": <Droplets size={24} />,
  "Sun": <Sun size={24} />,
  "Snowflake": <Snowflake size={24} />,
};

export default function CategoryFilter() {
  const [active, setActive] = useState("Mountain Peaks");

  return (
    <div className={styles.wrapper}>
      <div className={`container ${styles.container}`}>
        <div className={`no-scrollbar ${styles.scrollArea}`}>
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`${styles.item} ${active === cat.name ? styles.active : ""}`}
              onClick={() => setActive(cat.name)}
            >
              <div className={styles.icon}>{iconMap[cat.icon]}</div>
              <span className={styles.label}>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
