import { IMAGES } from '../data/images.js';

const works = [
  { label: 'Kitchen', image: IMAGES[3] },
  { label: 'Bedroom', image: IMAGES[8] },
  { label: 'Sitting area', image: IMAGES[18] },
];

export default function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <div className="head">
          <h2>Homes we have done</h2>
          <p>A few rooms from our finished homes.</p>
        </div>
        <div className="work">
          {works.map((work) => (
            <div
              className="tile"
              key={work.label}
              role="img"
              aria-label={work.label}
              style={{ backgroundImage: `url(${work.image})` }}
            >
              <span>{work.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
