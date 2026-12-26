// Pure invoice maths — no DOM, fully testable in Node and the browser.
export function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

export function lineTotal(item) {
  const qty = Math.max(0, Number(item?.qty) || 0);
  const rate = Math.max(0, Number(item?.rate) || 0);
  return round2(qty * rate);
}

export function calculateInvoice(items = [], discountPercent = 0, taxPercent = 0) {
  const clean = (Array.isArray(items) ? items : []).map((item) => ({
    name: String(item?.name ?? "").trim(),
    qty: Math.max(0, Number(item?.qty) || 0),
    rate: Math.max(0, Number(item?.rate) || 0),
    total: lineTotal(item),
  }));
  const subtotal = round2(clean.reduce((sum, i) => sum + i.total, 0));
  const discountRate = clampPercent(discountPercent);
  const taxRate = clampPercent(taxPercent);
  const discount = round2((subtotal * discountRate) / 100);
  const taxable = round2(subtotal - discount);
  const tax = round2((taxable * taxRate) / 100);
  const grandTotal = round2(taxable + tax);
  return { items: clean, subtotal, discountPercent: discountRate, discount, taxable, taxPercent: taxRate, tax, grandTotal };
}

export function clampPercent(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.min(100, Math.max(0, n));
}

export function formatINR(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(value) || 0);
}

export function validateInvoice({ from = "", to = "", items = [] } = {}) {
  const errors = [];
  if (!String(from).trim()) errors.push("Add who the invoice is from.");
  if (!String(to).trim()) errors.push("Add who the invoice is billed to.");
  const valid = (Array.isArray(items) ? items : []).filter((i) => String(i?.name ?? "").trim() && Number(i?.qty) > 0);
  if (valid.length === 0) errors.push("Add at least one item with a name and quantity.");
  return errors;
}

export function nextInvoiceNumber(existing = [], prefix = "INV") {
  const nums = (Array.isArray(existing) ? existing : [])
    .map((v) => Number(String(v).replace(/\D/g, "")))
    .filter((n) => Number.isFinite(n) && n > 0);
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return `${prefix}-${String(next).padStart(4, "0")}`;
}
