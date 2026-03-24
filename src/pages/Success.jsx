import React from 'react';

// Success page displayed after a successful subscription. This
// component corresponds to success.html and presents a thank you
// message along with a button to return to the home page.
export default function Success() {
  return (
    <div>
      <section className="hero" style={{ minHeight: '50vh', paddingTop: '200px' }}>
        <h1>Thank You!</h1>
        <p>Your subscription is confirmed. We'll be in touch with your onboarding details shortly.</p>
        <a href="/" className="cta-button">Return Home</a>
      </section>
      <footer>
        <p>&copy; 2026 Growxth. All rights reserved.</p>
        <p>Made with ❤️ by the Growxth team.</p>
      </footer>
    </div>
  );
}