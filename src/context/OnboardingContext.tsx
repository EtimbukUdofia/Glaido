import { createContext, useContext, useState, type ReactNode } from 'react';

export type PlanTier = 'starter' | 'pro' | 'enterprise';
export type BillingCycle = 'monthly' | 'yearly';
export type ApiLevel = 'standard' | 'high' | 'ultra';

interface OnboardingState {
  selectedPlan: PlanTier;
  billingCycle: BillingCycle;
  languagePacks: string[];
  apiLevel: ApiLevel;
  monthlyHours: number;
}

interface OnboardingContextType extends OnboardingState {
  setSelectedPlan: (plan: PlanTier) => void;
  setBillingCycle: (cycle: BillingCycle) => void;
  toggleLanguagePack: (lang: string) => void;
  setApiLevel: (level: ApiLevel) => void;
  setMonthlyHours: (hours: number) => void;
}

const OnboardingContext = createContext<OnboardingContextType | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [selectedPlan, setSelectedPlan] = useState<PlanTier>('pro');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [languagePacks, setLanguagePacks] = useState<string[]>(['English']);
  const [apiLevel, setApiLevel] = useState<ApiLevel>('high');
  const [monthlyHours, setMonthlyHours] = useState(120);

  const toggleLanguagePack = (lang: string) => {
    setLanguagePacks((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang],
    );
  };

  return (
    <OnboardingContext.Provider
      value={{
        selectedPlan,
        billingCycle,
        languagePacks,
        apiLevel,
        monthlyHours,
        setSelectedPlan,
        setBillingCycle,
        toggleLanguagePack,
        setApiLevel,
        setMonthlyHours,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider');
  return ctx;
}
