import { IMAGES } from '../data/images.js';

const works = [
  { label: 'Kitchen', image: IMAGES[3] },
  { label: 'Bedroom', image: IMAGES[8] },
  { label: 'Sitting area', image: IMAGES[18] },
  { label: 'Modular kitchen', image: IMAGES[1] },
  { label: 'Wardrobe', image: IMAGES[11] },
  { label: 'Living room', image: IMAGES[16] },
  { label: 'Bedroom storage', image: IMAGES[14] },
  { label: 'TV unit wall', image: IMAGES[21] },
  { label: 'Pooja corner', image: IMAGES[27] },
  { label: 'Finishing touches', image: IMAGES[25] },
];

export default function Work() {
  const tiles = [...works, ...works];

  return (
    <section id="work">
      <div className="wrap">
        <div className="head">
          <h2>Sample designs from our studio</h2>
          <p>
            These are sample pictures that show the styles and finishes we can build for you.
            Your own home is planned around your space, needs and taste.
          </p>
        </div>
      </div>
      <div className="work-marquee" aria-label="Sample home designs">
        <div className="work-track">
          {tiles.map((work, i) => (
            <div
              className="tile"
              key={i}
              role="img"
              aria-label={work.label}
              aria-hidden={i >= works.length ? true : undefined}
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
