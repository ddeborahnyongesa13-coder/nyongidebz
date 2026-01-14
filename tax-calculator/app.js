
console.log('Tax Calculator App Loaded');
import { taxCalculator } from './taxCalculator.js';

const taxForm = document.getElementById('taxForm');
const incomeInputEl = document.getElementById('income');
const resultDisplay = document.getElementById('result');
// Currency formatter: Kenyan Shilling (KES), en-KE locale for proper symbol formatting.
const currencyFormatter = new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' });

taxForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const raw = (incomeInputEl.value || '').replace(/,/g, '').trim();
    const income = parseFloat(raw);
    if (!Number.isFinite(income) || income < 0) {
        resultDisplay.textContent = 'Please enter a valid non-negative income.';
        return;
    }

    const tax = taxCalculator(income);
    resultDisplay.textContent = `The calculated tax on an income of ${currencyFormatter.format(income)} is: ${currencyFormatter.format(tax)}`;
});