export type WeightUnit = 'grams' | 'troy_oz' | 'tola';

export type CurrencyCode = 'USD' | 'PKR';

export type PurityOptionId =
  | 'sterling_925'
  | 'fine_999'
  | 'purity_900'
  | 'coin_900'
  | 'custom';

export interface PurityOption {
  id: PurityOptionId;
  label: string;
  shortLabel: string;
  percentage: number;
  note: string;
}

export interface SilverPreset {
  id: string;
  label: string;
  weight: string;
  unit: WeightUnit;
  purityId: PurityOptionId;
  customPurity?: string;
}

export interface CalculationResult {
  weightGrams: number;
  weightTroyOz: number;
  weightTola: number;
  purityPercent: number;
  pureSilverGrams: number;
  pureSilverTroyOz: number;
  spotPriceUsdPerOz: number;
  scrapPercent: number;
  pkrPerUsd: number;
  currency: CurrencyCode;
  meltValueUsd: number;
  scrapPayoutUsd: number;
  meltPerGramUsd: number;
  scrapPerGramUsd: number;
  meltPerTolaUsd: number;
  scrapPerTolaUsd: number;
  meltValueDisplay: number;
  scrapPayoutDisplay: number;
  meltPerGramDisplay: number;
  scrapPerGramDisplay: number;
  meltPerTolaDisplay: number;
  scrapPerTolaDisplay: number;
}

export interface ValidationErrors {
  weight?: string;
  customPurity?: string;
  spotPrice?: string;
  scrapPercent?: string;
  pkrRate?: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  sections: BlogSection[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}
