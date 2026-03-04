interface ProgressHeaderProps {
  step: number;
  totalSteps: number;
  onClose?: () => void;
  variant?: 'default' | 'compact';
}

export default function ProgressHeader({
  step,
  totalSteps,
  onClose,
  variant = 'default',
}: ProgressHeaderProps) {
  const progress = (step / totalSteps) * 100;

  if (variant === 'compact') {
    return (
      <div className="flex flex-col gap-3 p-6 max-w-3xl mx-auto w-full">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="flex size-12 shrink-0 items-center justify-start">
            <span
              className="material-symbols-outlined text-slate-100 cursor-pointer"
              onClick={onClose}
            >
              close
            </span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12 uppercase tracking-widest">
            Glaido
          </h2>
        </div>
        <div className="flex gap-6 justify-between items-center">
          <p className="text-slate-400 text-sm font-medium">Onboarding Progress</p>
          <p className="text-primary text-sm font-bold">
            Step {step} of {totalSteps}
          </p>
        </div>
        <div className="rounded-full bg-primary/20 h-1.5 w-full overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <header className="flex flex-col w-full max-w-2xl mx-auto px-6 pt-8 pb-4">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onClose}
          className="flex items-center justify-center size-10 rounded-full bg-slate-800/40 hover:bg-slate-800/60 transition-colors"
        >
          <span className="material-symbols-outlined text-slate-100">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold tracking-tight">Glaido</h1>
        <div className="size-10" />
      </div>
    </header>
  );
}
