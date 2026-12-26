import { calculateInvoice, formatINR, validateInvoice } from "./invoice.js";

const $ = (id) => document.getElementById(id);
const tbody = $("items");
$("date").value = new Date().toISOString().slice(0, 10);

function addRow(name = "", qty = 1, rate = "") {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td><input class="name" placeholder="Service / product" value=""></td>
    <td><input class="qty" type="number" min="0" step="any" value="${qty}"></td>
    <td><input class="rate" type="number" min="0" step="any" value="${rate}" placeholder="0"></td>
    <td class="line">₹0</td>
    <td class="no-print"><button type="button" class="ghost remove" aria-label="Remove item">×</button></td>`;
  tr.querySelector(".name").value = name;
  tr.querySelector(".remove").addEventListener("click", () => { tr.remove(); update(); });
  tr.addEventListener("input", update);
  tbody.appendChild(tr);
}

function readItems() {
  return [...tbody.querySelectorAll("tr")].map((tr) => ({
    name: tr.querySelector(".name").value,
    qty: Number(tr.querySelector(".qty").value),
    rate: Number(tr.querySelector(".rate").value),
  }));
}

function update() {
  const result = calculateInvoice(readItems(), $("discount").value, $("tax").value);
  [...tbody.querySelectorAll("tr")].forEach((tr, i) => {
    tr.querySelector(".line").textContent = formatINR(result.items[i]?.total ?? 0);
  });
  $("subtotal").textContent = formatINR(result.subtotal);
  $("discountOut").textContent = `− ${formatINR(result.discount)}`;
  $("taxOut").textContent = formatINR(result.tax);
  $("grand").textContent = formatINR(result.grandTotal);
}

$("add").addEventListener("click", () => { addRow(); update(); });
["discount", "tax"].forEach((id) => $(id).addEventListener("input", update));
$("print").addEventListener("click", () => {
  const errors = validateInvoice({ from: $("from").value, to: $("to").value, items: readItems() });
  $("errors").textContent = errors.join(" ");
  if (errors.length === 0) window.print();
});
$("sample").addEventListener("click", () => {
  $("from").value = "RAZY Studio"; $("to").value = "Sample Client";
  tbody.innerHTML = ""; addRow("Website design", 1, 5999); addRow("Hosting setup", 1, 999);
  $("tax").value = 0; $("discount").value = 0; $("errors").textContent = ""; update();
});
$("clear").addEventListener("click", () => {
  ["from", "to"].forEach((id) => { $(id).value = ""; });
  tbody.innerHTML = ""; addRow(); $("discount").value = 0; $("tax").value = 0;
  $("errors").textContent = ""; update();
});

addRow();
update();
