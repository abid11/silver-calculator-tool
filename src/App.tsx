import { useCallback, useEffect, useState } from 'react';
import { CookieConsent } from './components/CookieConsent';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { getBlogPostBySlug } from './data/blogPosts';
import { AboutPage } from './pages/AboutPage';
import { BlogListPage } from './pages/BlogListPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';

const SITE_ORIGIN = 'https://silver-calculator-tool.vercel.app';
const BASE_TITLE = 'Silver Calculator — Scrap & Sterling Silver Value';
const BASE_DESCRIPTION =
  'Calculate scrap and sterling silver melt value instantly using grams, troy ounces, or tola. Enter your silver price per troy ounce for USD or PKR payout estimates.';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

function getSeoMeta(path: string): { title: string; description: string; canonical: string } {
  if (path === '/') {
    return {
      title: BASE_TITLE,
      description: BASE_DESCRIPTION,
      canonical: `${SITE_ORIGIN}/`,
    };
  }
  if (path === '/blog') {
    return {
      title: 'Blog & Silver Valuation Guides — Silver Calculator',
      description:
        'Ten comprehensive guides on scrap silver calculation, sterling 925 purity, coin silver, hallmarks, dealer payouts, and silver price per tola in Pakistan.',
      canonical: `${SITE_ORIGIN}/blog`,
    };
  }
  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    const post = getBlogPostBySlug(slug);
    if (post) {
      return {
        title: `${post.title} — Silver Calculator`,
        description: post.metaDescription,
        canonical: `${SITE_ORIGIN}/blog/${post.slug}`,
      };
    }
    return {
      title: 'Article Not Found — Silver Calculator',
      description: BASE_DESCRIPTION,
      canonical: `${SITE_ORIGIN}/blog`,
    };
  }
  if (path === '/about') {
    return {
      title: 'About — Silver Calculator',
      description:
        'Learn how Silver Calculator computes melt values and scrap payouts locally in your browser using fixed gram, troy ounce, and tola standards.',
      canonical: `${SITE_ORIGIN}/about`,
    };
  }
  if (path === '/contact') {
    return {
      title: 'Contact — Silver Calculator',
      description: 'Reach Silver Calculator directly via email for questions or suggestions.',
      canonical: `${SITE_ORIGIN}/contact`,
    };
  }
  if (path === '/privacy') {
    return {
      title: 'Privacy Policy — Silver Calculator',
      description:
        'Privacy Policy detailing localStorage usage, cookie consent, and placeholder ad slots for Silver Calculator.',
      canonical: `${SITE_ORIGIN}/privacy`,
    };
  }
  return {
    title: BASE_TITLE,
    description: BASE_DESCRIPTION,
    canonical: `${SITE_ORIGIN}/`,
  };
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'))
  );

  const navigate = useCallback((toPath: string) => {
    const normalized = normalizePath(toPath);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = getSeoMeta(currentPath);
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', meta.canonical);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', meta.title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', meta.description);

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) canonicalTag.setAttribute('href', meta.canonical);
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/') {
      return <CalculatorPage onNavigate={navigate} />;
    }
    if (currentPath === '/blog') {
      return <BlogListPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.slice('/blog/'.length);
      return <BlogPostPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    if (currentPath === '/privacy') {
      return <PrivacyPage />;
    }
    // Fallback to home calculator for unknown clean paths
    return <CalculatorPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1220] text-[#E2E8F0]">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <CookieConsent onNavigate={navigate} />
    </div>
  );
}
