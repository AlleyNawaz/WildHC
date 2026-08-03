"use client";

import { useState, Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { allDestinations, categories, allTrails } from "@/lib/data";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import styles from "./Destinations.module.css";
import cardStyles from "@/components/home/PopularJourneys.module.css";
import CategoryFilter from "@/components/layout/CategoryFilter";

function DestinationsContent() {
  const searchParams = useSearchParams();
  const defaultCategory = searchParams.get("category") || "All";
  
  const [activeCategory, setActiveCategory] = useState(defaultCategory);

  const filteredJourneys = activeCategory === "All" 
    ? allDestinations 
    : allDestinations.filter(j => j.category === activeCategory);

  return (
    <main className={styles.main}>
      <Navbar />
      <CategoryFilter />

      <div className={`container ${styles.container}`}>
        {filteredJourneys.length > 0 ? (
          <div className={cardStyles.grid}>
            {filteredJourneys.map((journey) => (
              <Link href={`/destinations/${journey.id}`} key={journey.id} className={cardStyles.card}>
                <div className={cardStyles.imageWrapper}>
                  <img src={journey.image} alt={journey.name} className={cardStyles.image} />
                  {journey.rating && journey.rating >= 4.9 && (
                    <div className={cardStyles.guestFavorite}>Guest favorite</div>
                  )}
                  <div className={cardStyles.heartBtn} onClick={(e) => e.preventDefault()}>
                    <Heart size={24} strokeWidth={2} />
                  </div>
                </div>
                
                <div className={cardStyles.content}>
                  <div className={cardStyles.cardHeader}>
                    <h3 className={cardStyles.cardTitle}>{journey.name}</h3>
                    {journey.rating && (
                      <div className={cardStyles.rating}>
                        <Star size={12} /> {journey.rating}
                      </div>
                    )}
                  </div>
                  
                  <p className={cardStyles.cardDesc}>
                    {journey.hostType} · {journey.host}
                  </p>
                  <p className={cardStyles.cardDesc}>
                    {journey.distance}
                  </p>
                  <p className={cardStyles.cardDesc}>
                    {journey.dateRange}
                  </p>
                  
                  <div className={cardStyles.footer}>
                    <span className={cardStyles.price}>Rs {journey.price.toLocaleString()}</span> <span className={cardStyles.perPerson}>per person</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h3>More tours coming soon!</h3>
            <p>We are currently adding more {activeCategory.toLowerCase()} to our catalog.</p>
            <Link href="/book" className="btn btn-primary" style={{ marginTop: '2rem' }}>
              Request a Custom Trek
            </Link>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}

export default function Destinations() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DestinationsContent />
    </Suspense>
  );
}
