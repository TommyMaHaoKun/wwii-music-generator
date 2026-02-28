export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl text-khaki uppercase tracking-wider">
          About This Project
        </h1>
        <div className="flex items-center justify-center gap-4 mt-3 text-khaki/60">
          <span className="h-px w-12 bg-khaki/30" />
          <span className="text-xs tracking-[0.3em] uppercase">CAS Project</span>
          <span className="h-px w-12 bg-khaki/30" />
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="font-[family-name:var(--font-heading)] text-xl text-khaki uppercase tracking-wider">
          The Project
        </h2>
        <p className="text-muted leading-relaxed">
          This WWII Music Generator is an IB CAS (Creativity, Activity, Service) project
          that combines technology with history. Using artificial intelligence, it generates
          music inspired by the diverse musical traditions of every nation involved in
          World War II (1939–1945).
        </p>
        <p className="text-muted leading-relaxed">
          The project explores how music served as a powerful tool during wartime — for
          boosting morale, spreading propaganda, expressing resistance, mourning loss,
          and celebrating hope. Every country had its own unique musical voice during this
          pivotal period in history.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-[family-name:var(--font-heading)] text-xl text-khaki uppercase tracking-wider">
          Music in World War II
        </h2>
        <div className="grid gap-4">
          <InfoCard
            title="Allied Nations"
            text="From Glenn Miller's swing in the USA to Vera Lynn's ballads in Britain, from the Red Army Choir's powerful anthems in the Soviet Union to resistance songs in occupied France — Allied music ranged from patriotic marches to emotional ballads that kept spirits alive."
          />
          <InfoCard
            title="Axis Nations"
            text="Germany's military marching tradition, Japan's gunka military songs, and Italy's operatic patriotic pieces each reflected their cultural heritage. These nations used music extensively for military morale and propaganda purposes."
          />
          <InfoCard
            title="Neutral Nations"
            text="Even neutral countries were deeply affected by the war. Switzerland, Sweden, Spain, and others produced music that reflected the tension and uncertainty of the era while maintaining their unique cultural identities."
          />
          <InfoCard
            title="Resistance Music"
            text="Perhaps the most powerful genre — resistance songs emerged from occupied territories across Europe. The Italian 'Bella Ciao,' the French partisan songs, the Polish underground anthems, and Yugoslav partisan music all became symbols of defiance and hope."
          />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-[family-name:var(--font-heading)] text-xl text-khaki uppercase tracking-wider">
          Technology
        </h2>
        <p className="text-muted leading-relaxed">
          This website is built with Next.js and uses Suno AI for music generation.
          The AI takes carefully constructed prompts that incorporate historical context,
          regional musical styles, and cultural elements to generate unique compositions
          inspired by the WWII era.
        </p>
      </section>

      <div className="border-t border-border pt-8 text-center text-sm text-muted">
        <p>
          This project is created for educational purposes as part of the IB CAS programme.
          It aims to promote understanding of history through the lens of music and culture.
        </p>
      </div>
    </div>
  );
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-surface border border-border rounded-lg p-5 space-y-2">
      <h3 className="text-foreground font-bold flex items-center gap-2">
        <span className="text-khaki">★</span> {title}
      </h3>
      <p className="text-sm text-muted leading-relaxed">{text}</p>
    </div>
  );
}
