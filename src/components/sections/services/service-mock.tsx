import { MOCKS, type Locale } from "@/components/sections/services/mocks";

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="size-4 shrink-0 text-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="8" r="6.25" className="text-border" />
      <path d="m5.5 8.2 1.7 1.7 3.3-3.6" />
    </svg>
  );
}

function Dot({ tone }: { tone: "ink" | "muted" | "accent" }) {
  const color = { ink: "bg-ink", muted: "bg-muted", accent: "bg-accent" }[tone];
  return <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${color}`} />;
}

export function ServiceMock({ id, locale }: { id: string; locale: Locale }) {
  const copy = MOCKS[locale];

  if (id === "systems") {
    const tones = ["accent", "ink", "muted"] as const;
    return (
      <div className="w-full max-w-72 rounded-2xl border border-border bg-surface p-3 text-xs text-ink">
        <p className="px-1.5 pb-2 text-[13px] font-medium">{copy.systems.title}</p>
        <ul className="flex flex-col gap-1">
          {copy.systems.rows.map((row, index) => (
            <li key={row.label} className="flex items-center gap-2 rounded-xl bg-paper px-2.5 py-2">
              <Dot tone={tones[index]} />
              <span className="font-medium">{row.label}</span>
              <span className="ml-auto truncate text-muted">{row.status}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (id === "presence") {
    return (
      <div className="w-full max-w-60 rounded-2xl border border-border bg-surface p-3 text-xs text-ink">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11px] font-medium">
          <Dot tone="accent" />
          {copy.presence.badge}
        </span>
        <p className="mt-3 px-0.5 font-display text-2xl leading-none tracking-display">
          {copy.presence.day} · {copy.presence.time}
        </p>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-paper px-2.5 py-2 text-muted">
          <CheckIcon />
          {copy.presence.action}
        </div>
      </div>
    );
  }

  if (id === "bots") {
    return (
      <div className="w-full max-w-72 rounded-2xl border border-border bg-surface p-3 text-xs text-ink">
        <div className="flex flex-col gap-2">
          <p className="max-w-[80%] self-end rounded-2xl rounded-br-md bg-paper px-3 py-2">
            {copy.bots.question}
          </p>
          <p className="max-w-[88%] self-start rounded-2xl rounded-bl-md border border-border px-3 py-2">
            {copy.bots.answer}
          </p>
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 px-0.5 text-[11px] text-muted">
          <Dot tone="muted" />
          {copy.bots.footer}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-72 rounded-2xl border border-border bg-surface p-3 text-xs text-ink">
      <p className="px-1.5 pb-2 text-[13px] font-medium">{copy.integrations.title}</p>
      <ul className="flex flex-col gap-1">
        {copy.integrations.rows.map((row) => (
          <li key={row.source} className="flex items-center gap-2 rounded-xl bg-paper px-2.5 py-2">
            <CheckIcon />
            <span className="font-medium">{row.source}</span>
            <span aria-hidden="true" className="text-muted">
              →
            </span>
            <span className="truncate text-muted">{row.result}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
