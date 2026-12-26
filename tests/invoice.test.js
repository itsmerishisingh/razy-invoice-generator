import { test } from "node:test";
import assert from "node:assert/strict";
import { lineTotal, calculateInvoice, clampPercent, formatINR, validateInvoice, nextInvoiceNumber } from "../src/invoice.js";

test("lineTotal multiplies qty by rate", () => assert.equal(lineTotal({ qty: 3, rate: 500 }), 1500));
test("lineTotal ignores negative or invalid values", () => {
  assert.equal(lineTotal({ qty: -2, rate: 500 }), 0);
  assert.equal(lineTotal({}), 0);
});
test("calculateInvoice applies discount before tax", () => {
  const r = calculateInvoice([{ name: "Site", qty: 1, rate: 10000 }], 10, 18);
  assert.equal(r.subtotal, 10000); assert.equal(r.discount, 1000);
  assert.equal(r.taxable, 9000); assert.equal(r.tax, 1620); assert.equal(r.grandTotal, 10620);
});
test("calculateInvoice sums multiple items", () => {
  const r = calculateInvoice([{ name: "A", qty: 2, rate: 250 }, { name: "B", qty: 1, rate: 999 }]);
  assert.equal(r.grandTotal, 1499);
});
test("clampPercent keeps 0-100", () => {
  assert.equal(clampPercent(150), 100); assert.equal(clampPercent(-5), 0); assert.equal(clampPercent("x"), 0);
});
test("formatINR uses Indian grouping", () => assert.match(formatINR(10620), /10,620/));
test("validateInvoice reports missing fields", () => {
  assert.equal(validateInvoice({}).length, 3);
  assert.deepEqual(validateInvoice({ from: "RAZY", to: "Client", items: [{ name: "Work", qty: 1, rate: 1 }] }), []);
});
test("nextInvoiceNumber increments past the highest", () => {
  assert.equal(nextInvoiceNumber([]), "INV-0001");
  assert.equal(nextInvoiceNumber(["INV-0009", "INV-0003"]), "INV-0010");
});
