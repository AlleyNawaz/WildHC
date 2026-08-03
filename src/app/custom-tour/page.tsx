"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import styles from "../book/Book.module.css";
import { Send } from "lucide-react";

export default function CustomTour() {
  return (
    <main className={styles.main}>
      <Navbar />
      
      <div className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <h1 className={styles.title}>Custom & Corporate Tours</h1>
          <p className={styles.subtitle}>Let us design a tailor-made experience for your group, company, or private expedition.</p>
        </div>
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.formCard}>
          <form className={styles.stepContent}>
            <div className={styles.grid}>
              <div className={styles.formGroup}>
                <label htmlFor="company">Company / Group Name</label>
                <input type="text" id="company" className={styles.input} placeholder="Optional" />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="size">Estimated Group Size</label>
                <input type="number" id="size" className={styles.input} min="1" placeholder="e.g. 15" />
              </div>

              <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
                <label htmlFor="requirements">Specific Requirements & Interests</label>
                <textarea id="requirements" className={styles.input} rows={5} placeholder="Tell us about the kind of adventure you're looking for, preferred regions, team-building activities, or any special accommodations needed..."></textarea>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="name">Contact Person</label>
                <input type="text" id="name" className={styles.input} placeholder="Full Name" />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" className={styles.input} placeholder="hello@example.com" />
              </div>
            </div>

            <div className={styles.actions}>
              <button type="button" className="btn btn-primary" onClick={() => alert("Request sent! Our corporate team will reach out soon.")}>
                <Send size={18} /> Submit Request
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
