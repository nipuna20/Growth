import React, { useState } from 'react';
import '../styles.css';


// Portfolio page showcasing client projects in a polished layout. A
// category filter allows visitors to browse designs, paid ads and
// social media branding work. The dark theme and typography match
// the rest of the Growxth site, and the page reuses existing
// components such as the navigation bar and footer for consistency.
export default function Portfolio() {
  // Categories available for filtering. 'All' shows every project.
  const categories = ['All', 'Designs', 'Paid Ads', 'Social Media Branding'];
  const [selected, setSelected] = useState('All');
  // Sample projects. Each includes a title, a brief description,
  // a category label matching one of the categories above, and an
  // image path. Adjust or extend this array to include your own
  // portfolio work.
  const projects = [
    {
      title: 'Brand Identity Refresh',
      description: 'A bold new look for a fintech startup.',
      category: 'Designs',
      image: '/images/ticker1.jpg',
    },
    {
      title: 'UX Redesign',
      description: 'Simplifying complex workflows with intuitive design.',
      category: 'Designs',
      image: '/images/ticker2.jpg',
    },
    {
      title: 'Performance Ads',
      description: 'Targeted advertising that drove a 4x ROAS.',
      category: 'Paid Ads',
      image: '/images/ticker3.jpg',
    },
    {
      title: 'Video Campaign',
      description: 'Engaging stories that captivated millions of viewers.',
      category: 'Paid Ads',
      image: '/images/ticker4.jpg',
    },
    {
      title: 'Social Rebrand',
      description: 'Cohesive visuals across all platforms.',
      category: 'Social Media Branding',
      image: '/images/ticker1.jpg',
    },
    {
      title: 'Community Engagement',
      description: 'Building conversations and driving loyalty.',
      category: 'Social Media Branding',
      image: '/images/ticker2.jpg',
    },
  ];
  // Filter projects based on the selected category.
  const filtered =
    selected === 'All'
      ? projects
      : projects.filter((proj) => proj.category === selected);
  return (
    <>
       
      <main>
        {/* Hero section with call‑out and tagline */}
        <section className="hero-section" style={{ paddingTop: '200px' }}>
          <h1 className="hero-heading">
            Our <span className="script">Work</span>
          </h1>
          <p className="hero-tagline">
            Discover projects that blend creativity with performance.
          </p>
        </section>
        {/* Filter and project grid */}
        <section className="features-section" id="portfolio">
          <span className="section-label">Filter</span>
          <h2>Browse Projects by Category</h2>
          <div
            className="filter-buttons"
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              marginBottom: '32px',
              flexWrap: 'wrap',
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelected(cat)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '30px',
                  border: 'none',
                  cursor: 'pointer',
                  background:
                    selected === cat
                      ? 'linear-gradient(90deg, #7caeff, #559aff)'
                      : 'rgba(255, 255, 255, 0.05)',
                  color: '#fff',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="gallery-grid">
            {filtered.map((proj, index) => (
              <div key={index} className="portfolio-card">
                <img src={proj.image} alt={proj.title} />
                <h4
                  style={{
                    marginTop: '12px',
                    fontSize: '18px',
                    color: '#ffffff',
                  }}
                >
                  {proj.title}
                </h4>
                <p
                  style={{
                    color: 'rgba(255, 255, 255, 0.6)',
                    fontSize: '14px',
                  }}
                >
                  {proj.category}
                </p>
                <p
                  style={{
                    color: 'rgba(255, 255, 255, 0.6)',
                    fontSize: '14px',
                    marginTop: '4px',
                  }}
                >
                  {proj.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      {/* Reusable site footer */}
     
    </>
  );
}
