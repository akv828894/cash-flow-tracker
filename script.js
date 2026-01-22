/*  ELEMENTS */
const salaryInput = document.getElementById("salaryInput");
const setSalaryBtn = document.getElementById("setSalaryBtn");
const salaryDisplay = document.getElementById("salaryDisplay");

const expenseNameInput = document.getElementById("expenseName");
const expenseAmountInput = document.getElementById("expenseAmount");
const addExpenseBtn = document.getElementById("addExpenseBtn");

const expenseList = document.getElementById("expenseList");
const totalExpensesText = document.getElementById("totalExpenses");
const remainingBalanceText = document.getElementById("remainingBalance");
const emptyMessage = document.getElementById("emptyMessage");
const editSalaryBtn = document.getElementById("editSalaryBtn");


/*  STATE */
let salary = 0;
let expenses = [];

/* INIT APP */
document.addEventListener("DOMContentLoaded", () => {
  loadData();
  updateUI();
});

/* SALARY LOGIC */
setSalaryBtn.addEventListener("click", () => {
  const value = Number(salaryInput.value);

  if (value <= 0) {
    alert("Please enter a valid salary");
    return;
  }

  salary = value;
  salaryInput.value = "";

  saveData();
  updateUI();
});

/* EXPENSE LOGIC */
addExpenseBtn.addEventListener("click", () => {
  if (salary === 0) {
    alert("Please set salary first");
    return;
  }

  const name = expenseNameInput.value.trim();
  const amount = Number(expenseAmountInput.value);

  if (name === "" || amount <= 0) {
    alert("Please enter valid expense");
    return;
  }

  expenses.push({ name, amount });

  expenseNameInput.value = "";
  expenseAmountInput.value = "";

  saveData();
  updateUI();
});

/* DELETE EXPENSE */
function deleteExpense(index) {
  expenses.splice(index, 1);
  saveData();
  updateUI();
}

/* UI UPDATE */
function updateUI() {
  updateSalaryUI();
  renderExpenses();
  updateSummary();
  updateEmptyState();
}

/* Salary UI */
function updateSalaryUI() {
  salaryDisplay.textContent = `₹${salary}`;

  if (salary > 0) {
    salaryInput.disabled = true;
    setSalaryBtn.disabled = true;
    editSalaryBtn.style.display = "block";
  } else {
    salaryInput.disabled = false;
    setSalaryBtn.disabled = false;
    editSalaryBtn.style.display = "none";
  }
}


/* Expense List */
function renderExpenses() {
  expenseList.innerHTML = "";

  expenses.forEach((item, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = `${item.name} - ₹${item.amount}`;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.onclick = () => deleteExpense(index);

    li.appendChild(text);
    li.appendChild(btn);
    expenseList.appendChild(li);
  });
}

/* Summary */
function updateSummary() {
  let total = 0;

  expenses.forEach(item => {
    total += item.amount;
  });

  totalExpensesText.textContent = `₹${total}`;

  const remaining = salary - total;
  remainingBalanceText.textContent = `₹${remaining}`;

  if (remaining < 0) {
    remainingBalanceText.style.color = "red";
  } else if (remaining <= salary * 0.1) {
    remainingBalanceText.style.color = "orange";
  } else {
    remainingBalanceText.style.color = "green";
  }
}

/* Empty State */
function updateEmptyState() {
  emptyMessage.style.display = expenses.length === 0 ? "block" : "none";
}

/* LOCAL STORAGE */
function saveData() {
  localStorage.setItem("salary", salary);
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadData() {
  const savedSalary = localStorage.getItem("salary");
  const savedExpenses = localStorage.getItem("expenses");

  if (savedSalary) {
    salary = Number(savedSalary);
  }

  if (savedExpenses) {
    expenses = JSON.parse(savedExpenses);
  }
}

editSalaryBtn.addEventListener("click", () => {
  salaryInput.disabled = false;
  setSalaryBtn.disabled = false;
  salaryInput.focus();
});



