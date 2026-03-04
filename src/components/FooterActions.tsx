interface FooterActionsProps {
  onBack?: () => void;
  onContinue: () => void;
  ctaLabel?: string;
  backLabel?: string;
  showPulse?: boolean;
}

export default function FooterActions({
  onBack,
  onContinue,
  ctaLabel = 'Continue',
  backLabel = 'Back',
  showPulse = false,
}: FooterActionsProps) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-background-dark/80 backdrop-blur-md border-t border-slate-800 p-6 z-50">
      <div className="max-w-2xl mx-auto flex gap-4">
        {onBack && (
          <button
            onClick={onBack}
            className="flex-1 py-4 px-6 rounded-xl font-bold border border-slate-700 hover:bg-slate-800 transition-colors"
          >
            {backLabel}
          </button>
        )}
        <button
          onClick={onContinue}
          className={`${onBack ? 'flex-[2]' : 'flex-1'} py-4 px-6 rounded-xl font-bold bg-gradient-to-r from-primary via-[#9d13ec] to-[#1361ec] hover:opacity-90 transition-all text-white ${showPulse ? 'animate-pulse-vibrant' : ''}`}
        >
          {ctaLabel}
        </button>
      </div>
    </footer>
  );
}
