"use client";

export default function Newsletter() {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto text-center">
      <div className="grind-card p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
        <h2 className="text-3xl font-bold mb-4">Get useful resources without the noise.</h2>
        <p className="text-muted mb-8">Join a community of students focused on growth and capability.</p>

        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-grow bg-background border border-border rounded-md px-4 py-2 text-sm focus:outline-none focus:border-primary transition-all"
            required
          />
          <button type="submit" className="grind-button-primary px-6 py-2 text-sm">
            Join the Grind
          </button>
        </form>
        <p className="mt-4 text-[10px] text-muted font-mono">
          No spam. Only high-signal resources.
        </p>
      </div>
    </section>
  );
}
