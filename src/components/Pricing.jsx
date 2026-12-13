const DISCOUNT = 0.05;

const rates = [
  { item: 'TV unit', price: 950 },
  { item: 'Kitchen – normal laminate', price: 1350 },
  { item: 'Kitchen – acrylic laminate', price: 1650 },
  { item: 'Kitchen loft / overhead unit', price: 1100 },
  { item: 'Room wardrobes', price: 1100 },
  { item: 'Pooja unit', price: 1350 },
];

const materialGroups = [
  { title: 'Plywood', items: ['Sainik', 'Lennon', 'Century', 'Maxima'] },
  { title: 'Hardware', items: ['Hettich', 'Ebco', 'Haffele'] },
  { title: 'Laminates', items: ['Pebble Decor', 'Vigro', 'Century', 'Times of'] },
];

const inr = (value) => `₹${value.toLocaleString('en-IN')}`;

export default function Pricing() {
  return (
    <section id="rates">
      <div className="wrap">
        <div className="head">
          <span className="offer-badge">5% off opening offer</span>
          <h2>Clear rates, no surprises</h2>
          <p>
            Opening offer: get 5% off on our current prices with trusted materials. Your final
            quote is fixed after we measure your home. You can also work with materials of your
            choice.
          </p>
        </div>
        <table className="rates">
          <thead>
            <tr>
              <th scope="col">Work</th>
              <th scope="col">Current price / sq ft</th>
              <th scope="col">Offer price / sq ft</th>
            </tr>
          </thead>
          <tbody>
            {rates.map((row) => (
              <tr key={row.item}>
                <td>{row.item}</td>
                <td className="price-old">{inr(row.price)}</td>
                <td className="price-new">{inr(Math.round(row.price * (1 - DISCOUNT)))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="rates-note">
          Offer prices include 5% off current rates and are indicative. Final offer price is
          confirmed in writing before work begins.
        </p>
        <div className="brands">
          {materialGroups.map((group) => (
            <div className="brand" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.items.join(' · ')}</p>
            </div>
          ))}
        </div>
        <p className="materials-note">
          <b>Your choice, our work:</b> we can do your selected materials and brands too. Just
          tell us what you have in mind and we will include it in your offer price.
        </p>
      </div>
    </section>
  );
}
