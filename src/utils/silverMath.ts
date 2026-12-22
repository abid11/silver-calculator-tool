import {
  CalculationResult,
  CurrencyCode,
  PurityOptionId,
  ValidationErrors,
  WeightUnit,
} from '../types/silver';

export const GRAMS_PER_TROY_OZ = 31.1034768;
export const GRAMS_PER_TOLA = 11.6638;

export const DEFAULT_SPOT_PRICE_USD = '31.50';
export const DEFAULT_SCRAP_PERCENT = '85';
export const DEFAULT_PKR_PER_USD = '280';

export function convertToGrams(weight: number, unit: WeightUnit): number {
  switch (unit) {
    case 'troy_oz':
      return weight * GRAMS_PER_TROY_OZ;
    case 'tola':
      return weight * GRAMS_PER_TOLA;
    default:
      return weight;
  }
}

export function getPurityPercent(
  purityId: PurityOptionId,
  customPurityInput: string
): number {
  switch (purityId) {
    case 'fine_999':
      return 99.9;
    case 'sterling_925':
      return 92.5;
    case 'purity_900':
    case 'coin_900':
      return 90.0;
    case 'custom': {
      const parsed = parseFloat(customPurityInput);
      return Number.isFinite(parsed) ? parsed : NaN;
    }
  }
}

export function validateCalculatorInputs(params: {
  weightInput: string;
  purityId: PurityOptionId;
  customPurityInput: string;
  spotPriceInput: string;
  scrapPercentInput: string;
  pkrRateInput: string;
  currency: CurrencyCode;
}): ValidationErrors {
  const errors: ValidationErrors = {};

  const w = parseFloat(params.weightInput);
  if (!params.weightInput.trim() || !Number.isFinite(w) || w <= 0) {
    errors.weight = 'Enter a weight greater than 0.';
  } else if (w > 1000000) {
    errors.weight = 'Enter a weight below 1,000,000 units.';
  }

  if (params.purityId === 'custom') {
    const p = parseFloat(params.customPurityInput);
    if (!params.customPurityInput.trim() || !Number.isFinite(p) || p <= 0 || p > 100) {
      errors.customPurity = 'Enter a purity percentage between 0.1 and 100.';
    }
  }

  const spot = parseFloat(params.spotPriceInput);
  if (!params.spotPriceInput.trim() || !Number.isFinite(spot) || spot <= 0) {
    errors.spotPrice = 'Enter a silver price per troy ounce greater than 0.';
  }

  const scrap = parseFloat(params.scrapPercentInput);
  if (!params.scrapPercentInput.trim() || !Number.isFinite(scrap) || scrap <= 0 || scrap > 100) {
    errors.scrapPercent = 'Enter a scrap estimate percentage between 1 and 100.';
  }

  if (params.currency === 'PKR') {
    const rate = parseFloat(params.pkrRateInput);
    if (!params.pkrRateInput.trim() || !Number.isFinite(rate) || rate <= 0) {
      errors.pkrRate = 'Enter a PKR-per-USD rate greater than 0.';
    }
  }

  return errors;
}

export function calculateSilverValue(params: {
  weight: number;
  unit: WeightUnit;
  purityPercent: number;
  spotPriceUsdPerOz: number;
  scrapPercent: number;
  pkrPerUsd: number;
  currency: CurrencyCode;
}): CalculationResult {
  const weightGrams = convertToGrams(params.weight, params.unit);
  const weightTroyOz = weightGrams / GRAMS_PER_TROY_OZ;
  const weightTola = weightGrams / GRAMS_PER_TOLA;

  const purityDecimal = params.purityPercent / 100;
  const pureSilverGrams = weightGrams * purityDecimal;
  const pureSilverTroyOz = pureSilverGrams / GRAMS_PER_TROY_OZ;

  const meltValueUsd = pureSilverTroyOz * params.spotPriceUsdPerOz;
  const scrapPayoutUsd = meltValueUsd * (params.scrapPercent / 100);

  // Per-gram and per-tola values for the selected alloy purity
  const pureUsdPerGram = params.spotPriceUsdPerOz / GRAMS_PER_TROY_OZ;
  const meltPerGramUsd = pureUsdPerGram * purityDecimal;
  const scrapPerGramUsd = meltPerGramUsd * (params.scrapPercent / 100);

  const meltPerTolaUsd = meltPerGramUsd * GRAMS_PER_TOLA;
  const scrapPerTolaUsd = scrapPerGramUsd * GRAMS_PER_TOLA;

  const fx = params.currency === 'PKR' ? params.pkrPerUsd : 1;

  return {
    weightGrams,
    weightTroyOz,
    weightTola,
    purityPercent: params.purityPercent,
    pureSilverGrams,
    pureSilverTroyOz,
    spotPriceUsdPerOz: params.spotPriceUsdPerOz,
    scrapPercent: params.scrapPercent,
    pkrPerUsd: params.pkrPerUsd,
    currency: params.currency,
    meltValueUsd,
    scrapPayoutUsd,
    meltPerGramUsd,
    scrapPerGramUsd,
    meltPerTolaUsd,
    scrapPerTolaUsd,
    meltValueDisplay: meltValueUsd * fx,
    scrapPayoutDisplay: scrapPayoutUsd * fx,
    meltPerGramDisplay: meltPerGramUsd * fx,
    scrapPerGramDisplay: scrapPerGramUsd * fx,
    meltPerTolaDisplay: meltPerTolaUsd * fx,
    scrapPerTolaDisplay: scrapPerTolaUsd * fx,
  };
}

export function formatMoney(amount: number, currency: CurrencyCode, decimals = 2): string {
  if (!Number.isFinite(amount)) {
    return currency === 'PKR' ? 'PKR 0.00' : '$0.00';
  }
  if (currency === 'PKR') {
    return `PKR ${amount.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}`;
  }
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function formatNum(value: number, decimals = 4): string {
  if (!Number.isFinite(value)) return '0';
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function getUnitLabel(unit: WeightUnit): string {
  switch (unit) {
    case 'troy_oz':
      return 'troy oz';
    case 'tola':
      return 'tola';
    default:
      return 'grams';
  }
}
