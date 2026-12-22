interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#080E1A] border-t border-[#22304A] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#162033]">
          <div className="md:col-span-5 space-y-3">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-base font-bold text-[#F8FAFC] inline-block"
            >
              Silver Calculator
            </a>
            <p className="text-sm text-[#94A3B8] max-w-sm leading-relaxed">
              Instant client-side scrap and sterling silver melt value estimates in grams, troy ounces, and tola across USD and PKR.
            </p>
            <p className="text-xs text-[#64748B]">
              Estimates only. Silver prices and exchange rates are user-entered and are not live market feeds.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-[#CBD5E1]">Navigation</p>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li>
                <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-[#F8FAFC] transition-colors">
                  Calculator
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleNav(e, '/blog')} className="hover:text-[#F8FAFC] transition-colors">
                  Blog &amp; Guides
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleNav(e, '/about')} className="hover:text-[#F8FAFC] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="hover:text-[#F8FAFC] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#CBD5E1]">Legal &amp; Contact</p>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => handleNav(e, '/privacy')}
                  className="hover:text-[#F8FAFC] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="mailto:m.huzaifa1abid@gmail.com"
                  className="hover:text-[#F8FAFC] transition-colors font-mono-num text-xs sm:text-sm"
                >
                  m.huzaifa1abid@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>© 2026 Silver Calculator. Client-side utility with no external price APIs.</p>
          <p>1 troy oz = 31.1034768 g · 1 tola = 11.6638 g</p>
        </div>
      </div>
    </footer>
  );
}
