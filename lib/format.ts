const number = new Intl.NumberFormat("en-MY", { maximumFractionDigits: 0 });

/** 1450 -> "RM 1,450" (non-breaking space). Render inside `tabular-nums`. */
export const formatRM = (amount: number) => `RM\u00a0${number.format(amount)}`;
