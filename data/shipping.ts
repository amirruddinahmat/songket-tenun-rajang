/** Orders at or above this subtotal (MYR) ship free. */
export const FREE_SHIPPING_THRESHOLD = 1500;

/** PLACEHOLDER rates (MYR) for the mock checkout: confirm with the courier before launch. */
export const REGIONS = [
  {
    name: "Semenanjung",
    fee: 35,
    states: [
      "Johor", "Kedah", "Kelantan", "Kuala Lumpur", "Melaka", "Negeri Sembilan", "Pahang",
      "Perak", "Perlis", "Pulau Pinang", "Putrajaya", "Selangor", "Terengganu",
    ],
  },
  { name: "Sarawak", fee: 15, states: ["Sarawak"] },
  { name: "Sabah", fee: 25, states: ["Sabah", "Labuan"] },
];

/** null until a state has been chosen */
export function shippingFee(subtotal: number, state: string): number | null {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return REGIONS.find((r) => r.states.includes(state))?.fee ?? null;
}
