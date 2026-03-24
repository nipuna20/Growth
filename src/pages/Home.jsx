import React, { useState } from "react";
import "../styles.css";

// Images used in the hero ticker
const tickerImages = [
  "/images/software1.jpg",
  "/images/software2.jpg",
  "/images/software5.jpg",
  "/images/software4.png",
];

// Client logos
const logoImages = [
  "/images/logo1.svg",
  "/images/logo2.svg",
  "/images/logo3.svg",
  "/images/logo4.svg",
  "/images/logo1.svg",
  "/images/logo2.svg",
];

// Gallery images
const galleryImages = [
  "/images/software1.jpg",
  "/images/software2.jpg",
  "/images/software6.jpg",
  "/images/software4.png",
  "/images/software1.jpg",
  "/images/software2.jpg",
  "/images/software5.jpg",
  "/images/software4.png",
];

export default function Home() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const features = [
    {
      title: "Social Media Branding",
      description:
        "Brand identity, visuals, and voice built for consistency and credibility.",
    },
    {
      title: "Feed-First Social Design",
      description:
        "Cohesive, scroll-stopping feeds that make profiles instantly attractive.",
    },
    {
      title: "Social Media Management",
      description:
        "Content planning, captions, scheduling, and platform optimisation.",
    },
    {
      title: "Community Management",
      description:
        "Comment and message management to build trust and engagement.",
    },
    {
      title: "Paid Ads for Socials",
      description:
        "Targeted campaigns designed to drive leads, sales, and enquiries.",
    },
    {
      title: "Advanced Analytics",
      description:
        "Clear performance insights with actionable recommendations.",
    },
    {
      title: "Sales & Marketing Process Optimisation",
      description: "Smarter funnels that turn attention into revenue.",
    },
  ];

  const toggleFeature = (index) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <main>
        {/* Hero Section */}
        <section className="hero-section" id="hero">
          <h1 className="hero-heading">
            <span className="hero-text">
              <span>Y</span>
              <span>o</span>
              <span>u</span>
              <span>r</span>
              <span>&nbsp;</span>

              <span>c</span>
              <span>o</span>
              <span>m</span>
              <span>p</span>
              <span>l</span>
              <span>e</span>
              <span>t</span>
              <span>e</span>
              <span>&nbsp;</span>

              <span className="one-line">S</span>
              <span className="one-line">o</span>
              <span className="one-line">c</span>
              <span className="one-line">i</span>
              <span className="one-line">a</span>
              <span className="one-line">l</span>
              <span>&nbsp;</span>

              <span className="one-line">M</span>
              <span className="one-line">e</span>
              <span className="one-line">d</span>
              <span className="one-line">i</span>
              <span className="one-line">a</span>
              <span>&nbsp;</span>

              <span className="one-line">T</span>
              <span className="one-line">e</span>
              <span className="one-line">a</span>
              <span className="one-line">m</span>
              <span>&nbsp;</span>

              <span>i</span>
              <span>n</span>
            </span>

            <br />

            <span className="script">
              <span>O</span>
              <span>n</span>
              <span>e</span>
              <span> </span>
              <span>S</span>
              <span>u</span>
              <span>b</span>
              <span>s</span>
              <span>c</span>
              <span>r</span>
              <span>i</span>
              <span>p</span>
              <span>t</span>
              <span>i</span>
              <span>o</span>
              <span>n</span>
            </span>
          </h1>

          <p className="hero-subheadline">
            20 x cost effective than your in house team
          </p>

          <div className="hero-cta-container">
            <a href="/prices" className="cta-button">
              Subscribe
            </a>
            <a href="https://wa.me/" className="cta-secondary">
              Speak to a Growxth Expert → Whatsapp
            </a>
          </div>

          <div className="hero-ticker">
            <div className="ticker-track">
              {tickerImages.concat(tickerImages).map((src, index) => (
                <div key={index} className="ticker-item">
                  <img src={src} alt={`Hero ticker ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>

          <img
            src="/images/hero-phone.png"
            alt="Mobile App"
            className="hero-phone"
          />
        </section>

        {/* Companies Section */}
        <section className="companies-section">
          <h2>Trusted by ambitious brands across industries</h2>
          <div className="companies-row">
            {logoImages.map((src, index) => (
              <img key={index} src={src} alt={`Logo ${index + 1}`} />
            ))}
          </div>
        </section>

        {/* Proof Section */}
        <section className="proof-section" id="proof">
          <h2>Built for growth. Backed by experience.</h2>
          <div className="proof-stats">
            <div className="proof-item">
              <h3>150+</h3>
              <p>projects delivered</p>
            </div>
            <div className="proof-item">
              <h3>40+</h3>
              <p>brands scaled</p>
            </div>
            <div className="proof-item">
              <h3>Global</h3>
              <p>clients across UK, USA, Australia &amp; Middle East</p>
            </div>
            <div className="proof-item">
              <h3>Specialists</h3>
              <p>Meta, TikTok &amp; LinkedIn specialists</p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section" id="offers">
          <span className="section-label">What We Offer</span>
          <h2>Everything your social media needs under one roof.</h2>

          <div className="features-grid">
  {features.map((feature, index) => {
    const isOpen = expandedIndex === index;

    return (
      <div
        key={index}
        className={`feature-card ${isOpen ? "open" : ""}`}
      >
        <div className="feature-header">
          <h3>{feature.title}</h3>
          <button
            type="button"
            className="feature-toggle-btn"
            onClick={() => toggleFeature(index)}
            aria-expanded={isOpen}
            aria-label={
              isOpen ? "Close feature details" : "Open feature details"
            }
          >
            {isOpen ? "−" : "+"}
          </button>
        </div>

        <div className={`feature-content ${isOpen ? "expanded" : ""}`}>
          <p>{feature.description}</p>
        </div>
      </div>
    );
  })}
</div>
        </section>

        {/* Portfolio Section */}
        <section className="features-section" id="portfolio-preview">
          <span className="section-label">Portfolio</span>
          <h2>Work that speaks for itself.</h2>
          <p className="hero-tagline portfolio-tagline">
            A snapshot of social branding, feed designs, and paid campaigns
            delivered for startups and SMEs.
          </p>

          <div className="gallery-grid loop-grid">
            {[0, 1, 2].map((col) => {
              const items = galleryImages
                .filter((_, i) => i % 3 === col)
                .slice(0, 3);

              const loopItems = [...items, ...items];

              return (
                <div
                  key={col}
                  className={`col-viewport ${col === 2 ? "reverse" : ""}`}
                >
                  <div className="col-track" style={{ "--col": col }}>
                    {loopItems.map((src, idx) => (
                      <div key={`${col}-${idx}`} className="gallery-item">
                        <img
                          src={src}
                          alt={`Portfolio preview ${col}-${idx + 1}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="portfolio-cta-wrap">
            <a href="/portfolio" className="cta-button">
              View Full Portfolio →
            </a>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="features-section" id="benefits">
          <span className="section-label">Benefits</span>
          <h2>Built for startups. Trusted by growing businesses.</h2>
          <ul className="benefits-list">
            <li>20x more cost effective than in-house</li>
            <li>World-Class Social Media Design</li>
            <li>Fast Execution. Full Transparency.</li>
            <li>Performance-Led From Day One</li>
            <li>Global Thinking, Local Market Insight</li>
          </ul>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section" id="testimonials">
          <h2>What our clients say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>
                “Growxth helped us elevate our brand and actually generate
                business from social media. Clean design, strong strategy, and
                measurable results.”
              </p>
              <span className="author">— Client Name, Company</span>
            </div>
            <div className="testimonial-card">
              <p>
                “The feed-first approach completely changed how our profile
                performs. It finally feels premium and intentional.”
              </p>
              <span className="author">— Client Name, Company</span>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="cta-final" id="final-cta">
          <span className="section-label">Subscribe</span>
          <h2>Ready to grow your social media the right way?</h2>
          <p>
            Whether you’re launching, rebranding, or scaling we’ll help you
            build a social presence that works.
          </p>
          <a href="/prices" className="cta-button">
            Subscribe
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/portfolio">Portfolio</a>
            <a href="/prices">Prices</a>
            <a href="/insights">Insights</a>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <p>1234 Main Street, Suite 100</p>
            <p>(123) 456-7890</p>
            <p>info@example.com</p>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>

        <p className="footer-brand">ArtifyAI © 2026 ArtifyAI Builders</p>
      </footer>
    </>
  );
}