
const form = document.getElementById("transaction-form");
const list = document.getElementById("transaction-list");

let transactions = JSON.parse(
  localStorage.getItem("transactions")
) || [];

function updateDashboard() {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((total, t) => total + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((total, t) => total + t.amount, 0);

  document.getElementById("income").textContent =
    `$${income.toFixed(2)}`;

  document.getElementById("expenses").textContent =
    `$${expenses.toFixed(2)}`;

  document.getElementById("balance").textContent =
    `$${(income - expenses).toFixed(2)}`;

  list.innerHTML = "";

  transactions.forEach(transaction => {
    const li = document.createElement("li");

    const name = document.createElement("span");
    name.textContent = transaction.description;

    const amount = document.createElement("strong");
    amount.className = transaction.type;
    amount.textContent =
      `${transaction.type === "income" ? "+" : "-"}$${transaction.amount.toFixed(2)}`;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", () => {
      deleteTransaction(transaction.id);
    });

    li.append(name, amount, deleteButton);
    list.appendChild(li);
  });

  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const description =
    document.getElementById("description").value.trim();

  const amount = Number(
    document.getElementById("amount").value
  );

  const type = document.getElementById("type").value;

  if (!description || !Number.isFinite(amount) || amount <= 0) {
    alert("Enter a valid description and amount.");
    return;
  }

  transactions.push({
    id: crypto.randomUUID(),
    description,
    amount,
    type
  });

  form.reset();
  updateDashboard();
});

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateDashboard();
}

updateDashboard();
