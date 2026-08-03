import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CategoryFilter from "@/components/layout/CategoryFilter";
import PopularJourneys from "@/components/home/PopularJourneys";

export default function Home() {
  return (
    <main>
      <Navbar />
      <CategoryFilter />
      <PopularJourneys />
      
      {/* Reduced bottom section before footer */}
      <section className="container" style={{ padding: '2rem 2rem 4rem 2rem', borderTop: '1px solid var(--border)' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Continue exploring</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div>
            <div style={{ fontWeight: 600 }}>Trekking</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Scenic alpine meadows</div>
          </div>
          <div>
            <div style={{ fontWeight: 600 }}>Expeditions</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>High-altitude peaks</div>
          </div>
          <div>
            <div style={{ fontWeight: 600 }}>Corporate</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Team-building escapes</div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
