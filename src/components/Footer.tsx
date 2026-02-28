export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>
            <span className="text-khaki">★</span> WWII Music Generator — CAS Project{" "}
            <span className="text-khaki">★</span>
          </p>
          <p className="text-xs">
            Powered by Suno AI — For educational purposes only
          </p>
        </div>
      </div>
    </footer>
  );
}
