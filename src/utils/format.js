// Same price formatter the original cart page used.
export function fmt(n) {
  return '₹' + n.toLocaleString('en-IN');
}

// Rating: 4 → "★★★★☆", 5 → "★★★★★"
export function stars(n) {
  return '★★★★★'.slice(0, n) + (n < 5 ? '☆'.repeat(5 - n) : '');
}
