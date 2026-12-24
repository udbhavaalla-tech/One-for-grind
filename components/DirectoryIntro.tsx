export default function DirectoryIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <header className="page-intro">
      <div className="eyebrow"><span className="eyebrow-dot" /> Field guide / {label}</div>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

