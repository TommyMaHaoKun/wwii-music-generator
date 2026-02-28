import GeneratorForm from "@/components/GeneratorForm";

export default function GeneratePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl text-khaki uppercase tracking-wider">
          Music Generator
        </h1>
        <div className="flex items-center justify-center gap-4 mt-3 text-khaki/60">
          <span className="h-px w-12 bg-khaki/30" />
          <span className="text-xs tracking-[0.3em] uppercase">
            Select Nation, Style &amp; Mood
          </span>
          <span className="h-px w-12 bg-khaki/30" />
        </div>
      </div>

      <GeneratorForm />
    </div>
  );
}
