import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/header';
import Footer from '../components/footer';
import { useEffect } from 'react';
import { useState } from 'react';

export default function Checkout() {
    let { id } = useParams();
     const [token, setToken] = useState(localStorage.getItem('token') || "");
        let [user, setUser] = useState(null);
    useEffect(() => {
            const storedToken = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');
            
            if (storedToken !== token) {
                setToken(storedToken || "");
            }
            
            if (storedUser) {
                try {
                    setUser(user = JSON.parse(storedUser));
                } catch (e) {
                    console.error("Failed to parse user data", e);
                }
            }
        }, [token]);
    return (
        <div className="checkout-section">
            <Header />

            {
                token&&user?
                <div className="checkout-container">
                <div className="checkout-header">
                    <h1 className="checkout-title">Complete Your Purchase</h1>
                    <p className="checkout-subtitle">Enter your payment details to get started</p>
                </div>

                <div className="checkout-grid">
                    {/* Payment Form */}
                    <div className="checkout-form-container">
                        <div className="checkout-form">
                            <h2 className="form-title">Payment Information</h2>

                            <div className="payment-methods">
                                <div className="payment-method active">
                                    <div className="payment-icon credit-card"></div>
                                    <span>Credit Card</span>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="card-number">Card Number</label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        id="card-number"
                                        placeholder="1234 5678 9012 3456"
                                        className="card-input"
                                    />
                                    <div className="card-icons">
                                        <div className="card-icon visa"></div>
                                        <div className="card-icon mastercard"></div>
                                        <div className="card-icon amex"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="expiry-date">Expiration Date</label>
                                    <input
                                        type="text"
                                        id="expiry-date"
                                        placeholder="MM/YY"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="cvc">Security Code</label>
                                    <div className="input-wrapper">
                                        <input
                                            type="text"
                                            id="cvc"
                                            placeholder="CVC"
                                        />
                                        <span className="info-icon" title="3 digits on back of card">i</span>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="name">Name on Card</label>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="John Smith"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="your@email.com"
                                />
                                <p className="form-note">Receipt will be sent to this address</p>
                            </div>

                            <div className="form-actions">
                                <button className="checkout-button">Complete Payment</button>
                                <Link to="/pricing" className="back-link">← Back to plans</Link>
                            </div>

                            <div className="security-info">
                                <div className="lock-icon"></div>
                                <span>Your payment is secured with 256-bit encryption</span>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    {
                        id == 1 ?
                            <div className="order-summary">
                                <h2 className="summary-title">Order Summary</h2>

                                <div className="plan-selected">
                                    <div className="plan-badge">Pro Plan</div>
                                    <div className="plan-price">$1<span>/hour</span></div>
                                </div>

                                <ul className="summary-features">
                                    <li>✓ All Pro features</li>
                                    <li>✓ Team management</li>
                                    <li>✓ Dedicated account manager</li>
                                    <li>✓ Custom integrations</li>
                                    <li>✓ SLA guarantees</li>
                                </ul>

                                <div className="summary-total">
                                    <div className="total-row">
                                        <span>Subtotal</span>
                                        <span>$1.00</span>
                                    </div>
                                    <div className="total-row">
                                        <span>Tax</span>
                                        <span>$0.10</span>
                                    </div>
                                    <div className="total-row main">
                                        <span>Total</span>
                                        <span>$1.10</span>
                                    </div>
                                </div>

                                <div className="guarantee-banner">
                                    <div className="guarantee-icon"></div>
                                    <div className="guarantee-text">
                                        <strong>30-day money back guarantee</strong>
                                        <span>If you're not satisfied, we'll refund your payment.</span>
                                    </div>
                                </div>
                            </div>
                            :
                            id == 2 ?
                                <div className="order-summary">
                                    <h2 className="summary-title">Order Summary</h2>

                                    <div className="plan-selected">
                                        <div className="plan-badge">Enterprise Plan</div>
                                        <div className="plan-price">$29<span>/month</span></div>
                                    </div>

                                    <ul className="summary-features">
                                        <li>✓ All Pro features</li>
                                        <li>✓ Team management</li>
                                        <li>✓ Dedicated account manager</li>
                                        <li>✓ Custom integrations</li>
                                        <li>✓ SLA guarantees</li>
                                    </ul>

                                    <div className="summary-total">
                                        <div className="total-row">
                                            <span>Subtotal</span>
                                            <span>$29.00</span>
                                        </div>
                                        <div className="total-row">
                                            <span>Tax</span>
                                            <span>$0.10</span>
                                        </div>
                                        <div className="total-row main">
                                            <span>Total</span>
                                            <span>$29.10</span>
                                        </div>
                                    </div>

                                    <div className="guarantee-banner">
                                        <div className="guarantee-icon"></div>
                                        <div className="guarantee-text">
                                            <strong>30-day money back guarantee</strong>
                                            <span>If you're not satisfied, we'll refund your payment.</span>
                                        </div>
                                    </div>
                                </div>
                                : ""
                    }
                </div>
            </div>
            :""
            }

            <Footer />
        </div>
    );
}