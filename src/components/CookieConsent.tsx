import { useEffect, useState } from 'react';

const CONSENT_KEY = 'silver_calculator_cookie_consent_v1';

interface CookieConsentProps {
  onNavigate: (path: string) => void;
}

export function CookieConsent({ onNavigate }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-0 inset-x-0 z-50 bg-[#080E1A] border-t border-[#334666]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
          This site uses browser localStorage to remember your cookie preference and calculator settings. No accounts or tracking scripts are active.{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy');
            }}
            className="text-[#F8FAFC] underline underline-offset-4 hover:text-[#CBD5E1]"
          >
            Read Privacy Policy
          </a>
        </p>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice('declined')}
            className="px-4 py-2 text-xs font-medium text-[#CBD5E1] bg-[#162033] hover:bg-[#22304A] border border-[#334666] rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="px-4 py-2 text-xs font-semibold text-[#080E1A] bg-[#CBD5E1] hover:bg-[#F8FAFC] rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
