const links = [
  { href: "#services", label: "What we do" },
  { href: "#rates", label: "Rates" },
  { href: "#process", label: "Steps" },
  { href: "#work", label: "Designs" },
  { href: "#faq", label: "Questions" },
];

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="Divine Design Interior">
          <img className="logo-img" src="/assets/logo.png" alt="" />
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
