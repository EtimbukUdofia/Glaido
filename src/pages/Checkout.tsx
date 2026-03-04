import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';

const PLAN_PRICES: Record<string, number> = {
  starter: 0,
  pro: 29,
  enterprise: 99,
};

export default function Checkout() {
  const navigate = useNavigate();
  const { selectedPlan, billingCycle, languagePacks } = useOnboarding();

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [saveCard, setSaveCard] = useState(false);

  const planPrice = PLAN_PRICES[selectedPlan] ?? 29;
  const hasMultiLingual = languagePacks.includes('Multi-lingual');
  const multiLingualCost = hasMultiLingual ? 10 : 0;
  const apiSurcharge = 5;
  const total = planPrice + multiLingualCost + apiSurcharge;

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  return (
    <>
      {/* Header */}
      <header className="w-full max-w-lg mx-auto px-6 pt-8 pb-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-xl">auto_awesome</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Glaido</h1>
        </div>

        <div className="flex justify-between items-end mb-3">
          <h2 className="text-3xl font-extrabold tracking-tight">Finalize your order</h2>
          <span className="text-primary font-bold text-sm">Step 3 of 3</span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden mb-8">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: '100%' }}
          />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 w-full max-w-lg mx-auto px-6 pb-12">
        <div className="flex flex-col gap-6">
          {/* Express Checkout */}
          <section>
            <p className="text-slate-400 text-sm font-medium mb-3">Express Checkout</p>
            <div className="grid grid-cols-2 gap-3">
              <button className="glass p-4 rounded-xl flex items-center justify-center gap-2 hover:border-primary/50 transition-all font-bold text-sm">
                <span className="text-lg">🍎</span> Pay
              </button>
              <button className="glass p-4 rounded-xl flex items-center justify-center gap-2 hover:border-primary/50 transition-all font-bold text-sm">
                <span className="text-lg tracking-tighter font-black">GOOGLE</span>{' '}
                <span className="font-normal">Pay</span>
              </button>
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-slate-700" />
            <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">
              Or pay with card
            </span>
            <div className="flex-1 h-px bg-slate-700" />
          </div>

          {/* Card Form */}
          <section className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-bold mb-2 block">Card Number</label>
              <div className="glass rounded-xl flex items-center px-4">
                <span className="material-symbols-outlined text-slate-500 mr-3">credit_card</span>
                <input
                  type="text"
                  placeholder="0000 0000 0000 0000"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  className="flex-1 bg-transparent border-none py-4 text-sm focus:ring-0 placeholder-slate-600"
                  maxLength={19}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-bold mb-2 block">Expiry Date</label>
                <div className="glass rounded-xl">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    className="w-full bg-transparent border-none px-4 py-4 rounded-xl text-sm focus:ring-0 placeholder-slate-600"
                    maxLength={5}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-bold mb-2 block">CVV</label>
                <div className="glass rounded-xl flex items-center px-4">
                  <input
                    type="text"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    className="flex-1 bg-transparent border-none py-4 text-sm focus:ring-0 placeholder-slate-600"
                    maxLength={4}
                  />
                  <span className="material-symbols-outlined text-slate-500 text-lg">help</span>
                </div>
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer mt-1">
              <input
                type="checkbox"
                checked={saveCard}
                onChange={(e) => setSaveCard(e.target.checked)}
                className="rounded border-slate-700 bg-transparent text-primary focus:ring-primary focus:ring-offset-background-dark h-5 w-5 mt-0.5"
              />
              <span className="text-sm text-slate-300">
                Save this card for future billing and one-click upgrades.
              </span>
            </label>
          </section>

          {/* SSL Notice */}
          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <span className="material-symbols-outlined text-green-400 text-2xl">verified_user</span>
            <div>
              <p className="font-bold text-sm">Secure SSL Encryption</p>
              <p className="text-xs text-slate-400">
                Your payment information is encrypted and never stored on our servers.
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <section className="glass rounded-2xl p-6 border-l-4 border-primary">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <div>
                  <p className="font-bold capitalize">{selectedPlan} Plan</p>
                  <p className="text-xs text-slate-500">
                    Billed {billingCycle}
                  </p>
                </div>
                <span>${planPrice.toFixed(2)}</span>
              </div>
              {hasMultiLingual && (
                <div className="flex justify-between text-sm">
                  <span>Multi-lingual Pack</span>
                  <span>${multiLingualCost.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span>API Surcharge</span>
                <span>${apiSurcharge.toFixed(2)}</span>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-700 flex justify-between items-center">
              <span className="font-bold">Total Amount</span>
              <div className="text-right">
                <span className="text-3xl font-extrabold text-white">${total.toFixed(2)}</span>
                <p className="text-xs text-slate-400">/{billingCycle === 'yearly' ? 'year' : 'month'}</p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <button className="w-full py-4 px-6 rounded-xl font-bold bg-gradient-to-r from-primary via-[#9d13ec] to-[#1361ec] hover:opacity-90 transition-all text-white animate-pulse-vibrant flex items-center justify-center gap-2 text-lg">
            Complete Purchase
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>

          <p className="text-xs text-slate-500 text-center leading-relaxed">
            By completing this purchase, you agree to Glaido's Terms of Service and Privacy Policy.
            You can cancel your subscription at any time.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-lg mx-auto px-6 py-8 border-t border-slate-800 mt-8">
        <div className="flex justify-center gap-6 text-xs text-slate-500 font-medium uppercase tracking-wider mb-3">
          <a href="#" className="hover:text-white transition-colors">Help Center</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
        <p className="text-xs text-slate-600 text-center">
          © 2024 Glaido AI Technologies
        </p>
      </footer>

      {/* Back button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 z-50 pointer-events-none">
        <div className="max-w-lg mx-auto flex justify-start pointer-events-auto">
          <button
            onClick={() => navigate('/customize')}
            className="text-slate-500 font-medium hover:text-white transition-colors text-sm"
          >
            ← Back
          </button>
        </div>
      </div>
    </>
  );
}
