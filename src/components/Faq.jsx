const faqs = [
  {
    q: 'How much will my whole home cost?',
    a: 'It depends on the size of your home and the things you pick. Tell us what you can spend and we will plan within it.',
  },
  {
    q: 'Is the first meeting really free?',
    a: 'Yes. The talk, the plan and the price are free. You do not have to go ahead.',
  },
  {
    q: 'How long does it take?',
    a: 'Most homes are ready in about 45 days after you approve the plan. Big villas may take more time.',
  },
  {
    q: 'Do you work outside Bangalore?',
    a: 'We mostly work in Bangalore and nearby places. Write to us and we will tell you if we can come to you.',
  },
  {
    q: 'What warranty will I get?',
    a: 'Materials and fittings come with a written warranty. You will see the full details in your price paper.',
  },
];

export default function Faq() {
  return (
    <section id="faq" style={{ background: 'var(--surface)' }}>
      <div className="wrap" style={{ maxWidth: 780 }}>
        <div className="head">
          <h2>Common questions</h2>
        </div>
        {faqs.map((faq) => (
          <details key={faq.q}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
