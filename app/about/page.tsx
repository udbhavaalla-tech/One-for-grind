export default function AboutPage() {
  return (
    <div className="py-12 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">About One for Grind</h1>
        <p className="text-muted text-lg">Building capability beyond the classroom.</p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold mb-4 text-primary">What is One for Grind?</h2>
          <p className="text-muted leading-relaxed">
            One for Grind is a student-driven resource platform focused on practical learning and growth.
            It was created to bridge the gap between academic theory and real-world capability.
            While colleges provide the syllabus, we provide the tools to build actual competence.
          </p>
        </section>

        <section className="grind-card p-8 border-l-4 border-l-secondary">
          <h2 className="text-2xl font-bold mb-4">Our Philosophy</h2>
          <div className="space-y-4">
            <p className="text-lg font-medium italic">
              &quot;Learn beyond the syllabus. Build beyond the classroom. Create opportunities through capability.&quot;
            </p>
            <p className="text-muted leading-relaxed">
              We believe that the most valuable asset a student can possess is a proven track record of building things.
              Whether it&apos;s a complex piece of software, a hardware prototype, or a research paper,
              the act of creation is the best way to learn.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-primary">Who is this for?</h2>
          <p className="text-muted leading-relaxed">
            Anyone from high school explorers to engineering seniors who feel that textbooks aren&apos;t enough.
            If you are someone who wants to know <strong>how</strong> things actually work and how to make them yourself,
            you&apos;re in the right place.
          </p>
        </section>

        <section className="text-center pt-12">
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-primary to-secondary">
            <div className="bg-background rounded-full px-6 py-2">
              <span className="text-sm font-bold">Stop studying. Start building.</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
