import Link from "next/link";
import BrandMark from "@/components/BrandMark";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width">
        <div className="footer-inner">
          <div>
            <Link href="/" className="brand"><BrandMark size={30} /><span className="brand-name">One for Grind</span></Link>
            <p className="footer-copy">A field guide for learning, building, and growing.</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link href="/about">About</Link><Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
          </nav>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} One for Grind. Some resource links may be affiliate links.</div>
      </div>
    </footer>
  );
}

