import { FaqEntry, PurityOption, SilverPreset } from '../types/silver';

export const PURITY_OPTIONS: PurityOption[] = [
  {
    id: 'sterling_925',
    label: 'Sterling 925 (92.5%)',
    shortLabel: 'Sterling 925',
    percentage: 92.5,
    note: 'Standard jewelry, hollowware, and flatware alloy.',
  },
  {
    id: 'fine_999',
    label: 'Fine 999 (99.9%)',
    shortLabel: 'Fine 999',
    percentage: 99.9,
    note: 'Bullion bars, rounds, and investment-grade coins.',
  },
  {
    id: 'purity_900',
    label: '900 Silver (90.0%)',
    shortLabel: '900',
    percentage: 90.0,
    note: 'Common industrial, decorative, and European alloy.',
  },
  {
    id: 'coin_900',
    label: 'Coin silver 900 (90.0%)',
    shortLabel: 'Coin silver 900',
    percentage: 90.0,
    note: 'Pre-1965 U.S. dimes, quarters, halves, and silver dollars.',
  },
  {
    id: 'custom',
    label: 'Custom %',
    shortLabel: 'Custom %',
    percentage: 80.0,
    note: 'Enter any purity from 0.1% to 100% manually.',
  },
];

export const SILVER_PRESETS: SilverPreset[] = [
  {
    id: 'ring-8g',
    label: 'Sterling Ring (8g)',
    weight: '8',
    unit: 'grams',
    purityId: 'sterling_925',
  },
  {
    id: 'flatware-45g',
    label: 'Sterling Spoon (45g)',
    weight: '45',
    unit: 'grams',
    purityId: 'sterling_925',
  },
  {
    id: 'one-tola-999',
    label: '1 Tola Fine (999)',
    weight: '1',
    unit: 'tola',
    purityId: 'fine_999',
  },
  {
    id: 'morgan-dollar',
    label: '90% Silver Dollar (26.73g)',
    weight: '26.73',
    unit: 'grams',
    purityId: 'coin_900',
  },
  {
    id: 'chain-100g',
    label: 'Heavy Chain (100g)',
    weight: '100',
    unit: 'grams',
    purityId: 'sterling_925',
  },
  {
    id: 'bar-10oz',
    label: '10 Troy Oz Bar (999)',
    weight: '10',
    unit: 'troy_oz',
    purityId: 'fine_999',
  },
];

export const PURITY_REFERENCE_TABLE = [
  {
    name: 'Fine Silver (Three Nines)',
    stamp: '.999 / 999 / FS',
    purity: '99.9%',
    commonItems: 'Bullion bars, rounds, sovereign investment coins',
    notes: 'Softest widely traded silver form; benchmarks global spot pricing.',
  },
  {
    name: 'Fine Silver (Four Nines)',
    stamp: '.9999 / 9999',
    purity: '99.99%',
    commonItems: 'Select sovereign coins and investment mint bars',
    notes: 'Refined to ultra-high purity; commands minimal extra melt value over .999.',
  },
  {
    name: 'Britannia Silver',
    stamp: '.958 / 958',
    purity: '95.8%',
    commonItems: 'Historic British silver plate and premium tableware',
    notes: 'Higher silver content than sterling; softer and slightly brighter finish.',
  },
  {
    name: 'Sterling Silver',
    stamp: '.925 / 925 / STER',
    purity: '92.5%',
    commonItems: 'Rings, chains, bracelets, flatware, tea sets',
    notes: 'Alloyed with 7.5% copper for durability. Most common scrap silver worldwide.',
  },
  {
    name: 'Coin Silver (U.S. Pre-1965)',
    stamp: '900 / COIN',
    purity: '90.0%',
    commonItems: 'Pre-1965 U.S. dimes, quarters, half dollars, dollars',
    notes: 'Also found in 19th-century American spoons and ceremonial vessels.',
  },
  {
    name: 'European / Continental Silver',
    stamp: '.800 / 800',
    purity: '80.0%',
    commonItems: 'Antique German, Italian, French, and Swiss flatware',
    notes: 'Frequently accompanied by crescent, crown, or Minerva assay marks.',
  },
  {
    name: 'U.S. 40% Silver Half Dollars',
    stamp: '1965-1970',
    purity: '40.0%',
    commonItems: '1965-1970 Kennedy half dollars (clad silver)',
    notes: 'Contains 40% silver by gross weight; use Custom % = 40 in the calculator.',
  },
  {
    name: 'Silver Plated (Not Solid)',
    stamp: 'EPNS / EP / Silverplate',
    purity: '< 1% (Plating)',
    commonItems: 'Electroplated nickel silver trays and hollowware',
    notes: 'Microscopically thin coating over brass or copper; minimal scrap value.',
  },
];

export const CALCULATOR_FAQS: FaqEntry[] = [
  {
    question: 'How is scrap silver melt value calculated?',
    answer:
      'Convert the item weight into grams, multiply by the purity decimal (for example, 0.925 for sterling silver), divide by 31.1034768 to find pure silver troy ounces, and multiply by the silver price per troy ounce you enter. Apply a scrap payout percentage (commonly 70% to 90%) to estimate what a dealer may offer.',
  },
  {
    question: 'How many grams are in 1 tola and 1 troy ounce of silver?',
    answer:
      'One standard precious-metal troy ounce equals 31.1034768 grams, and one standard tola used in Pakistan and South Asia equals 11.6638 grams.',
  },
  {
    question: 'Does Silver Calculator use live market silver prices?',
    answer:
      'No. Silver Calculator runs entirely in your browser without external price APIs. You manually enter your current silver price per troy ounce and PKR-per-USD exchange rate so you always know which numbers are used.',
  },
  {
    question: 'What is the difference between sterling 925 and fine 999 silver?',
    answer:
      'Fine 999 silver is 99.9% pure silver and is typically used in bullion bars and investment coins. Sterling 925 silver is 92.5% pure silver alloyed with 7.5% other metals (usually copper) to improve strength for jewelry and flatware.',
  },
  {
    question: 'Why is scrap silver payout lower than melt value?',
    answer:
      'Local jewelers, pawn shops, and refineries pay a percentage of melt value to cover assay testing, refining costs, shipping, security, and operating margin. Comparing quotes from multiple buyers helps you secure a stronger payout percentage.',
  },
  {
    question: 'How do I estimate silver price per tola in PKR?',
    answer:
      'Switch the currency toggle to PKR, enter your current silver price per troy ounce in USD and your current PKR-per-USD exchange rate, select 1 tola as the weight, and choose your silver purity. The calculator displays the melt value and estimated scrap payout per tola automatically.',
  },
];
