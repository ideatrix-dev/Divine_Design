const links = [
  { href: "#services", label: "What we do" },
  { href: "#rates", label: "Rates" },
  { href: "#process", label: "Steps" },
  { href: "#work", label: "Our homes" },
  { href: "#faq", label: "Questions" },
];

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="Divine Design Interior">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            stroke="#d3a655"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M5 28V14a11 11 0 0 1 22 0v14M10 28V15a6 6 0 0 1 12 0v13M2 28h28" />
          </svg>
          <span>
            Divine Design<small>INTERIOR</small>
          </span>
        </a>
        <nav>
          {links.map((link) => (
            <a key={link.href} className="l" href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="btn" href="#quote" style={{ padding: "9px 16px" }}>
            Enquiry Now
          </a>
        </nav>
      </div>
    </header>
  );
}
