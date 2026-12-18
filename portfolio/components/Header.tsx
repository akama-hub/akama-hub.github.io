import Link from "next/link";

const links = [
  { href: "#profile", label: "Profile" },
  { href: "#history", label: "History" },
  { href: "#projects", label: "Projects" },
];

export default function Header() {
  return (
    <header className="header wrap">
      <Link href="/" className="brand">
        Akama System
      </Link>
      <nav aria-label="ページ内">
        <ul>
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
