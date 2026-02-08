import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/header'
import Footer from '../components/footer'

export default function Pricing() {
  return (
   <div className="pricing-section">
      <Header />
      
      <div className="pricing-container">
        <div className="pricing-header">
          <h1 className="pricing-title">Simple, Transparent Pricing</h1>
          <p className="pricing-subtitle">Choose the perfect plan for your needs</p>
        </div>

        <div className="pricing-cards">
          {/* Free Tier */}
          <div className="pricing-card">
            <div className="card-header">
              <h3 className="plan-name">Starter</h3>
              <div className="plan-price">
                <span className="price-amount">$0</span>
                <span className="price-period">/month</span>
              </div>
              <p className="plan-description">Perfect for trying out basic features</p>
            </div>
            <ul className="plan-features">
              <li className="feature-item">✓ Basic tool access</li>
              <li className="feature-item">✓ Limited generations</li>
              <li className="feature-item">✓ Community support</li>
              <li className="feature-item">✗ Advanced features</li>
              <li className="feature-item">✗ Priority support</li>
            </ul>
            <Link to="/" className="pricing-button free">Get Started</Link>
          </div>

          {/* Pro Tier (Featured) */}
          <div className="pricing-card featured">
            <div className="featured-badge">Most Popular</div>
            <div className="card-header">
              <h3 className="plan-name">Pro</h3>
              <div className="plan-price">
                <span className="price-amount">$1</span>
                <span className="price-period">/hour</span>
              </div>
              <p className="plan-description">For professionals needing full access</p>
            </div>
            <ul className="plan-features">
              <li className="feature-item">✓ All Pro features</li>
              <li className="feature-item">✓ Team management</li>
              <li className="feature-item">✓ Dedicated account manager</li>
              <li className="feature-item">✓ Custom integrations</li>
              <li className="feature-item">✓ SLA guarantees</li>
            </ul>
            <Link to="/checkout/1" className="pricing-button">Upgrade Now</Link>
          </div>

          {/* Enterprise Tier */}
          <div className="pricing-card">
            <div className="card-header">
              <h3 className="plan-name">Enterprise</h3>
              <div className="plan-price">
                <span className="price-amount">$29</span>
                <span className="price-period">/month</span>
              </div>
              <p className="plan-description">For teams and large-scale usage</p>
            </div>
            <ul className="plan-features">
              <li className="feature-item">✓ All Pro features</li>
              <li className="feature-item">✓ Team management</li>
              <li className="feature-item">✓ Dedicated account manager</li>
              <li className="feature-item">✓ Custom integrations</li>
              <li className="feature-item">✓ SLA guarantees</li>
            </ul>
            <Link to="/checkout/2" className="pricing-button">Upgrade Now</Link>
          </div>
        </div>

        <div className="pricing-faq">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
           <div className="faq-item">
    <h3>Can I change plans after purchase?</h3>
    <p>No, plan changes are not permitted after purchase. Please choose carefully as subscriptions are non-transferable.</p>
  </div>
            <div className="faq-item">
              <h3>Do you offer monthly billing?</h3>
              <p>Yes! in monthly plan, we charge very less as compared to hourly billing.</p>
            </div>
            <div className="faq-item">
              <h3>Is there a free trial?</h3>
              <p>The Starter plan is free forever. You can access our free tools from <Link to={'/'}>Home</Link>.</p>
            </div>
            <div className="faq-item">
              <h3>What payment methods do you accept?</h3>
              <p>We accept all major credit cards.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
