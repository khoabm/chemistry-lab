const subscriptDigits = '₀₁₂₃₄₅₆₇₈₉'

// Presentation only: converts atom-count digits (following a letter or a closing bracket)
// to Unicode subscripts. Leading coefficients such as "2NaOH" or "·5H2O" keep normal digits.
export function formatFormula(text: string): string {
  return text.replace(/([A-Za-z)])(\d+)/g, (_, before: string, digits: string) =>
    before + [...digits].map((digit) => subscriptDigits[Number(digit)]).join(''))
}
