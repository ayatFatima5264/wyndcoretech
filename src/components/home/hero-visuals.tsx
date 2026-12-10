import { Icon } from "@/components/icons";

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="absolute -inset-8 rounded-[2.5rem] bg-brand-teal/10 blur-3xl" />
      <div className="relative float-slow rounded-[1.4rem] border border-white/15 bg-white/[0.07] p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="rounded-[1rem] bg-white p-4 text-brand-ink shadow-xl sm:p-5">
          {children}
        </div>
      </div>
    </div>
  );
}

function WindowBar({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between border-b border-brand-divider pb-3">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-[#f2a0a0]" />
        <span className="h-2 w-2 rounded-full bg-[#f4d08a]" />
        <span className="h-2 w-2 rounded-full bg-[#8fd6c9]" />
      </div>
      <span className="truncate rounded-md bg-brand-canvas px-2 py-0.5 text-[0.6rem] font-medium text-brand-grey">
        {label}
      </span>
      <span className="h-2 w-8 rounded-full bg-brand-divider" />
    </div>
  );
}

export function HeroVisualProduct() {
  return (
    <Shell>
      <WindowBar label="wyndcore.app / product" />

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-brand-muted">
            Product workspace
          </p>
          <p className="mt-1 font-display text-lg font-semibold leading-none">
            Active workflow
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-soft px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wide text-brand-blue">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
          Live
        </span>
      </div>

      <div className="mt-4 flex gap-1.5">
        {["Overview", "Workflows", "Automations"].map((tab, index) => (
          <span
            key={tab}
            className={
              index === 0
                ? "rounded-md bg-brand-blue px-2.5 py-1 text-[0.62rem] font-semibold text-white"
                : "rounded-md bg-brand-canvas px-2.5 py-1 text-[0.62rem] font-medium text-brand-grey"
            }
          >
            {tab}
          </span>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {[
          { label: "Intake request", state: "Draft", tone: "muted" },
          { label: "Review and approve", state: "In review", tone: "teal" },
          { label: "Publish update", state: "Live", tone: "blue" },
        ].map((row) => (
          <div
            key={row.label}
            className="flex items-center gap-2.5 rounded-lg border border-brand-divider bg-white px-2.5 py-2"
          >
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-brand-canvas-deep text-brand-blue">
              <Icon name="workflow" className="h-3.5 w-3.5" />
            </span>
            <span className="min-w-0 flex-1 truncate text-[0.72rem] font-medium text-brand-ink">
              {row.label}
            </span>
            <span
              className={
                row.tone === "teal"
                  ? "rounded-full bg-brand-teal-soft px-2 py-0.5 text-[0.56rem] font-semibold text-brand-blue"
                  : row.tone === "blue"
                    ? "rounded-full bg-brand-blue/10 px-2 py-0.5 text-[0.56rem] font-semibold text-brand-blue"
                    : "rounded-full bg-brand-canvas px-2 py-0.5 text-[0.56rem] font-semibold text-brand-grey"
              }
            >
              {row.state}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg bg-brand-canvas px-2.5 py-2">
        <div className="flex items-center gap-1.5 text-[0.62rem] font-medium text-brand-grey">
          <Icon name="bolt" className="h-3.5 w-3.5 text-brand-teal" />
          Automation enabled
        </div>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-teal opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-teal" />
        </span>
      </div>
    </Shell>
  );
}

export function HeroVisualLayers() {
  const layers = [
    { icon: "layout" as const, title: "Interface", detail: "Web & mobile experience" },
    { icon: "layers" as const, title: "Logic", detail: "Services & integrations" },
    { icon: "database" as const, title: "Data", detail: "Secure, reliable storage" },
  ];

  return (
    <Shell>
      <WindowBar label="build / product layers" />
      <div className="mt-4 space-y-2">
        {layers.map((layer, index) => (
          <div
            key={layer.title}
            className="relative rounded-xl border border-brand-divider bg-white p-3 shadow-sm"
            style={{ marginLeft: `${index * 0.9}rem`, marginRight: `${(2 - index) * 0.9}rem` }}
          >
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-blue/10 text-brand-blue">
                <Icon name={layer.icon} className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.72rem] font-semibold text-brand-ink">
                  {layer.title}
                </p>
                <p className="truncate text-[0.6rem] text-brand-grey">
                  {layer.detail}
                </p>
              </div>
              <span className="ml-auto font-mono text-[0.56rem] text-brand-muted">
                0{index + 1}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg bg-brand-navy p-3 font-mono text-[0.6rem] leading-relaxed text-white/80">
        <p>
          <span className="text-brand-teal-bright">deploy</span>
          <span className="text-white/50">({"{"}</span>
        </p>
        <p className="pl-3">
          env: <span className="text-brand-teal-bright">&quot;production&quot;</span>,
        </p>
        <p className="pl-3">
          checks: <span className="text-[#9cc0ff]">true</span>
        </p>
        <p>
          <span className="text-white/50">{"}"})</span>
          <span className="ml-1 text-brand-teal">{"// ready"}</span>
        </p>
      </div>
    </Shell>
  );
}

export function HeroVisualAutomation() {
  const nodes = [
    { icon: "chat" as const, label: "Input" },
    { icon: "brain" as const, label: "Understand" },
    { icon: "workflow" as const, label: "Automate" },
    { icon: "gauge" as const, label: "Improve" },
  ];

  return (
    <Shell>
      <WindowBar label="automation / flow" />

      <div className="mt-4 rounded-xl border border-dashed border-brand-teal/40 bg-brand-teal-soft/40 p-3">
        <div className="flex items-center justify-between">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-brand-blue">
            Intelligent workflow
          </p>
          <Icon name="sparkles" className="h-4 w-4 text-brand-teal" />
        </div>

        <div className="relative mt-4 grid grid-cols-2 gap-2.5">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 200 120"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M42 30 C 90 30, 110 90, 158 90"
              stroke="#25B8B0"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.7"
            />
            <path
              d="M158 30 C 110 30, 90 90, 42 90"
              stroke="#14307A"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.35"
            />
          </svg>

          {nodes.map((node, index) => (
            <div
              key={node.label}
              className="relative flex items-center gap-2 rounded-lg border border-white bg-white p-2 shadow-sm"
              style={{ zIndex: 1 }}
            >
              <span
                className={
                  index % 2 === 0
                    ? "grid h-7 w-7 shrink-0 place-items-center rounded-md bg-brand-blue text-white"
                    : "grid h-7 w-7 shrink-0 place-items-center rounded-md bg-brand-teal-soft text-brand-blue"
                }
              >
                <Icon name={node.icon} className="h-3.5 w-3.5" />
              </span>
              <span className="truncate text-[0.66rem] font-semibold text-brand-ink">
                {node.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg bg-white px-2.5 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
          <span className="flex-1 text-[0.58rem] font-medium text-brand-grey">
            Rules and approvals stay in human hands
          </span>
          <Icon name="shield" className="h-3.5 w-3.5 text-brand-blue" />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Connect", "Assist", "Review"].map((label) => (
          <div
            key={label}
            className="rounded-md border border-brand-divider bg-white px-2 py-1.5 text-center text-[0.58rem] font-semibold uppercase tracking-wide text-brand-grey"
          >
            {label}
          </div>
        ))}
      </div>
    </Shell>
  );
}
