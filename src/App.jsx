import React, { useEffect } from "react";

const serviceImages = [
  {
    title: "Mobile Tyre Fitting",
    text: "Professional onsite tyre fitting and replacement service for cars, SUVs, 4WDs, utes and vans.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    alt: "Mobile tyre fitting service",
  },
  {
    title: "Puncture Repair",
    text: "Fast puncture and flat tyre repair service at your home, work or roadside location.",
    image:
      "https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Flat tyre roadside repair",
  },
  {
    title: "Battery Replacement",
    text: "Mobile car battery replacement, testing and diagnostics for all vehicle types.",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80",
    alt: "Car battery replacement service",
  },
  {
    title: "Jump Start Service",
    text: "Emergency jump start and flat battery assistance when your vehicle will not start.",
    image:
      "https://images.unsplash.com/photo-1599256872237-5dcc0fbe9668?auto=format&fit=crop&w=1200&q=80",
    alt: "Jump start roadside assistance",
  },
];

const services = [
  "Mobile tyre fitting",
  "New tyre sales and replacement",
  "Puncture and flat tyre repair",
  "Emergency roadside tyre assistance",
  "Mobile battery replacement",
  "Jump start service",
  "Battery testing and diagnostics",
  "Wheel balancing onsite",
  "Run-flat tyre replacement",
  "Fleet tyre and battery service",
];

const seoKeywords = [
  "mobile tyre fitting Melbourne",
  "mobile tyre service Melbourne",
  "mobile tyres near me",
  "onsite tyre fitting Melbourne",
  "same day tyre replacement Melbourne",
  "roadside tyre assistance Melbourne",
  "emergency tyre replacement Melbourne",
  "mobile puncture repair Melbourne",
  "flat tyre repair near me",
  "mobile tyre repair Melbourne",
  "mobile wheel balancing Melbourne",
  "run flat tyre replacement Melbourne",
  "new tyres Melbourne",
  "cheap tyres Melbourne",
  "budget tyres Melbourne",
  "premium tyres Melbourne",
  "SUV tyres Melbourne",
  "4WD tyres Melbourne",
  "ute tyres Melbourne",
  "van tyres Melbourne",
  "light commercial tyres Melbourne",
  "car tyre replacement Melbourne",
  "roadside tyre change Melbourne",
  "tyre replacement at home Melbourne",
  "tyre fitting at workplace Melbourne",
  "mobile tyre shop Melbourne",
  "mobile tyre installer Melbourne",
  "emergency roadside tyre service Melbourne",
  "weekend tyre fitting Melbourne",
  "after hours tyre repair Melbourne",
  "fleet tyre service Melbourne",
  "commercial van tyres Melbourne",
  "Michelin tyres Melbourne",
  "Bridgestone tyres Melbourne",
  "Continental tyres Melbourne",
  "Pirelli tyres Melbourne",
  "Kumho tyres Melbourne",
  "Hankook tyres Melbourne",
  "Dunlop tyres Melbourne",
  "mobile battery replacement Melbourne",
  "car battery replacement near me",
  "onsite battery replacement Melbourne",
  "flat battery service Melbourne",
  "dead battery assistance Melbourne",
  "mobile battery fitting Melbourne",
  "battery testing Melbourne",
  "battery diagnostics Melbourne",
  "AGM battery replacement Melbourne",
  "EFB battery replacement Melbourne",
  "start stop battery replacement Melbourne",
  "European car battery replacement Melbourne",
  "BMW battery replacement Melbourne",
  "Mercedes battery replacement Melbourne",
  "Audi battery replacement Melbourne",
  "Volkswagen battery replacement Melbourne",
  "Toyota battery replacement Melbourne",
  "Mazda battery replacement Melbourne",
  "Hyundai battery replacement Melbourne",
  "Kia battery replacement Melbourne",
  "jump start service Melbourne",
  "mobile jump start Melbourne",
  "roadside jump start Melbourne",
  "emergency jump start near me",
  "flat battery jump start Melbourne",
  "car won't start assistance Melbourne",
  "roadside battery help Melbourne",
  "battery boost service Melbourne",
  "mobile roadside assistance Melbourne",
  "roadside assistance tyres and batteries",
  "home tyre fitting service Melbourne",
  "workplace tyre fitting Melbourne",
  "mobile mechanic tyres and batteries",
  "South East Melbourne tyre service",
  "South East Melbourne battery replacement",
  "South East Melbourne jump start",
];

const styles = {
  page: {
    margin: 0,
    fontFamily: "Arial, sans-serif",
    background: "#fff",
    color: "#111827",
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 999,
    background: "rgba(255,255,255,0.97)",
    borderBottom: "1px solid #e5e7eb",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    backdropFilter: "blur(10px)",
  },
  headerInner: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "16px 22px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 20,
  },
  logoWrap: { display: "flex", alignItems: "center", gap: 14 },
  logo: {
    width: 58,
    height: 58,
    borderRadius: 18,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: 900,
    fontSize: 30,
    background: "linear-gradient(135deg,#ef4444,#f97316)",
    boxShadow: "0 10px 25px rgba(239,68,68,0.35)",
  },
  pill: {
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: 999,
    background: "#eef2ff",
    color: "#4338ca",
    fontWeight: 900,
    fontSize: 11,
    textTransform: "uppercase",
    marginRight: 8,
    letterSpacing: 1,
  },
  title: { margin: "8px 0 0", fontWeight: 900, fontSize: "clamp(18px,2vw,28px)" },
  nav: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" },
  navLink: { textDecoration: "none", color: "#334155", fontWeight: 800 },
  callButton: {
    textDecoration: "none",
    color: "white",
    fontWeight: 900,
    padding: "14px 22px",
    borderRadius: 999,
    background: "linear-gradient(90deg,#ef4444,#f97316)",
    boxShadow: "0 12px 30px rgba(239,68,68,0.35)",
    display: "inline-block",
  },
  hero: { background: "linear-gradient(135deg,#f8fafc 0%,#ffffff 40%,#dbeafe 100%)" },
  heroInner: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "80px 22px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
    gap: 40,
    alignItems: "center",
  },
  heroTitle: {
    fontSize: "clamp(42px,7vw,78px)",
    lineHeight: 0.95,
    fontWeight: 950,
    letterSpacing: -2,
    margin: "20px 0",
  },
  heroText: { fontSize: 19, lineHeight: 1.7, color: "#475569" },
  heroImage: { borderRadius: 34, overflow: "hidden", boxShadow: "0 30px 80px rgba(15,23,42,0.18)" },
  image: { width: "100%", display: "block", height: 560, objectFit: "cover" },
  section: { maxWidth: 1200, margin: "0 auto", padding: "80px 22px" },
  label: { color: "#dc2626", textTransform: "uppercase", fontWeight: 900, letterSpacing: 1.5, fontSize: 13 },
  sectionTitle: { fontSize: "clamp(32px,5vw,54px)", lineHeight: 1.05, fontWeight: 950, margin: "12px 0 18px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 18, marginTop: 32 },
  statCard: { background: "white", border: "1px solid #e5e7eb", borderRadius: 24, padding: 24, boxShadow: "0 16px 45px rgba(0,0,0,0.06)" },
  serviceGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 22, marginTop: 40 },
  serviceCard: { borderRadius: 28, overflow: "hidden", background: "white", border: "1px solid #e5e7eb", boxShadow: "0 18px 60px rgba(0,0,0,0.08)" },
  serviceImage: { width: "100%", height: 220, objectFit: "cover" },
  serviceContent: { padding: 22 },
  highlightBox: { background: "linear-gradient(135deg,#020617,#111827,#1e3a8a)", color: "white", borderRadius: 34, padding: 34, boxShadow: "0 25px 75px rgba(2,6,23,0.28)" },
  twoCol: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 28, alignItems: "center" },
  cta: { maxWidth: 1200, margin: "70px auto", padding: "55px 32px", borderRadius: 34, color: "white", background: "linear-gradient(120deg,#2563eb,#7c3aed,#ec4899)", boxShadow: "0 25px 90px rgba(124,58,237,0.32)" },
  footer: { background: "#020617", color: "#cbd5e1", textAlign: "center", padding: "35px 22px", marginTop: 70 },
  hiddenSeo: { position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" },
};

export default function App() {
  useEffect(() => {
    document.title = "Aussie Mobile Tyres | Mobile Tyre Fitting, Battery Replacement & Jump Starts Melbourne";

    const description = "Aussie Mobile Tyres provides mobile tyre fitting, puncture repair, roadside tyre assistance, mobile battery replacement and jump start service across South East Melbourne.";
    const keywords = seoKeywords.join(", ");

    const setMeta = (name, content) => {
      let tag = document.querySelector(`meta[name=\"${name}\"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("keywords", keywords);
    setMeta("robots", "index, follow");

    const jsonLd = document.createElement("script");
    jsonLd.type = "application/ld+json";
    jsonLd.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Aussie Mobile Tyres",
      url: "https://aussiemobiletyres.com.au",
      telephone: "0422622223",
      areaServed: "South East Melbourne",
      description,
      serviceType: [
        "Mobile tyre fitting",
        "Puncture repair",
        "Roadside tyre assistance",
        "Mobile battery replacement",
        "Jump start service",
        "Battery testing",
        "Wheel balancing onsite"
      ]
    });
    document.head.appendChild(jsonLd);

    return () => {
      if (jsonLd.parentNode) jsonLd.parentNode.removeChild(jsonLd);
    };
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.hiddenSeo} aria-hidden="true">
        <h2>Mobile Tyre Fitting, Battery Replacement and Jump Start Service in South East Melbourne</h2>
        <p>{seoKeywords.join(". ")}</p>
        <p>
          Aussie Mobile Tyres offers mobile tyre fitting, mobile puncture repair, new tyre replacement, roadside tyre assistance, flat tyre repair, mobile battery replacement, battery testing, flat battery help, dead battery assistance and jump start services across South East Melbourne. We come to your home, workplace or roadside location by appointment.
        </p>
      </div>

      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logoWrap}>
            <div style={styles.logo}>A</div>
            <div>
              <span style={styles.pill}>Aussie Mobile Tyres</span>
              <span style={styles.pill}>Mobile Service Only</span>
              <h1 style={styles.title}>Mobile Tyres, Batteries and Jump Starts</h1>
            </div>
          </div>
          <nav style={styles.nav}>
            <a href="#services" style={styles.navLink}>Services</a>
            <a href="#why" style={styles.navLink}>Why Us</a>
            <a href="tel:0422622223" style={styles.callButton}>☎ Call Now</a>
          </nav>
        </div>
      </header>

      <main>
        <section style={styles.hero}>
          <div style={styles.heroInner}>
            <div>
              <span style={styles.pill}>Fully Mobile Onsite Service Across South East Melbourne</span>
              <h2 style={styles.heroTitle}>Mobile Tyre Fitting, Battery Replacement and Jump Start Service</h2>
              <p style={styles.heroText}>
                Aussie Mobile Tyres comes directly to your home, workplace or roadside location for new tyres, puncture repairs, mobile battery replacement, flat battery help and emergency jump start services. No workshop visit, no towing and no waiting room.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 30 }}>
                <a href="tel:0422622223" style={styles.callButton}>Call 0422 622 223</a>
                <a href="https://aussiemobiletyres.com.au" style={{ ...styles.callButton, background: "white", color: "#111827", border: "1px solid #d1d5db", boxShadow: "0 8px 25px rgba(0,0,0,0.08)" }}>Visit Main Website</a>
              </div>
            </div>
            <div style={styles.heroImage}>
              <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80" alt="Mobile tyre service" style={styles.image} />
            </div>
          </div>
        </section>

        <section id="why" style={styles.section}>
          <p style={styles.label}>Why Choose Aussie Mobile Tyres</p>
          <h2 style={styles.sectionTitle}>Fast, Convenient and Professional Roadside Help</h2>
          <p style={{ fontSize: 18, lineHeight: 1.8, color: "#475569", maxWidth: 950 }}>
            Our fully equipped mobile vans provide tyre fitting, puncture repairs, battery testing, battery replacement and jump start services at your location. We help drivers avoid towing costs, workshop delays and unnecessary waiting time.
          </p>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}><h3>🚐 We Come To You</h3><p>Home, workplace and roadside service by appointment.</p></div>
            <div style={styles.statCard}><h3>⚡ Fast Response</h3><p>Same day assistance available when scheduling allows.</p></div>
            <div style={styles.statCard}><h3>🔧 Fully Equipped</h3><p>Tyre fitting, balancing, repairs, batteries and jump starts.</p></div>
            <div style={styles.statCard}><h3>✅ Trusted Service</h3><p>Honest advice, professional workmanship and quality brands.</p></div>
          </div>
        </section>

        <section id="services" style={{ background: "#f8fafc" }}>
          <div style={styles.section}>
            <p style={styles.label}>Our Services</p>
            <h2 style={styles.sectionTitle}>Mobile Tyre and Battery Services</h2>
            <div style={styles.serviceGrid}>
              {serviceImages.map((service) => (
                <div key={service.title} style={styles.serviceCard}>
                  <img src={service.image} alt={service.alt} style={styles.serviceImage} />
                  <div style={styles.serviceContent}>
                    <h3 style={{ margin: "0 0 10px", fontSize: 24, fontWeight: 900 }}>{service.title}</h3>
                    <p style={{ color: "#475569", lineHeight: 1.7 }}>{service.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <div style={styles.twoCol}>
            <div>
              <p style={styles.label}>Mobile Service Only</p>
              <h2 style={styles.sectionTitle}>No Store Visit Required</h2>
              <p style={{ fontSize: 18, lineHeight: 1.8, color: "#475569" }}>
                Aussie Mobile Tyres is a fully mobile onsite service. We do not operate as a customer walk-in tyre shop. Our technicians travel to your location by appointment and complete the service onsite.
              </p>
            </div>
            <div style={styles.highlightBox}>
              <h2
  style={{
    marginTop: 0,
    marginBottom: 25,
    fontSize: 38,
    fontWeight: 900,
    color: "#ffffff",
    textAlign: "center",
    letterSpacing: "-1px",
    textShadow: "0 4px 20px rgba(0,0,0,0.45)"
  }}
>
  Services We Provide
</h2>
              {services.map((service) => (
                <p key={service} style={{ margin: "10px 0", fontWeight: 800 }}>✅ {service}</p>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" style={styles.cta}>
          <h2 style={{ ...styles.sectionTitle, color: "white" }}>Need Tyres, Battery Replacement or a Jump Start?</h2>
          <p style={{ fontSize: 19, lineHeight: 1.7, maxWidth: 900 }}>
            Call Aussie Mobile Tyres for mobile tyre fitting, puncture repair, roadside tyre assistance, mobile battery replacement, dead battery help and emergency jump start service across South East Melbourne.
          </p>
          <a style={{ ...styles.callButton, background: "white", color: "#7c3aed", marginTop: 12 }} href="tel:0422622223">☎ 0422 622 223</a>
        </section>
      </main>

      <footer style={styles.footer}>
        <p>© Aussie Mobile Tyres | Mobile Tyre Fitting, Battery Replacement and Jump Start Services</p>
        <p>South East Melbourne Mobile Roadside Assistance</p>
      </footer>
    </div>
  );
}
