const partners = [
  { name: "Saints WSC CCA Team", href: "https://saints-wsc-team.lovable.app", src: "https://raw.githubusercontent.com/chanchan14512/msource/main/assets/saints-wsc-logo.png", className: "network-saints" },
  { name: "Msource", href: "https://msource-delta.vercel.app/", src: "https://raw.githubusercontent.com/chanchan14512/msource/main/assets/msource-logo-2026.png", className: "network-msource" },
  { name: "Aether Research", href: "https://msource-delta.vercel.app/aether", src: "https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-logo-2026.png", className: "network-aether" },
];

export default function NetworkFooter() {
  return (
    <footer className="network-footer">
      <div className="network-footer-heading"><span>THE MSOURCE NETWORK</span><p>One ecosystem. Three complementary platforms.</p></div>
      <div className="network-footer-partners">
        {partners.map((partner) => (
          <a className={partner.className} href={partner.href} key={partner.name} aria-label={partner.name}>
            <img src={partner.src} alt={partner.name} />
          </a>
        ))}
      </div>
      <div className="network-footer-bottom"><span>AETHER RESEARCH · A MSOURCE PROJECT</span><span>© 2026 AETHER RESEARCH</span><a href="https://msource-delta.vercel.app/">BACK TO MSOURCE ↗</a></div>
    </footer>
  );
}
