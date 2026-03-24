import React from 'react';
import '../styles.css';

// Comprehensive About page for Growxth.
// Introduces the company, details philosophy and services, explains the process,
// and highlights why clients trust Growxth.
export default function About() {
  return (
    <>
     
      <main>
        {/* Intro / Hero */}
        <section className="hero-section" style={{ paddingTop: '200px' }}>
          <h1 className="hero-heading">
            About <span className="script">Growxth</span>
          </h1>
          <p className="hero-tagline">
            Design‑led. Performance‑driven. Results you can trust.
          </p>
          <p className="hero-tagline" style={{ maxWidth: '720px' }}>
            Social media experiences that don’t just look good, they convert. Designs have
            reached millions of people worldwide, and campaigns have generated over $20M
            in revenue from $250k+ ad budgets. From startups to SMEs, creative branding,
            feed‑first design and performance marketing help businesses scale globally.
          </p>
        </section>

        {/* Our Philosophy */}
        <section className="features-section">
          <span className="section-label">Our Philosophy</span>
          <h2>More Than Content, It’s Growth</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
              <li style={{ marginBottom: '16px' }}>
                <strong>Design first</strong> – a strong visual identity builds credibility.
              </li>
              <li style={{ marginBottom: '16px' }}>
                <strong>Performance always</strong> – every post, story and ad drives measurable results.
              </li>
              <li style={{ marginBottom: '16px' }}>
                <strong>Data‑driven</strong> – analytics guide decisions, optimising campaigns in real time.
              </li>
              <li style={{ marginBottom: '16px' }}>
                <strong>Global thinking, local understanding</strong> – strategies that work across markets while
                respecting local nuances.
              </li>
            </ul>
            <p className="hero-tagline" style={{ marginTop: '24px' }}>
              Not just posting—building brands, attracting audiences and converting attention into revenue.
            </p>
          </div>
        </section>

        {/* Our Services */}
        <section className="features-section">
          <span className="section-label">Our Services</span>
          <h2>What We Do</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Social Media Branding</h3>
              <p>
                Brands that stand out and are instantly recognisable. From crafting a brand identity to
                defining colours, fonts and visual language, and developing a tone of voice, the brand
                communicates consistently across every social platform—building trust, credibility and
                long‑term recognition.
              </p>
            </div>
            <div className="feature-card">
              <h3>Feed‑First Social Design</h3>
              <p>
                The social feed is the brand’s first impression. Holistic feeds ensure every visitor
                experiences a cohesive, scroll‑stopping profile. Aligned visuals, messaging and content
                flow turn casual scrolling into meaningful engagement.
              </p>
            </div>
            <div className="feature-card">
              <h3>Social Media Management</h3>
              <p>
                Day‑to‑day social media is handled seamlessly. Content calendars, scheduling, caption
                writing and platform optimisation keep channels active, consistent and relevant.
              </p>
            </div>
            <div className="feature-card">
              <h3>Community Management</h3>
              <p>
                Engagement drives growth. Comments, messages and audience interactions are actively
                managed, fostering meaningful connections. Prompt, professional responses build trust
                and maintain strong communities.
              </p>
            </div>
            <div className="feature-card">
              <h3>Paid Ads for Socials</h3>
              <p>
                Campaigns deliver measurable results. From lead generation and sales to business
                enquiries, campaigns are planned, executed and optimised across Meta, TikTok and
                LinkedIn—maximising ROI and scaling business efficiently.
              </p>
            </div>
            <div className="feature-card">
              <h3>Advanced Analytics & Optimisation</h3>
              <p>
                Data drives smarter decisions. 360° performance tracking measures engagement,
                conversions and ROI. Analysis highlights what works and what doesn’t, ensuring every
                post, ad or story contributes to business goals.
              </p>
            </div>
            <div className="feature-card">
              <h3>Sales & Marketing Process Optimisation</h3>
              <p>
                Traffic alone isn’t enough. The entire customer journey—from first click to enquiry or
                sale—is optimised. Touchpoints are refined to maximise conversion rates and align
                social campaigns with sales processes.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="features-section">
          <span className="section-label">Process</span>
          <h2>How It Works</h2>
          <div className="steps-container" style={{ gap: '32px' }}>
            <div className="step" style={{ flexDirection: 'column' }}>
              <div className="step-content">
                <h3>1. Discovery & Strategy</h3>
                <p>
                  Understand your business, goals and audience to craft a tailored social media strategy.
                </p>
              </div>
            </div>
            <div className="step" style={{ flexDirection: 'column' }}>
              <div className="step-content">
                <h3>2. Branding & Design</h3>
                <p>
                  Build brand identity, visual language and feed‑first designs for maximum impact.
                </p>
              </div>
            </div>
            <div className="step" style={{ flexDirection: 'column' }}>
              <div className="step-content">
                <h3>3. Content & Campaign Execution</h3>
                <p>
                  Manage social media posts, stories and paid campaigns across platforms.
                </p>
              </div>
            </div>
            <div className="step" style={{ flexDirection: 'column' }}>
              <div className="step-content">
                <h3>4. Engagement & Community</h3>
                <p>
                  Active community management ensures meaningful audience interactions.
                </p>
              </div>
            </div>
            <div className="step" style={{ flexDirection: 'column' }}>
              <div className="step-content">
                <h3>5. Analysis & Optimisation</h3>
                <p>
                  Track performance, optimise campaigns and refine the sales funnel to maximise ROI.
                </p>
              </div>
            </div>
            <div className="step" style={{ flexDirection: 'column' }}>
              <div className="step-content">
                <h3>6. Growth & Scaling</h3>
                <p>
                  Continuous improvements scale social media impact globally.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Growxth */}
        <section className="features-section">
          <span className="section-label">Why Growxth</span>
          <h2>Built for startups. Trusted by growing businesses.</h2>
          <ul style={{ listStyle: 'none', paddingLeft: 0, maxWidth: '800px', margin: '0 auto' }}>
            <li style={{ marginBottom: '16px' }}>• Design that makes brands look premium and credible</li>
            <li style={{ marginBottom: '16px' }}>• Strategies aligned to business goals, not vanity metrics</li>
            <li style={{ marginBottom: '16px' }}>• Clear communication, fast execution, no agency drama</li>
            <li style={{ marginBottom: '16px' }}>• Global experience with local market understanding</li>
            <li style={{ marginBottom: '16px' }}>• Performance‑focused from day one</li>
          </ul>
        </section>

        {/* CTA / Next Steps */}
        <section className="cta-final">
          <span className="section-label">Next Steps</span>
          <h2>Ready to Get Started?</h2>
          <p>
            Whether you're a startup or a growing business, we'd love to help you elevate your
            brand and accelerate your growth. Check out our portfolio to see what we've done
            or head over to our pricing page to choose a plan.
          </p>
          <a href="/portfolio" className="cta-button" style={{ marginRight: '16px' }}>
            View Portfolio
          </a>
          <a href="/prices" className="cta-button">
            See Pricing
          </a>
        </section>
      </main>

      <footer>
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
            <p>(123) 456‑7890</p>
            <p>info@example.com</p>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        <p className="footer-brand">ArtifyAI © 2026 ArtifyAI Builders</p>
      </footer>
    </>
  );
}
