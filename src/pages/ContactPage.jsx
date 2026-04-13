// src/pages/ContactPage.jsx
import { useState } from 'react';

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', message: '' });
    setSubmitted(false);
  };

  return (
    <main className="page-wrapper">
      <header className="page-header">
        <h1 className="page-header__title">Contact Us</h1>
        <p className="page-header__subtitle">
          Have a question or want to contribute? Drop us a message!
        </p>
      </header>

      <div className="contact-card">
        {submitted ? (
          <div className="contact-success">
            <div className="contact-success__icon">✅</div>
            <h2 className="contact-success__title">Message Received!</h2>
            <p className="contact-success__text">
              Thanks, <strong>{form.name}</strong>! We'll get back to you at{' '}
              <strong>{form.email}</strong> as soon as possible.
            </p>
            <button className="contact-success__btn" onClick={handleReset}>
              Send Another Message
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="contact-form__input"
                placeholder="Jane Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="contact-form__input"
                placeholder="jane@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="contact-form__textarea"
                placeholder="Tell us what's on your mind…"
                rows={6}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-form__submit"
              disabled={!form.name.trim() || !form.email.trim() || !form.message.trim()}
            >
              📨 Send Message
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default ContactPage;