const services = [
  { title: 'Whole home', text: 'Plans, furniture, lights and paint for flats and villas.' },
  {
    title: 'Kitchens',
    text: 'Handy storage, tough counters and quiet drawers that fit your space.',
  },
  {
    title: 'Wardrobes',
    text: 'Sliding or open-door cupboards with shelves, drawers and small lights inside.',
  },
  {
    title: 'Hall and dining',
    text: 'TV units, plate cupboards, ceilings and wall panels that match your life.',
  },
  {
    title: 'Bedrooms',
    text: 'Cosy rooms for adults and kids, with study desks, storage beds and soft light.',
  },
  {
    title: 'Pooja corner',
    text: 'A quiet prayer space in wood, stone or brass, made the way your family likes.',
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="head">
          <h2>All your home work in one place</h2>
          <p>
            Want one room done or the whole house? We can do both. The same people stay with you
            from first idea to the last screw.
          </p>
        </div>
        <div className="grid3">
          {services.map((service) => (
            <div className="svc" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
