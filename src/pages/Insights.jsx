import React from 'react';

// Insights page showing the latest blog articles. This component mirrors
// the static insights.html page and displays a simple grid of blog
// cards with titles, descriptions and a placeholder link.
export default function Insights() {
  return (
    <div>
      <section className="hero" style={{ minHeight: '50vh', paddingTop: '200px' }}>
        <h1>Insights &amp; News</h1>
        <p>Tips, trends and analysis at the intersection of design and performance.</p>
      </section>
      <section>
        <h2>Latest Articles</h2>
        <div className="blog-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          <div className="blog-card" style={{ background: '#ffffff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <img src="/images/blog1.png" alt="Blog post" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div className="content" style={{ padding: '20px' }}>
              <h4>5 Design Principles for High‑Converting Landing Pages</h4>
              <p>
                Discover how strategic layout, typography and imagery can dramatically
                improve your landing page conversion rates.
              </p>
              <a href="#" style={{ color: '#6366f1' }}>Read more →</a>
            </div>
          </div>
          <div className="blog-card" style={{ background: '#ffffff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <img src="/images/blog2.png" alt="Blog post" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div className="content" style={{ padding: '20px' }}>
              <h4>The Power of Performance Marketing in 2026</h4>
              <p>
                Explore the latest performance marketing tactics and how to use data
                to optimise your advertising spend.
              </p>
              <a href="#" style={{ color: '#6366f1' }}>Read more →</a>
            </div>
          </div>
          <div className="blog-card" style={{ background: '#ffffff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <img src="/images/blog1.png" alt="Blog post" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div className="content" style={{ padding: '20px' }}>
              <h4>Building Strong Brands on Social Media</h4>
              <p>
                Learn how to craft engaging stories and visuals that foster
                authentic connections with your audience.
              </p>
              <a href="#" style={{ color: '#6366f1' }}>Read more →</a>
            </div>
          </div>
        </div>
      </section>
      <footer>
        <p>&copy; 2026 Growxth. All rights reserved.</p>
        <p>Made with ❤️ by the Growxth team.</p>
      </footer>
    </div>
  );
}