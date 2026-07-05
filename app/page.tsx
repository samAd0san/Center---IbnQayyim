export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-10 bg-tertiary px-6 py-20 text-center">
      <h1 className="text-5xl font-bold tracking-tight text-ink sm:text-6xl">
        THEME SAMPLE
      </h1>

      <p className="text-2xl font-semibold text-primary sm:text-3xl">
        MARKAZ IMAM IBN E QAYYIM AL JAWZIYYAH
      </p>

      <button className="rounded-md bg-primary px-10 py-5 text-2xl font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-dark sm:text-3xl">
        MARKAZ KA TA&apos;RAUFF
      </button>

      {/* Palette swatches */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <Swatch className="bg-primary text-primary-foreground" label="Primary" />
        <Swatch className="bg-secondary text-secondary-foreground" label="Secondary" />
        <Swatch className="bg-tertiary-dark text-tertiary-foreground" label="Tertiary" />
      </div>
    </main>
  );
}

function Swatch({ className, label }: { className: string; label: string }) {
  return (
    <span
      className={`flex h-24 w-32 items-center justify-center rounded-lg text-sm font-medium shadow-sm ${className}`}
    >
      {label}
    </span>
  );
}
