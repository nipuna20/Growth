import React from 'react';
import '../styles.css';

// Pricing page for the Growxth site. Presents three subscription
// plans—Starter, Growth and Scale—then answers common questions. A
// handleSubscribe() helper delegates checkout session creation to a
// back‑end endpoint. Buttons apply the existing cta-button styling
// defined in styles.css, so the page matches the dark aesthetic of
// the rest of the site.
export default function Prices() {
  // Stripe price identifiers (replace with your actual values from the
  // Stripe dashboard when configuring your back end). These values
  // illustrate how the handleSubscribe() function is used.
  const PRICE_STARTER = 'price_1SuqpeEb9sSbKbh7qVVU7cni';
  const PRICE_GROWTH  = 'price_1SuqqQEb9sSbKbh7niZbORgq';
  const PRICE_SCALE   = 'price_1Suqr1Eb9sSbKbh7jE4QgDhQ';

  // Frequently asked questions for display below the pricing table.
  const faqs = [
    {
      q: 'How many designs are included with the Starter plan?',
      a: 'The Starter plan provides up to three design deliverables per month along with a brand audit and basic analytics.',
    },
    {
      q: 'Can I cancel or upgrade my plan at any time?',
      a: 'Yes, you’re free to cancel or upgrade whenever you need. Your subscription remains active until the end of the billing cycle.',
    },
    {
      q: 'Do you offer custom enterprise plans?',
      a: 'Absolutely. If none of our listed plans fit your needs, reach out and we’ll customise a package tailored to your business.',
    },
    {
      q: 'Are payments secure?',
      a: 'All transactions are processed securely by Stripe, ensuring your payment details are protected.',
    },
  ];

  // Generic handler to start a checkout session. Sends a POST
  // request to the back end (expected at http://localhost:4242) with
  // the chosen priceId. On success, the user is redirected to
  // Stripe’s hosted Checkout page. Errors are surfaced via alert.
  async function handleSubscribe(priceId) {
    try {
      const response = await fetch('http://localhost:4242/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ priceId }),
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Failed to create checkout session.');
      }
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <>
      {/* Navigation bar shared across all pages */}
      
      <main>
        {/* Hero section */}
        <section className="hero-section" style={{ paddingTop: '200px' }}>
          <h1 className="hero-heading">
            Pricing & <span className="script">Plans</span>
          </h1>
          <p className="hero-tagline">
            Choose the subscription that fits your needs and start growing.
          </p>
        </section>
        {/* Pricing cards */}
        <section className="pricing-section">
          <span className="section-label">Plans</span>
          <h2>Flexible Pricing</h2>
          <div className="pricing-cards">
            {/* Starter Plan */}
            <div className="pricing-card">
              <h3>Starter</h3>
              <p className="price">$99/mo</p>
              <ul>
                <li>Brand audit included</li>
                <li>3 design deliverables per month</li>
                <li>Basic marketing analytics</li>
              </ul>
              <button
                className="cta-button"
                onClick={() => handleSubscribe(PRICE_STARTER)}
                style={{ marginTop: '16px' }}
              >
                Subscribe
              </button>
            </div>
            {/* Growth Plan (highlighted) */}
            <div className="pricing-card pro">
              <h3>Growth</h3>
              <p className="price">$199/mo</p>
              <ul>
                <li>Everything in Starter</li>
                <li>Unlimited design iterations</li>
                <li>Monthly performance reports</li>
              </ul>
              <button
                className="cta-button"
                onClick={() => handleSubscribe(PRICE_GROWTH)}
                style={{ marginTop: '16px' }}
              >
                Subscribe
              </button>
            </div>
            {/* Scale Plan */}
            <div className="pricing-card">
              <h3>Scale</h3>
              <p className="price">$499/mo</p>
              <ul>
                <li>Everything in Growth</li>
                <li>Dedicated account manager</li>
                <li>Comprehensive ad management</li>
              </ul>
              <button
                className="cta-button"
                onClick={() => handleSubscribe(PRICE_SCALE)}
                style={{ marginTop: '16px' }}
              >
                Subscribe
              </button>
            </div>
          </div>
          {/* Payment note */}
          <p style={{ marginTop: '24px', opacity: 0.8, fontSize: '14px' }}>
            Payments are processed securely by Stripe. All prices are in USD.
          </p>
        </section>
        {/* FAQ Section */}
        <section className="features-section">
          <span className="section-label">FAQ</span>
          <h2>Frequently Asked Questions</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto', marginTop: '32px' }}>
            {faqs.map((item, index) => (
              <div
                key={index}
                style={{
                  marginBottom: '24px',
                  padding: '24px',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '30px',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <h4 style={{ marginBottom: '8px', fontSize: '20px', color: '#fff' }}>
                  {item.q}
                </h4>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px' }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
        {/* Final call to action */}
        <section className="cta-final">
          <span className="section-label">Get started</span>
          <h2>Ready to Subscribe?</h2>
          <p>
            Join thousands of businesses already elevating their brands with
            Growxth. Pick your plan and let our team take care of the rest.
          </p>
          <a href="#" className="cta-button">
            See Pricing
          </a>
        </section>
      </main>
      {/* Footer */}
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
