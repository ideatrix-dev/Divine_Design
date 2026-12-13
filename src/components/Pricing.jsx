const rates = [
  { item: 'TV unit', rate: '₹950' },
  { item: 'Kitchen – normal laminate', rate: '₹1,350' },
  { item: 'Kitchen – acrylic laminate', rate: '₹1,650' },
  { item: 'Kitchen loft / overhead unit', rate: '₹1,100' },
  { item: 'Room wardrobes', rate: '₹1,100' },
  { item: 'Pooja unit', rate: '₹1,350' },
];

const materialGroups = [
  { title: 'Plywood', items: ['Sainik', 'Lennon', 'Century', 'Maxima'] },
  { title: 'Hardware', items: ['Hettich', 'Ebco', 'Haffele'] },
  { title: 'Laminates', items: ['Pebble Decor', 'Vigro', 'Century', 'Times of'] },
];

export default function Pricing() {
  return (
    <section id="rates">
      <div className="wrap">
        <div className="head">
          <span className="offer-badge">Special offer price</span>
          <h2>Clear rates, no surprises</h2>
          <p>
            Special offer prices on all our work with trusted materials. Your final quote is
            fixed after we measure your home. You can also work with materials of your choice.
          </p>
        </div>
        <table className="rates">
          <thead>
            <tr>
              <th scope="col">Work</th>
              <th scope="col">Offer price per sq ft</th>
            </tr>
          </thead>
          <tbody>
            {rates.map((row) => (
              <tr key={row.item}>
                <td>{row.item}</td>
                <td>{row.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="rates-note">
          Offer prices are indicative. Final offer price is confirmed in writing before work
          begins.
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
