// Named ESM export used by the browser UI (`app.js`).
export function taxCalculator(income) {
    const n = Number(income);
    if (typeof n !== 'number' || !Number.isFinite(n)) {
        return NaN;
    }
    if (n <= 0) return 0;
    const brackets = [
        { limit: 10000, rate: 0.10 },
        { limit: 50000, rate: 0.15 },
        { limit: Infinity, rate: 0.20 }
    ];
    let tax = 0;
    let lower = 0;
    for (let i = 0; i < brackets.length; i++) {
        const upper = brackets[i].limit;
        const rate = brackets[i].rate;
        const taxable = Math.max(0, Math.min(n, upper) - lower);
        if (taxable > 0) tax += taxable * rate;
        lower = upper;
        if (n <= upper) break;
    }
    return tax;
}

// Note: there is a CommonJS CLI entry in `.dist/index.js` for Node usage.

