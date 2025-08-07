let total = 0;
const spendingLimit = 1000; // 💰 Set your budget limit here

function addExpense() {
  const item = document.getElementById("item").value;
  const price = parseFloat(document.getElementById("price").value);

  if (!item || isNaN(price)) {
    alert("Please enter valid item and price.");
    return;
  }

  // Add the expense to the list
  const list = document.getElementById("expense-list");
  const li = document.createElement("li");
  li.textContent = `${item}: ₹${price.toFixed(2)}`;
  list.appendChild(li);

  // Update the total
  total += price;
  document.getElementById("total").textContent = total.toFixed(2);

  // Check limit and show warning if needed
  if (total > spendingLimit) {
    document.getElementById("limit-warning").textContent = "⚠️ You're crossing your limit!";
  } else {
    document.getElementById("limit-warning").textContent = "";
  }

  // Clear inputs
  document.getElementById("item").value = "";
  document.getElementById("price").value = "";
}
