import { SLIDE_NAMES } from '../data/slides.js';
import QuoteForm from './QuoteForm.jsx';

const ticks = [
  'Free chat with a designer and a 3D picture of your home',
  'Strong wood and good plywood, no shortcuts',
  'You know the price before work begins',
  'Long warranty and help after we finish',
];

export default function Hero({ slide }) {
  return (
    <div className="hero">
      <div className="stage" aria-hidden="true">
        <span>Now fitting: {SLIDE_NAMES[slide]}</span>
        <span className="dots">
          {SLIDE_NAMES.map((name, i) => (
            <i key={name} className={i === slide ? 'on' : ''} />
          ))}
        </span>
      </div>
      <div className="wrap">
        <div className="hero-copy">
          <h1>Beautiful, rich-looking homes in Bangalore, made with care</h1>
          <p className="lead">
            We plan, build and set up everything for your home: kitchen, wardrobes, hall and
            bedrooms. One team. One clear price.
          </p>
          <ul className="ticks">
            {ticks.map((tick) => (
              <li key={tick}>{tick}</li>
            ))}
          </ul>
          <a className="btn" href="#quote">
            Talk to us for free
          </a>
          <svg
            className="room"
            viewBox="0 0 520 190"
            role="img"
            aria-label="Illustration of a living room with an arched window, sofa and lamp"
          >
            <rect x="0" y="170" width="520" height="2" fill="#d3a655" opacity=".6" />
            <path
              d="M40 170V70a60 60 0 0 1 120 0v100z"
              fill="#1d3236"
              stroke="#d3a655"
              strokeWidth="2"
            />
            <path d="M100 20v150M40 80h120" stroke="#d3a655" strokeWidth="1.5" opacity=".6" />
            <rect x="210" y="105" width="190" height="55" rx="10" fill="#b8893b" />
            <rect x="200" y="125" width="30" height="45" rx="8" fill="#d3a655" />
            <rect x="380" y="125" width="30" height="45" rx="8" fill="#d3a655" />
            <rect x="225" y="82" width="70" height="35" rx="8" fill="#d3a655" opacity=".85" />
            <rect x="315" y="82" width="70" height="35" rx="8" fill="#d3a655" opacity=".85" />
            <path d="M450 170V70" stroke="#eef1ef" strokeWidth="3" />
            <path d="M425 70h50l-10-30h-30z" fill="#eef1ef" />
            <ellipse cx="450" cy="170" rx="22" ry="4" fill="#eef1ef" opacity=".5" />
          </svg>
        </div>
        <QuoteForm />
      </div>
    </div>
  );
}
