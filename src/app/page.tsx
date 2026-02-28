import Link from "next/link";

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 scanlines" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32 relative">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <p className="text-military-light uppercase tracking-[0.3em] text-sm">
                AI-Powered Music Generation
              </p>
              <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl lg:text-7xl text-khaki leading-tight">
                WWII MUSIC
                <br />
                <span className="text-foreground">GENERATOR</span>
              </h1>
              <div className="flex items-center justify-center gap-4 text-khaki/60">
                <span className="h-px w-16 bg-khaki/30" />
                <span className="text-xs tracking-[0.5em] uppercase">1939 — 1945</span>
                <span className="h-px w-16 bg-khaki/30" />
              </div>
            </div>

            <p className="max-w-2xl mx-auto text-muted text-lg leading-relaxed">
              Experience the sounds of World War II from every nation. Generate authentic
              military marches, wartime ballads, resistance anthems, and more using
              artificial intelligence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/generate"
                className="px-8 py-4 bg-military text-foreground font-[family-name:var(--font-heading)] text-lg uppercase tracking-widest hover:bg-military-light transition-colors"
              >
                ★ Start Generating ★
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 border border-border text-muted hover:text-foreground hover:border-military transition-colors uppercase tracking-wider text-sm"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl text-khaki text-center mb-12 uppercase tracking-wider">
            Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🌍"
              title="All Nations"
              description="Allied, Axis, and Neutral powers — over 30 countries with authentic regional musical styles."
            />
            <FeatureCard
              icon="🎵"
              title="12 Music Styles"
              description="From military marches and swing to resistance songs and wartime ballads."
            />
            <FeatureCard
              icon="🤖"
              title="AI-Powered"
              description="Powered by Suno AI to generate unique, historically-inspired compositions."
            />
          </div>
        </div>
      </section>

      {/* Country showcase */}
      <section className="border-t border-border bg-surface/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl text-khaki text-center mb-4 uppercase tracking-wider">
            Explore Every Front
          </h2>
          <p className="text-center text-muted mb-12 max-w-xl mx-auto">
            Generate music from any nation that participated in the war — each with
            unique cultural influences and musical traditions.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 text-center">
            {[
              "🇺🇸 USA", "🇬🇧 UK", "☭ USSR", "🇩🇪 Germany",
              "🇯🇵 Japan", "🇫🇷 France", "🇮🇹 Italy", "🇵🇱 Poland",
              "🇨🇳 China", "🇨🇦 Canada", "🇦🇺 Australia", "🇷🇸 Yugoslavia",
            ].map((nation) => (
              <div
                key={nation}
                className="bg-surface border border-border rounded p-3 text-sm text-muted hover:text-foreground hover:border-military transition-colors"
              >
                {nation}
              </div>
            ))}
          </div>
          <p className="text-center text-muted text-sm mt-6">
            ...and many more nations
          </p>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-surface border border-border rounded-lg p-6 text-center space-y-3 hover:border-military transition-colors">
      <div className="text-3xl">{icon}</div>
      <h3 className="font-[family-name:var(--font-heading)] text-khaki uppercase tracking-wider">
        {title}
      </h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
    </div>
  );
}
