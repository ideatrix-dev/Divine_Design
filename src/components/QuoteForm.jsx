import { useState } from 'react';
import { WHATSAPP_NUMBER } from '../data/contact.js';

const homeTypes = ['2 BHK apartment', '3 BHK apartment', '4 BHK or villa', 'Own house'];
const budgets = ['₹5–10 lakh', '₹10–20 lakh', '₹20–40 lakh', 'Above ₹40 lakh'];

export default function QuoteForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [homeType, setHomeType] = useState(homeTypes[0]);
  const [budget, setBudget] = useState(budgets[0]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setError('Enter a 10-digit phone number.');
      return;
    }
    setError('');
    const text = [
      'Hello Divine Design, I would like a free price.',
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Type of home: ${homeType}`,
      `Budget: ${budget}`,
    ].join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener');
  }

  return (
    <div className="card" id="quote">
      {!submitted && (
        <form onSubmit={handleSubmit} noValidate>
          <h2>Get your free price</h2>
          <p className="sub">Fill in a few details. We will call you within one day.</p>
          <label htmlFor="n">Your name</label>
          <input
            id="n"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label htmlFor="p">Mobile number</label>
          <input
            id="p"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <label htmlFor="t">Type of home</label>
          <select id="t" value={homeType} onChange={(e) => setHomeType(e.target.value)}>
            {homeTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
          <label htmlFor="b">How much can you spend?</label>
          <select id="b" value={budget} onChange={(e) => setBudget(e.target.value)}>
            {budgets.map((amount) => (
              <option key={amount}>{amount}</option>
            ))}
          </select>
          <button className="btn" type="submit">
            Send my details
          </button>
          {error && (
            <p role="alert" style={{ color: '#b3261e', fontSize: '.9rem', marginTop: 10 }}>
              {error}
            </p>
          )}
        </form>
      )}
      <div className={`ok${submitted ? ' show' : ''}`} role="status">
        <h3>Thank you</h3>
        <p>We are opening WhatsApp with your details. If it did not open, tap below.</p>
        {whatsappUrl && (
          <p style={{ marginTop: 14 }}>
            <a className="btn" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Open WhatsApp
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
