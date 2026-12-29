import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { ApiKeyFormErrors, ApiKeyFormState } from '../types/kyc';
import { validateApiKeyForm } from '../utils/calculations';

interface RequestDrawerProps {
  open: boolean;
  mode: 'api_key' | 'sign_in';
  initialUseCase?: string;
  onClose: () => void;
  onSwitchMode: (mode: 'api_key' | 'sign_in') => void;
}

const CORRIDOR_CHOICES = [
  'The Gambia (Phase 1)',
  'Senegal (Phase 2)',
  'Liberia (Phase 2)',
  'Future West African Adapters',
];

const INITIAL_FORM: ApiKeyFormState = {
  fullName: '',
  workEmail: '',
  companyName: '',
  monthlyVolume: 'Under 25,000',
  corridors: ['The Gambia (Phase 1)'],
  useCase: '',
};

export function RequestDrawer({
  open,
  mode,
  initialUseCase = '',
  onClose,
  onSwitchMode,
}: RequestDrawerProps) {
  const [form, setForm] = useState<ApiKeyFormState>({
    ...INITIAL_FORM,
    useCase: initialUseCase,
  });
  const [errors, setErrors] = useState<ApiKeyFormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<ApiKeyFormState | null>(null);

  const [signInEmail, setSignInEmail] = useState('');
  const [signInError, setSignInError] = useState<string | null>(null);
  const [magicLinkSent, setMagicLinkSent] = useState(false);

  useEffect(() => {
    if (initialUseCase) {
      setForm((prev) => ({ ...prev, useCase: initialUseCase }));
    }
  }, [initialUseCase]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggleCorridor = (label: string) => {
    setForm((prev) => {
      const exists = prev.corridors.includes(label);
      return {
        ...prev,
        corridors: exists
          ? prev.corridors.filter((c) => c !== label)
          : [...prev.corridors, label],
      };
    });
    if (errors.corridors) {
      setErrors((prev) => ({ ...prev, corridors: undefined }));
    }
  };

  const handleApiSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateApiKeyForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRequest(form);
  };

  const handleSignInSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(signInEmail.trim())) {
      setSignInError('Enter a valid work email address.');
      return;
    }
    setSignInError(null);
    setMagicLinkSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
    >
      <div
        className="absolute inset-0 bg-[#1A1A1A]/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-[480px] h-full bg-[#FAF9F6] border-l border-[#DEDCD3] shadow-2xl flex flex-col">
        <div className="px-6 py-5 border-b border-[#DEDCD3] flex items-start justify-between gap-4">
          <div>
            <div className="mb-2.5">
              <BrandLogo surface="light" size="sm" />
            </div>
            <h2
              id="drawer-heading"
              className="font-display font-bold text-[20px] tracking-[-0.02em] text-[#1A1A1A]"
            >
              {mode === 'api_key' ? 'Request API Key & Demo' : 'Sign In to Console'}
            </h2>
            <p className="text-[13px] text-[#66665F] mt-0.5">
              {mode === 'api_key'
                ? 'Receive sandbox keys and corridor access details.'
                : 'Workspace access via SSO or one-time email link.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-md border border-[#DEDCD3] bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#F0EFEA] transition-colors cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pt-4 pb-2">
          <div className="inline-flex items-center gap-1 p-1 bg-[#F0EFEA] border border-[#DEDCD3] rounded-md w-full">
            <button
              type="button"
              onClick={() => {
                onSwitchMode('api_key');
                setSubmittedRequest(null);
              }}
              className={`flex-1 py-1.5 text-[13px] font-medium rounded-sm transition-colors cursor-pointer ${
                mode === 'api_key'
                  ? 'bg-[#1A1A1A] text-white'
                  : 'text-[#4B4B46] hover:text-[#1A1A1A]'
              }`}
            >
              Request API Key
            </button>
            <button
              type="button"
              onClick={() => {
                onSwitchMode('sign_in');
                setMagicLinkSent(false);
              }}
              className={`flex-1 py-1.5 text-[13px] font-medium rounded-sm transition-colors cursor-pointer ${
                mode === 'sign_in'
                  ? 'bg-[#1A1A1A] text-white'
                  : 'text-[#4B4B46] hover:text-[#1A1A1A]'
              }`}
            >
              Sign In
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {mode === 'api_key' ? (
            submittedRequest ? (
              <div className="bg-white border border-[#DEDCD3] rounded-xl p-6">
                <CheckCircle2
                  className="w-8 h-8 text-[#D99B26] mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display font-bold text-[20px] text-[#1A1A1A] mb-2">
                  Request logged for {submittedRequest.companyName}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#4B4B46] mb-5">
                  In a production deployment, sandbox credentials and a corridor walkthrough invite would be dispatched to{' '}
                  <strong className="text-[#1A1A1A]">{submittedRequest.workEmail}</strong>.
                </p>
                <dl className="divide-y divide-[#DEDCD3] text-[13px] mb-6">
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-[#66665F]">Contact</dt>
                    <dd className="text-[#1A1A1A] font-medium">{submittedRequest.fullName}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-[#66665F]">Monthly volume</dt>
                    <dd className="font-mono text-[#1A1A1A]">{submittedRequest.monthlyVolume}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-[#66665F]">Corridors</dt>
                    <dd className="text-[#1A1A1A] text-right">
                      {submittedRequest.corridors.join(', ')}
                    </dd>
                  </div>
                </dl>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRequest(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="flex-1 py-2.5 px-4 text-[13.5px] font-medium text-[#1A1A1A] bg-[#F0EFEA] hover:bg-[#E6E4DC] rounded-md cursor-pointer"
                  >
                    Submit Another
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-2.5 px-4 text-[13.5px] font-semibold text-white bg-[#1A1A1A] hover:bg-[#30302C] rounded-md cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApiSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="req-fullname"
                    className="block text-[13px] font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="req-fullname"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Fatou Jallow"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full bg-white border rounded-md px-3.5 py-2.5 text-[14px] text-[#1A1A1A] placeholder:text-[#8A887F] focus-visible:outline-2 focus-visible:outline-[#FF5E2B] ${
                      errors.fullName ? 'border-[#C93616]' : 'border-[#DEDCD3]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-[12.5px] text-[#B43B14]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-email"
                    className="block text-[13px] font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Work email
                  </label>
                  <input
                    id="req-email"
                    type="email"
                    value={form.workEmail}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, workEmail: e.target.value }));
                      if (errors.workEmail) setErrors((prev) => ({ ...prev, workEmail: undefined }));
                    }}
                    placeholder="compliance@institution.gm"
                    aria-invalid={Boolean(errors.workEmail)}
                    className={`w-full bg-white border rounded-md px-3.5 py-2.5 text-[14px] text-[#1A1A1A] placeholder:text-[#8A887F] focus-visible:outline-2 focus-visible:outline-[#FF5E2B] ${
                      errors.workEmail ? 'border-[#C93616]' : 'border-[#DEDCD3]'
                    }`}
                  />
                  {errors.workEmail && (
                    <p className="mt-1 text-[12.5px] text-[#B43B14]">{errors.workEmail}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-company"
                    className="block text-[13px] font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Organization
                  </label>
                  <input
                    id="req-company"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, companyName: e.target.value }));
                      if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: undefined }));
                    }}
                    placeholder="Senegambia Payments Ltd"
                    aria-invalid={Boolean(errors.companyName)}
                    className={`w-full bg-white border rounded-md px-3.5 py-2.5 text-[14px] text-[#1A1A1A] placeholder:text-[#8A887F] focus-visible:outline-2 focus-visible:outline-[#FF5E2B] ${
                      errors.companyName ? 'border-[#C93616]' : 'border-[#DEDCD3]'
                    }`}
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-[12.5px] text-[#B43B14]">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-volume"
                    className="block text-[13px] font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Expected monthly checks
                  </label>
                  <select
                    id="req-volume"
                    value={form.monthlyVolume}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, monthlyVolume: e.target.value }))
                    }
                    className="w-full bg-white border border-[#DEDCD3] rounded-md px-3.5 py-2.5 text-[14px] text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-[#FF5E2B]"
                  >
                    <option value="Under 25,000">Under 25,000</option>
                    <option value="25,000 – 100,000">25,000 – 100,000</option>
                    <option value="100,000 – 250,000">100,000 – 250,000</option>
                    <option value="250,000+">250,000+</option>
                  </select>
                </div>

                <fieldset>
                  <legend className="text-[13px] font-medium text-[#1A1A1A] mb-2">
                    Priority corridors
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {CORRIDOR_CHOICES.map((choice) => {
                      const active = form.corridors.includes(choice);
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => toggleCorridor(choice)}
                          aria-pressed={active}
                          className={`px-3 py-1.5 text-[13px] rounded-md border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white text-[#4B4B46] border-[#DEDCD3] hover:border-[#1A1A1A]'
                          }`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                  {errors.corridors && (
                    <p className="mt-1.5 text-[12.5px] text-[#B43B14]">{errors.corridors}</p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor="req-usecase"
                    className="block text-[13px] font-medium text-[#1A1A1A] mb-1.5"
                  >
                    Compliance workflow or notes (optional)
                  </label>
                  <textarea
                    id="req-usecase"
                    rows={3}
                    value={form.useCase}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, useCase: e.target.value }))
                    }
                    placeholder="Onboarding KYC, corporate UBO verification, residency requirements…"
                    className="w-full bg-white border border-[#DEDCD3] rounded-md px-3.5 py-2.5 text-[14px] text-[#1A1A1A] placeholder:text-[#8A887F] focus-visible:outline-2 focus-visible:outline-[#FF5E2B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FF5E2B] hover:bg-[#E14B1C] text-white text-[14px] font-semibold py-3 px-4 rounded-md transition-colors cursor-pointer mt-2"
                >
                  Submit API Key Request
                </button>
              </form>
            )
          ) : magicLinkSent ? (
            <div className="bg-white border border-[#DEDCD3] rounded-xl p-6">
              <CheckCircle2 className="w-8 h-8 text-[#D99B26] mb-4" aria-hidden="true" />
              <h3 className="font-display font-bold text-[19px] text-[#1A1A1A] mb-2">
                Sign-in preview ready
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#4B4B46] mb-5">
                A workspace sign-in link would be sent to <strong className="text-[#1A1A1A]">{signInEmail}</strong> when connected to your identity provider.
              </p>
              <button
                type="button"
                onClick={() => {
                  setMagicLinkSent(false);
                  setSignInEmail('');
                  onClose();
                }}
                className="w-full py-2.5 px-4 text-[13.5px] font-semibold text-white bg-[#1A1A1A] rounded-md cursor-pointer"
              >
                Return to App
              </button>
            </div>
          ) : (
            <form onSubmit={handleSignInSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="signin-email"
                  className="block text-[13px] font-medium text-[#1A1A1A] mb-1.5"
                >
                  Work email
                </label>
                <input
                  id="signin-email"
                  type="email"
                  value={signInEmail}
                  onChange={(e) => {
                    setSignInEmail(e.target.value);
                    if (signInError) setSignInError(null);
                  }}
                  placeholder="you@institution.com"
                  aria-invalid={Boolean(signInError)}
                  className={`w-full bg-white border rounded-md px-3.5 py-2.5 text-[14px] text-[#1A1A1A] placeholder:text-[#8A887F] focus-visible:outline-2 focus-visible:outline-[#FF5E2B] ${
                    signInError ? 'border-[#C93616]' : 'border-[#DEDCD3]'
                  }`}
                />
                {signInError && (
                  <p className="mt-1 text-[12.5px] text-[#B43B14]">{signInError}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#1A1A1A] hover:bg-[#30302C] text-white text-[14px] font-semibold py-3 px-4 rounded-md transition-colors cursor-pointer"
              >
                Continue with SSO / Email Link
              </button>

              <p className="text-[12.5px] leading-[1.55] text-[#66665F] pt-2">
                No account yet? Switch to <button type="button" onClick={() => onSwitchMode('api_key')} className="underline text-[#1A1A1A] cursor-pointer">Request API Key</button> to explore sandbox provisioning.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
