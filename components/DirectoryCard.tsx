import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function DirectoryCard({ label, title, description, meta, href, action, external = false }: {
  label: string; title: string; description: string; meta?: string; href: string; action: string; external?: boolean;
}) {
  return (
    <article className="directory-card">
      <div className="directory-top"><span className="meta-label">{label}</span>{meta && <span className="path-number">{meta}</span>}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {external
        ? <a className="text-link" href={href} target="_blank" rel="noreferrer">{action} <ArrowUpRight size={16} /></a>
        : <Link className="text-link" href={href}>{action} <ArrowRight size={16} /></Link>}
    </article>
  );
}

