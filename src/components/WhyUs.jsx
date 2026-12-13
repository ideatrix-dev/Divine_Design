const reasons = [
  {
    title: 'Good materials',
    text: 'We tell you what goes into every cupboard. We use good wood and strong fittings.',
  },
  {
    title: 'One team',
    text: 'Designers, factory workers and fitters sit together, so nothing gets missed.',
  },
  {
    title: 'Fair price',
    text: 'The price we give is the price you pay. No hidden extras.',
  },
];

export default function WhyUs() {
  return (
    <section className="why">
      <div className="wrap">
        <div className="head">
          <h2>Why people pick us</h2>
        </div>
        <div className="grid3">
          {reasons.map((reason) => (
            <div key={reason.title}>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
