import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Copy, RotateCcw } from 'lucide-react';
import { AdSlot } from '../components/AdSlot';
import { BLOG_POSTS } from '../data/blogPosts';
import {
  CALCULATOR_FAQS,
  PURITY_OPTIONS,
  PURITY_REFERENCE_TABLE,
  SILVER_PRESETS,
} from '../data/referenceData';
import { CurrencyCode, PurityOptionId, SilverPreset, WeightUnit } from '../types/silver';
import {
  DEFAULT_PKR_PER_USD,
  DEFAULT_SCRAP_PERCENT,
  DEFAULT_SPOT_PRICE_USD,
  GRAMS_PER_TOLA,
  GRAMS_PER_TROY_OZ,
  calculateSilverValue,
  formatMoney,
  formatNum,
  getPurityPercent,
  getUnitLabel,
  validateCalculatorInputs,
} from '../utils/silverMath';

const SETTINGS_STORAGE_KEY = 'silver_calculator_settings_v1';

interface SavedSettings {
  weightInput: string;
  unit: WeightUnit;
  purityId: PurityOptionId;
  customPurityInput: string;
  spotPriceInput: string;
  scrapPercentInput: string;
  currency: CurrencyCode;
  pkrRateInput: string;
}

const DEFAULT_SETTINGS: SavedSettings = {
  weightInput: '100',
  unit: 'grams',
  purityId: 'sterling_925',
  customPurityInput: '80',
  spotPriceInput: DEFAULT_SPOT_PRICE_USD,
  scrapPercentInput: DEFAULT_SCRAP_PERCENT,
  currency: 'USD',
  pkrRateInput: DEFAULT_PKR_PER_USD,
};

function loadSettings(): SavedSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<SavedSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

interface CalculatorPageProps {
  onNavigate: (path: string) => void;
}

export function CalculatorPage({ onNavigate }: CalculatorPageProps) {
  const [settings, setSettings] = useState<SavedSettings>(() => loadSettings());
  const [copied, setCopied] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  const updateField = <K extends keyof SavedSettings>(key: K, value: SavedSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    if (key === 'weightInput' || key === 'unit' || key === 'purityId' || key === 'customPurityInput') {
      setActivePresetId(null);
    }
  };

  const errors = useMemo(
    () =>
      validateCalculatorInputs({
        weightInput: settings.weightInput,
        purityId: settings.purityId,
        customPurityInput: settings.customPurityInput,
        spotPriceInput: settings.spotPriceInput,
        scrapPercentInput: settings.scrapPercentInput,
        pkrRateInput: settings.pkrRateInput,
        currency: settings.currency,
      }),
    [settings]
  );

  const hasErrors = Object.keys(errors).length > 0;

  const result = useMemo(() => {
    if (hasErrors) return null;
    const weight = parseFloat(settings.weightInput);
    const purityPercent = getPurityPercent(settings.purityId, settings.customPurityInput);
    const spotPriceUsdPerOz = parseFloat(settings.spotPriceInput);
    const scrapPercent = parseFloat(settings.scrapPercentInput);
    const pkrPerUsd = parseFloat(settings.pkrRateInput) || 280;

    return calculateSilverValue({
      weight,
      unit: settings.unit,
      purityPercent,
      spotPriceUsdPerOz,
      scrapPercent,
      pkrPerUsd,
      currency: settings.currency,
    });
  }, [hasErrors, settings]);

  const selectedPurityOption =
    PURITY_OPTIONS.find((p) => p.id === settings.purityId) ?? PURITY_OPTIONS[0];

  const handleApplyPreset = (preset: SilverPreset) => {
    setSettings((prev) => ({
      ...prev,
      weightInput: preset.weight,
      unit: preset.unit,
      purityId: preset.purityId,
      customPurityInput: preset.customPurity ?? prev.customPurityInput,
    }));
    setActivePresetId(preset.id);
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    setActivePresetId(null);
    setCopied(false);
  };

  const handleCopyResult = async () => {
    if (!result) return;
    const summary = [
      'Silver Calculator — Scrap & Sterling Silver Value',
      `Input: ${settings.weightInput} ${getUnitLabel(settings.unit)} at ${selectedPurityOption.shortLabel} (${result.purityPercent}%)`,
      `Spot Price Entered: $${formatNum(result.spotPriceUsdPerOz, 2)} / troy oz (not live)`,
      result.currency === 'PKR' ? `PKR per USD Rate Entered: ${result.pkrPerUsd} (not live)` : '',
      `Pure Silver Content: ${formatNum(result.pureSilverGrams, 2)} g (${formatNum(result.pureSilverTroyOz, 4)} troy oz)`,
      `Melt Value (100%): ${formatMoney(result.meltValueDisplay, result.currency)}`,
      `Estimated Scrap Payout (${result.scrapPercent}%): ${formatMoney(result.scrapPayoutDisplay, result.currency)}`,
      `Per Gram (Melt / Scrap): ${formatMoney(result.meltPerGramDisplay, result.currency)} / ${formatMoney(result.scrapPerGramDisplay, result.currency)}`,
      `Per Tola (Melt / Scrap): ${formatMoney(result.meltPerTolaDisplay, result.currency)} / ${formatMoney(result.scrapPerTolaDisplay, result.currency)}`,
      'Estimate only. Verify actual payout with a local jeweler or refiner.',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      // Fallback ignored in restricted frames
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Compact Hero Heading */}
      <section className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold text-[#94A3B8] tracking-wide">
          Grams · Troy Ounces · Tola · USD &amp; PKR
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#F8FAFC] leading-[1.12] text-balance">
          Silver Calculator — Scrap &amp; Sterling Silver Value
        </h1>
        <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
          Calculate pure silver weight, melt value, and estimated dealer scrap payout in seconds. Enter your own silver price per troy ounce and exchange rate — all calculations run privately in your browser.
        </p>
      </section>

      {/* Main Calculator Panel */}
      <section id="calculator" aria-label="Silver value calculator" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Inputs */}
        <div className="lg:col-span-7 rounded-lg border border-[#22304A] bg-[#111A2C] p-5 sm:p-6 space-y-6">
          {/* Currency Toggle & Presets Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#22304A]">
            <div className="space-y-0.5">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                Enter Silver Details
              </h2>
              <p className="text-xs text-[#94A3B8]">
                1 troy oz = 31.1034768 g · 1 tola = 11.6638 g
              </p>
            </div>

            {/* USD / PKR Currency Segmented Control */}
            <div
              role="group"
              aria-label="Display currency"
              className="inline-flex items-center p-1 bg-[#080E1A] border border-[#22304A] rounded-md self-start"
            >
              {(['USD', 'PKR'] as CurrencyCode[]).map((code) => {
                const active = settings.currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => updateField('currency', code)}
                    className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                      active
                        ? 'bg-[#CBD5E1] text-[#080E1A]'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Presets */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#94A3B8]">Quick Presets</span>
            <div className="flex flex-wrap gap-2">
              {SILVER_PRESETS.map((preset) => {
                const active = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#162033] border-[#CBD5E1] text-[#F8FAFC]'
                        : 'bg-[#0B1220] border-[#22304A] text-[#CBD5E1] hover:border-[#334666] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weight & Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-7 space-y-1.5">
              <label
                htmlFor="silver-weight-input"
                className="block text-xs font-medium text-[#CBD5E1]"
              >
                Silver Weight
              </label>
              <input
                id="silver-weight-input"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={settings.weightInput}
                onChange={(e) => updateField('weightInput', e.target.value)}
                placeholder="e.g. 100"
                aria-invalid={Boolean(errors.weight)}
                className={`w-full px-3.5 py-2.5 text-base font-mono-num bg-[#080E1A] border rounded-md text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none ${
                  errors.weight
                    ? 'border-[#F87171] focus:border-[#F87171]'
                    : 'border-[#22304A] focus:border-[#CBD5E1]'
                }`}
              />
              {errors.weight && (
                <p className="text-xs text-[#FCA5A5]" role="alert">
                  {errors.weight}
                </p>
              )}
            </div>

            <div className="sm:col-span-5 space-y-1.5">
              <label htmlFor="silver-unit-select" className="block text-xs font-medium text-[#CBD5E1]">
                Weight Unit
              </label>
              <select
                id="silver-unit-select"
                value={settings.unit}
                onChange={(e) => updateField('unit', e.target.value as WeightUnit)}
                className="w-full px-3.5 py-2.5 text-base bg-[#080E1A] border border-[#22304A] focus:border-[#CBD5E1] focus:outline-none rounded-md text-[#F8FAFC] cursor-pointer"
              >
                <option value="grams">Grams (g)</option>
                <option value="troy_oz">Troy Ounces (ozt)</option>
                <option value="tola">Tola (11.6638 g)</option>
              </select>
            </div>
          </div>

          {/* Purity Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className={settings.purityId === 'custom' ? 'sm:col-span-7 space-y-1.5' : 'sm:col-span-12 space-y-1.5'}>
              <label htmlFor="silver-purity-select" className="block text-xs font-medium text-[#CBD5E1]">
                Silver Purity / Hallmark
              </label>
              <select
                id="silver-purity-select"
                value={settings.purityId}
                onChange={(e) => updateField('purityId', e.target.value as PurityOptionId)}
                className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-[#080E1A] border border-[#22304A] focus:border-[#CBD5E1] focus:outline-none rounded-md text-[#F8FAFC] cursor-pointer"
              >
                {PURITY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-[#94A3B8]">{selectedPurityOption.note}</p>
            </div>

            {settings.purityId === 'custom' && (
              <div className="sm:col-span-5 space-y-1.5">
                <label
                  htmlFor="silver-custom-purity"
                  className="block text-xs font-medium text-[#CBD5E1]"
                >
                  Custom Purity (%)
                </label>
                <input
                  id="silver-custom-purity"
                  type="number"
                  inputMode="decimal"
                  min="0.1"
                  max="100"
                  step="any"
                  value={settings.customPurityInput}
                  onChange={(e) => updateField('customPurityInput', e.target.value)}
                  placeholder="e.g. 80"
                  aria-invalid={Boolean(errors.customPurity)}
                  className={`w-full px-3.5 py-2.5 text-base font-mono-num bg-[#080E1A] border rounded-md text-[#F8FAFC] focus:outline-none ${
                    errors.customPurity
                      ? 'border-[#F87171] focus:border-[#F87171]'
                      : 'border-[#22304A] focus:border-[#CBD5E1]'
                  }`}
                />
                {errors.customPurity && (
                  <p className="text-xs text-[#FCA5A5]" role="alert">
                    {errors.customPurity}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Spot Price & Scrap Payout % */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-7 space-y-1.5">
              <label
                htmlFor="silver-spot-price"
                className="block text-xs font-medium text-[#CBD5E1]"
              >
                Enter current silver price per troy ounce
              </label>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-mono-num text-[#94A3B8]"
                >
                  $
                </span>
                <input
                  id="silver-spot-price"
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  step="0.01"
                  value={settings.spotPriceInput}
                  onChange={(e) => updateField('spotPriceInput', e.target.value)}
                  aria-invalid={Boolean(errors.spotPrice)}
                  className={`w-full pl-8 pr-16 py-2.5 text-base font-mono-num bg-[#080E1A] border rounded-md text-[#F8FAFC] focus:outline-none ${
                    errors.spotPrice
                      ? 'border-[#F87171] focus:border-[#F87171]'
                      : 'border-[#22304A] focus:border-[#CBD5E1]'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#64748B]"
                >
                  USD / ozt
                </span>
              </div>
              {errors.spotPrice ? (
                <p className="text-xs text-[#FCA5A5]" role="alert">
                  {errors.spotPrice}
                </p>
              ) : (
                <p className="text-xs text-[#94A3B8]">
                  Manual entry only — not a live market price.
                </p>
              )}
            </div>

            <div className="sm:col-span-5 space-y-1.5">
              <label
                htmlFor="silver-scrap-pct"
                className="block text-xs font-medium text-[#CBD5E1]"
              >
                Scrap Estimate (%)
              </label>
              <div className="relative">
                <input
                  id="silver-scrap-pct"
                  type="number"
                  inputMode="decimal"
                  min="1"
                  max="100"
                  step="1"
                  value={settings.scrapPercentInput}
                  onChange={(e) => updateField('scrapPercentInput', e.target.value)}
                  aria-invalid={Boolean(errors.scrapPercent)}
                  className={`w-full pl-3.5 pr-9 py-2.5 text-base font-mono-num bg-[#080E1A] border rounded-md text-[#F8FAFC] focus:outline-none ${
                    errors.scrapPercent
                      ? 'border-[#F87171] focus:border-[#F87171]'
                      : 'border-[#22304A] focus:border-[#CBD5E1]'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-mono-num text-[#94A3B8]"
                >
                  %
                </span>
              </div>
              {errors.scrapPercent ? (
                <p className="text-xs text-[#FCA5A5]" role="alert">
                  {errors.scrapPercent}
                </p>
              ) : (
                <p className="text-xs text-[#94A3B8]">Typical dealers pay 70%–90%.</p>
              )}
            </div>
          </div>

          {/* Editable PKR Rate (shown when PKR active) */}
          {settings.currency === 'PKR' && (
            <div className="pt-4 border-t border-[#22304A] space-y-1.5 max-w-sm">
              <label htmlFor="pkr-usd-rate" className="block text-xs font-medium text-[#CBD5E1]">
                Editable PKR-per-USD Exchange Rate
              </label>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono-num text-[#94A3B8]"
                >
                  PKR
                </span>
                <input
                  id="pkr-usd-rate"
                  type="number"
                  inputMode="decimal"
                  min="1"
                  step="0.1"
                  value={settings.pkrRateInput}
                  onChange={(e) => updateField('pkrRateInput', e.target.value)}
                  aria-invalid={Boolean(errors.pkrRate)}
                  className={`w-full pl-12 pr-20 py-2.5 text-base font-mono-num bg-[#080E1A] border rounded-md text-[#F8FAFC] focus:outline-none ${
                    errors.pkrRate
                      ? 'border-[#F87171] focus:border-[#F87171]'
                      : 'border-[#22304A] focus:border-[#CBD5E1]'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#64748B]"
                >
                  per 1 USD
                </span>
              </div>
              {errors.pkrRate ? (
                <p className="text-xs text-[#FCA5A5]" role="alert">
                  {errors.pkrRate}
                </p>
              ) : (
                <p className="text-xs text-[#94A3B8]">
                  Editable reference rate (default 280) — not fetched live.
                </p>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#22304A]">
            <button
              type="button"
              disabled={!result}
              onClick={handleCopyResult}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#080E1A] bg-[#CBD5E1] hover:bg-[#F8FAFC] disabled:bg-[#22304A] disabled:text-[#64748B] disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer min-h-[42px]"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Result Copied' : 'Copy Result'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#CBD5E1] bg-[#0B1220] hover:bg-[#162033] border border-[#22304A] rounded-md transition-colors cursor-pointer min-h-[42px]"
            >
              <RotateCcw size={15} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Right: Instant Outputs */}
        <div className="lg:col-span-5 rounded-lg border border-[#334666] bg-[#162033] p-5 sm:p-6 space-y-6">
          <div className="space-y-1 pb-4 border-b border-[#22304A]">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Estimated Value Summary
            </h2>
            <p className="text-xs text-[#94A3B8]">
              {result
                ? `${formatNum(result.weightGrams, 2)} g gross · ${result.purityPercent}% pure silver`
                : 'Fix the highlighted input values to view calculations.'}
            </p>
          </div>

          {result ? (
            <div className="space-y-6">
              {/* Primary Highlight: Melt & Scrap Payout */}
              <div className="space-y-4">
                <div className="rounded-md bg-[#0B1220] border border-[#22304A] p-4 space-y-1">
                  <p className="text-xs font-medium text-[#94A3B8]">
                    Estimated Scrap Payout ({result.scrapPercent}% of Melt)
                  </p>
                  <p className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] font-mono-num tracking-tight">
                    {formatMoney(result.scrapPayoutDisplay, result.currency)}
                  </p>
                </div>

                <div className="flex items-baseline justify-between px-1">
                  <span className="text-sm text-[#CBD5E1]">Melt Value (100% Pure Value)</span>
                  <span className="text-xl font-bold text-[#CBD5E1] font-mono-num">
                    {formatMoney(result.meltValueDisplay, result.currency)}
                  </span>
                </div>
              </div>

              {/* Breakdown Rows */}
              <dl className="divide-y divide-[#22304A] border-t border-b border-[#22304A] text-sm">
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#94A3B8]">Pure Silver (Grams)</dt>
                  <dd className="font-mono-num font-semibold text-[#F8FAFC]">
                    {formatNum(result.pureSilverGrams, 4)} g
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#94A3B8]">Pure Silver (Troy Oz)</dt>
                  <dd className="font-mono-num font-semibold text-[#F8FAFC]">
                    {formatNum(result.pureSilverTroyOz, 5)} ozt
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#94A3B8]">Per Gram (Melt / Scrap)</dt>
                  <dd className="font-mono-num text-[#E2E8F0] text-right">
                    {formatMoney(result.meltPerGramDisplay, result.currency)} /{' '}
                    <span className="font-semibold text-[#F8FAFC]">
                      {formatMoney(result.scrapPerGramDisplay, result.currency)}
                    </span>
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#94A3B8]">Per Tola (Melt / Scrap)</dt>
                  <dd className="font-mono-num text-[#E2E8F0] text-right">
                    {formatMoney(result.meltPerTolaDisplay, result.currency)} /{' '}
                    <span className="font-semibold text-[#F8FAFC]">
                      {formatMoney(result.scrapPerTolaDisplay, result.currency)}
                    </span>
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#94A3B8]">Gross Weight Equivalents</dt>
                  <dd className="font-mono-num text-xs text-[#CBD5E1] text-right">
                    {formatNum(result.weightGrams, 2)} g · {formatNum(result.weightTroyOz, 4)} ozt ·{' '}
                    {formatNum(result.weightTola, 3)} tola
                  </dd>
                </div>
              </dl>

              {/* Step-by-Step Formula */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold text-[#CBD5E1]">Step-by-Step Formula</h3>
                <ol className="space-y-2 text-xs text-[#CBD5E1] font-mono-num bg-[#0B1220] border border-[#22304A] rounded-md p-4 leading-relaxed">
                  <li>
                    1. Gross weight in grams: {settings.weightInput} {getUnitLabel(settings.unit)} ={' '}
                    {formatNum(result.weightGrams, 4)} g
                  </li>
                  <li>
                    2. Pure silver grams: {formatNum(result.weightGrams, 4)} ×{' '}
                    {(result.purityPercent / 100).toFixed(4)} = {formatNum(result.pureSilverGrams, 4)} g
                  </li>
                  <li>
                    3. Pure troy oz: {formatNum(result.pureSilverGrams, 4)} ÷ {GRAMS_PER_TROY_OZ} ={' '}
                    {formatNum(result.pureSilverTroyOz, 5)} ozt
                  </li>
                  <li>
                    4. Melt (USD): {formatNum(result.pureSilverTroyOz, 5)} × $
                    {formatNum(result.spotPriceUsdPerOz, 2)} = ${formatNum(result.meltValueUsd, 2)}
                  </li>
                  {result.currency === 'PKR' && (
                    <li>
                      5. Convert to PKR: ${formatNum(result.meltValueUsd, 2)} × {result.pkrPerUsd} ={' '}
                      {formatMoney(result.meltValueDisplay, 'PKR')}
                    </li>
                  )}
                  <li>
                    {result.currency === 'PKR' ? '6.' : '5.'} Scrap payout ({result.scrapPercent}%):{' '}
                    {formatMoney(result.meltValueDisplay, result.currency)} ×{' '}
                    {(result.scrapPercent / 100).toFixed(2)} ={' '}
                    {formatMoney(result.scrapPayoutDisplay, result.currency)}
                  </li>
                </ol>
              </div>
            </div>
          ) : (
            <div className="rounded-md bg-[#0B1220] border border-[#22304A] p-6 text-center">
              <p className="text-sm text-[#94A3B8]">
                Please correct the input error(s) on the left to calculate accurate silver values.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Ad Slot 1 */}
      <AdSlot slotType="horizontal" />

      {/* Purity Reference Table */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#F8FAFC] tracking-tight">
            Silver Purity &amp; Hallmark Reference Table
          </h2>
          <p className="text-sm text-[#94A3B8]">
            Use these common fineness stamps to select the right purity percentage before weighing.
          </p>
        </div>

        <div className="rounded-lg border border-[#22304A] bg-[#111A2C] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#080E1A] border-b border-[#22304A] text-xs font-semibold text-[#CBD5E1]">
                  <th className="py-3.5 px-5">Silver Grade</th>
                  <th className="py-3.5 px-4">Common Stamps</th>
                  <th className="py-3.5 px-4 text-right">Purity</th>
                  <th className="py-3.5 px-4">Typical Items</th>
                  <th className="py-3.5 px-5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#22304A] text-sm">
                {PURITY_REFERENCE_TABLE.map((row) => (
                  <tr key={row.name} className="hover:bg-[#162033] transition-colors">
                    <td className="py-3.5 px-5 font-medium text-[#F8FAFC] whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="py-3.5 px-4 font-mono-num text-xs text-[#CBD5E1] whitespace-nowrap">
                      {row.stamp}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-num font-semibold text-[#F8FAFC] whitespace-nowrap">
                      {row.purity}
                    </td>
                    <td className="py-3.5 px-4 text-[#CBD5E1] min-w-[200px]">{row.commonItems}</td>
                    <td className="py-3.5 px-5 text-xs text-[#94A3B8] min-w-[220px]">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-xs text-[#94A3B8] font-mono-num">
          Fixed conversion constants used: 1 troy ounce = {GRAMS_PER_TROY_OZ} g · 1 tola ={' '}
          {GRAMS_PER_TOLA} g · 1 troy ounce = {formatNum(GRAMS_PER_TROY_OZ / GRAMS_PER_TOLA, 4)} tola
        </p>
      </section>

      {/* Featured Guides Preview */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#F8FAFC] tracking-tight">
              Scrap &amp; Sterling Silver Guides
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Practical articles on hallmarks, dealer payouts, coin silver, and Pakistani tola pricing.
            </p>
          </div>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-[#F8FAFC] whitespace-nowrap shrink-0"
          >
            <span>Browse all 10 guides</span>
            <ArrowRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <article
              key={post.slug}
              className="rounded-lg border border-[#22304A] bg-[#111A2C] p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <p className="text-xs text-[#94A3B8]">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="font-display text-base font-semibold text-[#F8FAFC] leading-snug">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="hover:underline underline-offset-4"
                  >
                    {post.title}
                  </a>
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{post.excerpt}</p>
              </div>

              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${post.slug}`);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CBD5E1] hover:text-[#F8FAFC]"
              >
                <span>Read guide</span>
                <ArrowRight size={13} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#F8FAFC] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#94A3B8]">
            Common questions about melt calculations, scrap dealer payouts, and unit conversions.
          </p>
        </div>

        <div className="border-y border-[#22304A] divide-y divide-[#22304A]">
          {CALCULATOR_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-medium text-[#F8FAFC] group-hover:text-[#CBD5E1] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[#94A3B8] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#F8FAFC]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm text-[#CBD5E1] leading-relaxed max-w-3xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="rounded-lg border border-[#22304A] bg-[#0E1626] p-5 space-y-1.5">
        <h2 className="text-sm font-semibold text-[#F8FAFC]">Important Estimate Disclaimer</h2>
        <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
          All outputs generated by Silver Calculator are informational estimates based strictly on the weight, purity, silver price per troy ounce, scrap percentage, and PKR-per-USD rate that you enter. This tool does not provide live market quotes, financial advice, or binding purchase offers. Actual payouts depend on verified alloy assay, refining fees, stones or non-silver components, and local dealer terms. Always confirm final weights and purity with a reputable jeweler, coin shop, or refiner.
        </p>
      </section>
    </div>
  );
}
