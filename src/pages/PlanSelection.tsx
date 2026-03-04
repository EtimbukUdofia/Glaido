import { useNavigate } from 'react-router-dom';
import { useOnboarding, type PlanTier } from '../context/OnboardingContext';
import ProgressHeader from '../components/ProgressHeader';

const plans: {
  id: PlanTier;
  name: string;
  subtitle: string;
  price: string;
  period: string;
  features: { label: string; included: boolean }[];
  cta: string;
  popular?: boolean;
}[] = [
    {
      id: 'starter',
      name: 'Starter',
      subtitle: 'Ideal for hobbyists.',
      price: '$0',
      period: '/mo',
      features: [
        { label: 'Basic STT Engine', included: true },
        { label: '5 hours / month', included: true },
        { label: 'Priority Support', included: false },
      ],
      cta: 'Get Started',
    },
    {
      id: 'pro',
      name: 'Pro',
      subtitle: 'For power users & creators.',
      price: '$29',
      period: '/mo',
      features: [
        { label: 'High-fidelity AI Engine', included: true },
        { label: '50 hours / month', included: true },
        { label: 'Priority Support', included: true },
      ],
      cta: 'Choose Pro',
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      subtitle: 'Advanced scale & security.',
      price: 'Custom',
      period: '',
      features: [
        { label: 'Dedicated API Access', included: true },
        { label: 'Unlimited hours', included: true },
        { label: '24/7 Dedicated Support', included: true },
      ],
      cta: 'Contact Sales',
    },
  ];

export default function PlanSelection() {
  const navigate = useNavigate();
  const { selectedPlan, setSelectedPlan, billingCycle, setBillingCycle } = useOnboarding();

  return (
    <>
      <ProgressHeader step={1} totalSteps={3} variant="compact" />

      {/* Header */}
      <div className="px-4 pt-8 pb-4 text-center">
        <h1 className="tracking-tight text-4xl md:text-5xl font-extrabold leading-tight mb-3">
          Choose your plan
        </h1>
        <p className="text-slate-400 max-w-md mx-auto">
          Select the perfect plan for your speech-to-text needs. Upgrade or downgrade anytime.
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="flex px-4 py-8 justify-center">
        <div className="flex h-12 w-full max-w-sm items-center justify-center rounded-xl bg-primary/10 p-1 border border-primary/20">
          <label
            className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-bold transition-all ${billingCycle === 'monthly'
                ? 'bg-primary text-white shadow-lg'
                : 'text-slate-400'
              }`}
          >
            <span className="truncate">Monthly</span>
            <input
              className="hidden"
              type="radio"
              name="billing-cycle"
              value="monthly"
              checked={billingCycle === 'monthly'}
              onChange={() => setBillingCycle('monthly')}
            />
          </label>
          <label
            className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-bold transition-all ${billingCycle === 'yearly'
                ? 'bg-primary text-white shadow-lg'
                : 'text-slate-400'
              }`}
          >
            <span className="truncate">
              Yearly{' '}
              <span className="ml-1 text-[10px] py-0.5 px-1.5 bg-green-500/20 text-green-500 rounded-full">
                Save 20%
              </span>
            </span>
            <input
              className="hidden"
              type="radio"
              name="billing-cycle"
              value="yearly"
              checked={billingCycle === 'yearly'}
              onChange={() => setBillingCycle('yearly')}
            />
          </label>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 py-4 max-w-6xl mx-auto w-full pb-32">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`glass flex flex-col gap-6 rounded-xl p-8 transition-transform cursor-pointer ${plan.popular
                ? 'pro-glow relative border-primary/50 bg-primary/5 md:scale-105 z-10'
                : 'hover:scale-[1.02]'
              } ${selectedPlan === plan.id ? 'ring-2 ring-primary' : ''}`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                Most Popular
              </div>
            )}

            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-slate-500 text-sm">{plan.subtitle}</p>
              <div className="flex items-baseline gap-1 mt-4">
                <span
                  className={`text-white font-black tracking-tight ${plan.price === 'Custom' ? 'text-4xl' : 'text-5xl'
                    }`}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-slate-500 text-base font-medium">{plan.period}</span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-4 py-4 border-y border-white/5">
              {plan.features.map((feature) => (
                <div
                  key={feature.label}
                  className={`flex items-center gap-3 ${feature.included ? 'text-slate-300' : 'text-slate-500'
                    }`}
                >
                  <span className={`material-symbols-outlined text-xl ${feature.included ? 'text-primary' : ''}`}>
                    {feature.included ? 'check_circle' : 'block'}
                  </span>
                  <span className={`text-sm ${!feature.included ? 'line-through' : ''}`}>
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPlan(plan.id);
                navigate('/customize');
              }}
              className={`w-full py-3 px-4 rounded-xl font-bold transition-all ${plan.popular
                  ? 'bg-primary text-white shadow-xl shadow-primary/20 hover:brightness-110 py-4'
                  : 'border border-white/10 hover:bg-white/5'
                }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-6 glass border-t border-white/10 flex justify-center items-center z-50">
        <div className="max-w-6xl w-full flex justify-between items-center">
          <button className="text-slate-500 font-medium hover:text-white transition-colors">
            Back
          </button>
          <button
            onClick={() => navigate('/customize')}
            className="bg-primary hover:brightness-110 text-white px-10 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20"
          >
            Continue
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>
      </div>
    </>
  );
}
