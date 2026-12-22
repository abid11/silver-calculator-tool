interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
      <section className="space-y-3 border-b border-[#22304A] pb-6">
        <p className="text-xs font-semibold text-[#94A3B8]">About Silver Calculator</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
          Transparent Silver Valuation Without Guesswork
        </h1>
        <p className="text-base text-[#CBD5E1] leading-relaxed">
          Silver Calculator is a free, browser-based utility built to help individuals, jewelers, estate executors, and bullion buyers calculate exact pure silver content, melt values, and estimated scrap payouts.
        </p>
      </section>

      <section className="space-y-4 text-[15px] sm:text-base text-[#CBD5E1] leading-relaxed">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">Why Manual Price Inputs?</h2>
        <p>
          Many online metal calculators display cached spot prices from unknown providers without disclosing when those numbers were last updated or what currency markup was applied. Silver Calculator intentionally puts you in control: you enter the current silver price per troy ounce and (when viewing PKR) the exact PKR-per-USD rate you choose to reference.
        </p>
        <p>
          Every formula executes locally in your browser. There are no user accounts, no hidden backend APIs, and no stale automated feeds claiming to be live market prices.
        </p>
      </section>

      <section className="space-y-4 text-[15px] sm:text-base text-[#CBD5E1] leading-relaxed">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">Standards &amp; Conversion Accuracy</h2>
        <div className="rounded-lg border border-[#22304A] bg-[#111A2C] p-5 space-y-2 text-sm font-mono-num">
          <p className="text-[#F8FAFC]">1 troy ounce (ozt) = 31.1034768 grams</p>
          <p className="text-[#F8FAFC]">1 tola (standard Pakistan / South Asia) = 11.6638 grams</p>
          <p className="text-[#CBD5E1]">Fine Silver 999 = 99.9% pure · Sterling 925 = 92.5% pure · Coin Silver = 90.0% pure</p>
        </div>
      </section>

      <section className="space-y-3 border-t border-[#22304A] pt-6">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">Questions or Suggestions</h2>
        <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          Have a suggestion for a purity preset, unit conversion, or guide topic? Reach out via our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="text-[#F8FAFC] underline underline-offset-4 hover:text-[#CBD5E1]"
          >
            Contact page
          </a>{' '}
          or email{' '}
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
  );
}
