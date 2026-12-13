import { useEffect, useState } from 'react';

export default function OfferPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  function bookNow(e) {
    e.preventDefault();
    setOpen(false);
    document.body.style.overflow = '';
    const card = document.getElementById('quote');
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.getElementById('n')?.focus({ preventScroll: true }), 450);
  }

  if (!open) return null;

  return (
    <div className="popup-backdrop" onClick={() => setOpen(false)}>
      <div
        className="popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="popup-close" aria-label="Close offer" onClick={() => setOpen(false)}>
          ×
        </button>
        <span className="offer-badge">5% off</span>
        <h2 id="offer-title">Save 5% on your dream home</h2>
        <p>
          Book now and get 5% off on current prices for kitchens, wardrobes, TV units and all
          other interiors.
        </p>
        <a className="btn popup-btn" href="#quote" onClick={bookNow}>
          Book now
        </a>
        <p className="popup-note">Offer applies to confirmed bookings.</p>
      </div>
    </div>
  );
}
