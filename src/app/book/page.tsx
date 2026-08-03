"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import styles from "./Book.module.css";
import { ArrowRight, Calendar, Users, MapPin } from "lucide-react";
import { categories, allTrails } from "@/lib/data";

export default function BookTrip() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    destination: "",
    days: "1",
    dates: "",
    travelers: "2",
    name: "",
    email: "",
    phone: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className={styles.main}>
      <Navbar />
      
      <div className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <h1 className={styles.title}>Plan Your Trip</h1>
          <p className={styles.subtitle}>Tell us what you're looking for, and we'll help you craft the perfect adventure.</p>
        </div>
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.formCard}>
          <div className={styles.steps}>
            <div className={`${styles.step} ${step >= 1 ? styles.active : ""}`}>1. Details</div>
            <div className={styles.stepDivider}></div>
            <div className={`${styles.step} ${step >= 2 ? styles.active : ""}`}>2. Personal Info</div>
            <div className={styles.stepDivider}></div>
            <div className={`${styles.step} ${step >= 3 ? styles.active : ""}`}>3. Confirm</div>
          </div>

          {step === 1 && (
            <div className={styles.stepContent}>
              <div className={styles.grid}>
                <div className={styles.formGroup}>
                  <label htmlFor="destination"><MapPin size={16} /> Destination or Trail</label>
                  <select name="destination" id="destination" value={formData.destination} onChange={handleChange} className={styles.input}>
                    <option value="">Select a destination</option>
                    <optgroup label="Popular Trails">
                      {allTrails.map(trail => <option key={trail} value={trail}>{trail}</option>)}
                    </optgroup>
                    <optgroup label="Regions">
                      <option value="Hunza">Hunza Valley</option>
                      <option value="Skardu">Skardu</option>
                      <option value="Fairy Meadows">Fairy Meadows</option>
                      <option value="Swat">Swat Valley</option>
                    </optgroup>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="days"><Calendar size={16} /> Trip Days</label>
                  <select name="days" id="days" value={formData.days} onChange={handleChange} className={styles.input}>
                    <option value="1">1 Day</option>
                    <option value="2">2 Days (Weekend)</option>
                    <option value="3-4">3-4 Days</option>
                    <option value="5-6">5-6 Days</option>
                    <option value="7+">7+ Days</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="dates"><Calendar size={16} /> Preferred Dates</label>
                  <input type="month" name="dates" id="dates" value={formData.dates} onChange={handleChange} className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="travelers"><Users size={16} /> Travelers</label>
                  <input type="number" name="travelers" id="travelers" min="1" max="20" value={formData.travelers} onChange={handleChange} className={styles.input} />
                </div>
              </div>
              <div className={styles.actions}>
                <button onClick={() => setStep(2)} className="btn btn-primary" disabled={!formData.destination}>
                  Next Step <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={styles.stepContent}>
              <div className={styles.grid}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" name="name" id="name" placeholder="John Doe" value={formData.name} onChange={handleChange} className={styles.input} />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email Address</label>
                  <input type="email" name="email" id="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} className={styles.input} />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" name="phone" id="phone" placeholder="+92 300 1234567" value={formData.phone} onChange={handleChange} className={styles.input} />
                </div>
              </div>
              <div className={styles.actionsBetween}>
                <button onClick={() => setStep(1)} className="btn btn-outline">Back</button>
                <button onClick={() => setStep(3)} className="btn btn-primary" disabled={!formData.name || !formData.email}>
                  Review <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={styles.stepContent}>
              <div className={styles.summary}>
                <h3>Booking Summary</h3>
                <div className={styles.summaryGrid}>
                  <div><strong>Destination:</strong> {formData.destination}</div>
                  <div><strong>Duration:</strong> {formData.days} days</div>
                  <div><strong>Travelers:</strong> {formData.travelers}</div>
                  <div><strong>Dates:</strong> {formData.dates || "Flexible"}</div>
                  <div><strong>Name:</strong> {formData.name}</div>
                  <div><strong>Contact:</strong> {formData.email}</div>
                </div>
                <div className={styles.depositAlert}>
                  To confirm your reservation, a 20% deposit will be required. Our team will contact you shortly after submission to finalize details.
                </div>
              </div>
              <div className={styles.actionsBetween}>
                <button onClick={() => setStep(2)} className="btn btn-outline">Edit Details</button>
                <button className="btn btn-primary" onClick={() => alert("Booking request submitted! We will contact you soon.")}>
                  Confirm Booking
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
