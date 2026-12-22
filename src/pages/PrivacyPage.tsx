export function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
      <section className="space-y-3 border-b border-[#22304A] pb-6">
        <p className="text-xs font-semibold text-[#94A3B8]">Privacy Policy · Updated December 2026</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-base text-[#CBD5E1] leading-relaxed">
          Silver Calculator is a client-side web application designed with minimal data handling. We do not require accounts, passwords, or personal information to use the calculator or read any guide.
        </p>
      </section>

      <div className="space-y-6 text-[15px] sm:text-base text-[#CBD5E1] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">1. Local Browser Storage</h2>
          <p>
            To keep your workflow convenient, Silver Calculator stores your last-entered calculator settings (weight, unit, purity, currency choice, silver price, scrap estimate percentage, and PKR rate) and your cookie banner preference in your browser’s localStorage. This data stays on your device and is never transmitted to a server owned by Silver Calculator.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">2. Advertising Slots</h2>
          <p>
            This application includes clearly labeled placeholder areas marked "Advertisement" prepared for future Google AdSense integration. No active ad publisher ID, third-party advertising cookie, or external ad script is currently loaded in this version. If advertising is enabled later, this Privacy Policy will be updated accordingly to explain Google AdSense cookie disclosures and opt-out controls.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">3. External Links and Email</h2>
          <p>
            If you choose to click our email link (mailto:m.huzaifa1abid@gmail.com), your device opens your preferred email client directly. Any information you choose to send by email is used solely to reply to your inquiry.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">4. Clearing Your Saved Preferences</h2>
          <p>
            You may remove saved calculator settings or reset your cookie choice at any time by clearing your browser’s site data/localStorage for this domain, or by clicking the Reset button inside the calculator.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">5. Contact</h2>
          <p>
            Questions regarding this policy can be sent to{' '}
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="text-[#F8FAFC] underline underline-offset-4 font-mono-num text-sm"
            >
              m.huzaifa1abid@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
