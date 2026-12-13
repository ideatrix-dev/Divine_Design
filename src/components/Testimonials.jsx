const quotes = [
  {
    text: 'They finished on the day they promised. The kitchen is just right for how we cook.',
    cite: 'Priya and Arjun, 3 BHK apartment',
  },
  {
    text: 'The 3D pictures helped us choose fast. No pressure and no hidden costs.',
    cite: 'Ramesh K., independent house',
  },
  {
    text: 'Our pooja corner is the most peaceful spot at home. They understood us well.',
    cite: 'Meera S., villa',
  },
];

export default function Testimonials() {
  return (
    <section>
      <div className="wrap">
        <div className="head">
          <h2>What our clients say</h2>
          <p>These are sample reviews. Add real ones before you go live.</p>
        </div>
        <div className="grid3">
          {quotes.map((quote) => (
            <div className="quote" key={quote.cite}>
              <p>{quote.text}</p>
              <cite>{quote.cite}</cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
