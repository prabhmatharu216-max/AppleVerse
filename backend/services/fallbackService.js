
import { initialProducts } from '../data/products.js';

export const fallbackReply = (message) => {
  const text = message.toLowerCase();

  let products = [...initialProducts];

  const categories = [
    'iphone', 'macbook', 'ipad',
    'watch', 'airpods', 'imac'
  ];

  const category = categories.find(c => text.includes(c));

  if (category) {
    products = products.filter(p =>
      p.name.toLowerCase().includes(category)
    );
  }

  const budgetMatch = text.replace(/,/g, '').match(
    /(?:under|below|budget|within|₹|rs\.?)\s*(?:₹|rs\.?)?\s*(\d+)\s*(k|lakh)?/i
  );

  if (budgetMatch) {
    let budget = Number(budgetMatch[1]);

    if (budgetMatch[2] === 'k') budget *= 1000;
    if (budgetMatch[2] === 'lakh') budget *= 100000;

    products = products.filter(p => p.price <= budget);
  }

  if (!category && !budgetMatch) {
    return ' Tell me your preferred product and budget, and I can search our catalogue.';
  }

  products = products.sort((a, b) => a.price - b.price);

  if (!products.length) {
    return 'No matching products were found. Please try another category or budget.';
  }

  const recommendations = products.slice(0, 3).map(
    (p, index) =>
      `${index + 1}. ${p.name} - ₹${p.price.toLocaleString('en-IN')}\n${p.tagline || ''}`
  );

  return 'AI is temporarily busy. Here are matching products from our catalogue:\n\n' +
    recommendations.join('\n\n');
};
