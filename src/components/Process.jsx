const steps = [
  { title: 'Talk', text: 'Tell us what you need on a free call or visit.' },
  { title: 'Plan', text: 'See the plan and 3D pictures. Ask for changes.' },
  { title: 'Price', text: 'Get a clear price list that does not change.' },
  {
    title: 'Make',
    text: 'We build your furniture in our factory and get your home ready.',
  },
  { title: 'Move in', text: 'We fit everything, clean up and show you around.' },
];

export default function Process() {
  return (
    <section id="process" style={{ background: 'var(--surface)' }}>
      <div className="wrap">
        <div className="head">
          <h2>How we work with you</h2>
        </div>
        <div className="steps">
          {steps.map((step) => (
            <div className="step" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
