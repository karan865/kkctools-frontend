export interface FaqItem {
  q: string;
  a: string;
}

export interface RelatedCalculatorLink {
  label: string;
  href: string;
  description: string;
  live: boolean;
}

export const TILE_FAQS: FaqItem[] = [
  {
    q: 'How do I calculate how many tiles I need?',
    a: 'To calculate how many tiles you need: (1) Find your surface area in square inches (Length in inches × Width in inches) or square feet. (2) Calculate the face area of a single tile in square inches (Tile Length × Tile Width). (3) Divide total surface area by single tile area to get base tiles. (4) Add 10% to 20% waste allowance for cuts, borders, and breakage. Grout joint width is not subtracted from the tile count because the waste factor covers minor joint differences.',
  },
  {
    q: 'How much tile do I need for my project?',
    a: 'To determine how much tile you need, calculate the net square footage of all surfaces (walls or floors) and add a pattern waste factor: 10% for straight grid, 12% for running bond, 15% for diagonal diamond, and 20% for herringbone. Then divide total gross square feet by the square footage per box printed on your chosen tile packaging.',
  },
  {
    q: 'How many 12x12 tiles do I need for a 100 square foot room?',
    a: 'A standard 12" × 12" tile covers exactly 1.0 square foot. For a 100 square foot room, you need 100 base tiles. With a standard 10% waste allowance for cuts along the walls, you should order 110 tiles (which equals 11 standard 10-tile boxes). For a diagonal pattern (15% waste), order 115 tiles; for herringbone (20% waste), order 120 tiles.',
  },
  {
    q: 'How much does professional tile installation cost per square foot?',
    a: 'Professional tile installation cost per square foot generally ranges from $5 to $15 per square foot of net surface area for straightforward floor installations. Complex patterns like diagonal or herringbone add about a 20% labor surge ($6 to $18/sq ft). Shower walls, waterproofing membranes, and custom niche prep can increase total labor to $10 to $25 per square foot. In 2026 cost guides, total all-in costs (labor plus mid-range materials) typically run $9 to $25 per square foot.',
  },
  {
    q: 'How many 3x6 subway tiles per square foot?',
    a: 'There are exactly 8 subway tiles (3" × 6") in one square foot. In a subway tile calculator estimate: multiply your square footage by 8. For a 100 square foot backsplash or shower surround, you need 800 base tiles, or 880 tiles with a 10% grid waste factor (896 tiles at 12% running bond).',
  },
];

export const RELATED_TILE_TOOLS: RelatedCalculatorLink[] = [
  {
    label: 'Square Footage Calculator',
    href: '/square-footage-calculator/',
    description: 'Calculate room area, multi-room totals, irregular room geometry, and material square footage.',
    live: true,
  },
  {
    label: 'Linear Foot Calculator',
    href: '/linear-foot-calculator/',
    description: 'Calculate perimeters for baseboards, transition strips, tile edging trims, and bullnose borders.',
    live: true,
  },
  {
    label: 'Paint Cost Calculator',
    href: '/paint-cost-calculator/',
    description: 'Estimate primer and moisture-resistant ceiling paint for bathroom walls and wet-area renovations.',
    live: true,
  },
  {
    label: 'Construction Estimate Template',
    href: '/construction-estimate-template/',
    description: 'Create itemized contractor bids, remodeling estimates, and material invoices.',
    live: true,
  },
  {
    label: 'Laminate Flooring Calculator',
    href: '/laminate-flooring-calculator/',
    description: 'Calculate floating laminate planks, underlayment rolls, and waste for living areas and bedrooms.',
    live: true,
  },
];
