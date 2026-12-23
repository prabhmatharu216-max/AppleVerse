/**
 * Utility functions for currency formatting in Indian Rupees (INR - ₹)
 */

export const formatINR = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) return '₹0';
  const num = Number(amount);
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
};

export const formatINRWithDecimals = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) return '₹0.00';
  const num = Number(amount);
  return `₹${num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatMonthlyINR = (amount, months = 24) => {
  if (amount === undefined || amount === null || isNaN(amount)) return '₹0/mo.';
  const monthly = Math.round(Number(amount) / months);
  return `₹${monthly.toLocaleString('en-IN')}/mo.`;
};
