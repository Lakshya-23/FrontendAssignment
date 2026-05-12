import { Upload, Headphones, BarChart3 } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      step: "STEP 1",
      icon: Upload,
      title: "Upload",
      description: "Add files for your knowledge base to make your calls smarter.",
      action: null,
    },
    {
      step: "STEP 2",
      icon: Headphones,
      title: "Start a Call",
      description: "Begin a call and get real-time AI assistance.",
      action: null,
    },
    {
      step: "STEP 3",
      icon: BarChart3,
      title: "View Insights",
      description: "Review notes and action items after the call",
      action: "View Insights",
    },
  ];

  return (
    <div className="hidden lg:block">
      <h2 className="mb-4 text-center text-base font-semibold text-[var(--hintro-text-secondary-hover)]">
        How it works
      </h2>
      <div className="grid grid-cols-3 gap-4">
        {steps.map((s) => (
          <div
            key={s.step}
            className="flex flex-col items-center rounded-xl border border-[var(--hintro-border-disabled-subtle)] bg-[var(--hintro-bg-primary)] px-4 py-6 text-center"
          >
            <p className="text-xs font-medium text-[var(--hintro-fg-quinary)] uppercase tracking-wider">
              {s.step}
            </p>
            <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--hintro-bg-primary-hover)]">
              <s.icon className="h-5 w-5 text-[var(--hintro-text-tertiary)]" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-[var(--hintro-text-secondary-hover)]">
              {s.title}
            </h3>
            <p className="mt-1.5 text-xs text-[var(--hintro-fg-quinary)] leading-relaxed">
              {s.description}
            </p>
            {s.action && (
              <button className="mt-4 h-8 px-3 rounded-[var(--radius-md)] border border-[var(--hintro-border-primary)] bg-[var(--hintro-bg-primary)] text-xs font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] transition-colors cursor-pointer">
                {s.action}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
