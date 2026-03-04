import { useNavigate } from 'react-router-dom';
import { useOnboarding, type ApiLevel } from '../context/OnboardingContext';
import FooterActions from '../components/FooterActions';

const LANGUAGES = ['English', 'Spanish', 'French', 'Multi-lingual'];

const API_OPTIONS: { value: ApiLevel; label: string }[] = [
  { value: 'standard', label: 'Standard - Optimized for cost' },
  { value: 'high', label: 'High Performance - Fast & Reliable' },
  { value: 'ultra', label: 'Ultra Low Latency - Real-time Edge computing' },
];

const PLAN_PRICES: Record<string, number> = {
  starter: 0,
  pro: 49,
  enterprise: 99,
};

export default function Customization() {
  const navigate = useNavigate();
  const {
    selectedPlan,
    languagePacks,
    toggleLanguagePack,
    apiLevel,
    setApiLevel,
    monthlyHours,
    setMonthlyHours,
  } = useOnboarding();

  const basePrice = PLAN_PRICES[selectedPlan] ?? 49;
  const usageCost = Math.round(monthlyHours * 0.15 * 100) / 100;
  const total = basePrice + usageCost;

  return (
    <>
      {/* Header */}
      <header className="flex flex-col w-full max-w-2xl mx-auto px-6 pt-8 pb-4">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center size-10 rounded-full bg-slate-800/40 hover:bg-slate-800/60 transition-colors"
          >
            <span className="material-symbols-outlined text-slate-100">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold tracking-tight">Glaido</h1>
          <div className="size-10" />
        </div>

        {/* Hero Image */}
        <div className="w-full mb-8 rounded-2xl overflow-hidden aspect-[16/9] shadow-2xl shadow-primary/20">
          <img
            alt="Futuristic sound waves visualization"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyWVRCTBVd1WmmptZLVrvY_RvWRgzVfg6TEHfCibB6TOn4YbWgyAHxaenjQfelVHHTN0azwO10TlxdfLSJ_ODMk6eazy_h3JwQ2Z93rrS-RHYQrMTjx2GW1rhglpMZVmkEbx500g8lGc1VBvtHx-7ni3yb-aixTK0GpvrCTT2Qd8D_SBv6gZ7OFdTULxeARJTRW1i3T3odZ5XSSQbhigq2HwFnFRrWTbqoWsmoG536e22UnYzIKiBWCXsNj5UDAXT3xRH9iO7RWDo"
          />
        </div>

        {/* Progress */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-end">
            <h2 className="text-3xl font-extrabold tracking-tight">Customize your experience</h2>
            <span className="text-primary font-bold text-sm">Step 2 of 3</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: '66%' }}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-6 pb-32">
        <div className="flex flex-col gap-8">
          {/* Language Packs */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">translate</span>
              Language Packs
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LANGUAGES.map((lang) => (
                <label
                  key={lang}
                  className="flex items-center justify-between p-4 rounded-xl glass cursor-pointer hover:border-primary/50 transition-all border border-transparent"
                >
                  <span className="font-medium">{lang}</span>
                  <input
                    type="checkbox"
                    checked={languagePacks.includes(lang)}
                    onChange={() => toggleLanguagePack(lang)}
                    className="rounded border-slate-700 bg-transparent text-primary focus:ring-primary focus:ring-offset-background-dark h-5 w-5"
                  />
                </label>
              ))}
            </div>
          </section>

          {/* API Access Level */}
          <section>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">api</span>
              API Access Level
            </h3>
            <select
              value={apiLevel}
              onChange={(e) => setApiLevel(e.target.value as ApiLevel)}
              className="w-full bg-background-dark glass border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
            >
              {API_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </section>

          {/* Estimated Monthly Hours */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">schedule</span>
                Estimated Monthly Hours
              </h3>
              <span className="text-xl font-bold text-primary">{monthlyHours} hrs</span>
            </div>
            <div className="glass p-6 rounded-xl">
              <input
                type="range"
                min={10}
                max={1000}
                value={monthlyHours}
                onChange={(e) => setMonthlyHours(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between mt-3 text-xs text-slate-400">
                <span>10h</span>
                <span>500h</span>
                <span>1000h</span>
              </div>
            </div>
          </section>

          {/* Live Summary Card */}
          <section>
            <div className="p-6 rounded-2xl glass border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">
                    Active Plan
                  </p>
                  <h4 className="text-2xl font-bold capitalize">
                    {selectedPlan === 'pro' ? 'Pro Edition' : `${selectedPlan} Edition`}
                  </h4>
                </div>
                <div className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold">
                  RECOMMENDED
                </div>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Base subscription</span>
                  <span>${basePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">
                    Add-ons ({languagePacks.join(', ') || 'None'})
                  </span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">
                    Usage ({monthlyHours} hrs × $0.15)
                  </span>
                  <span>${usageCost.toFixed(2)}</span>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-700 flex justify-between items-center">
                <span className="font-bold">Estimated Total</span>
                <span className="text-3xl font-extrabold text-white">
                  ${total.toFixed(2)}
                  <span className="text-sm font-normal text-slate-400 ml-1">/mo</span>
                </span>
              </div>
            </div>
          </section>

          {/* Testimonial */}
          <section className="mt-4 mb-8">
            <div className="glass p-6 rounded-2xl border-l-4 border-primary">
              <div className="flex gap-1 mb-3 text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="material-symbols-outlined">
                    star
                  </span>
                ))}
              </div>
              <p className="text-slate-300 italic mb-4 font-medium">
                "The best STT tool I've ever used. The customization options are exactly what we
                needed."
              </p>
              <div className="flex items-center gap-3">
                <div className="size-8 rounded-full bg-primary/30 flex items-center justify-center text-xs font-bold">
                  SJ
                </div>
                <div>
                  <p className="text-sm font-bold">Sarah J.</p>
                  <p className="text-xs text-slate-500 uppercase tracking-tighter">
                    Product Lead
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <FooterActions
        onBack={() => navigate('/')}
        onContinue={() => navigate('/checkout')}
        showPulse
      />
    </>
  );
}
