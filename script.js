const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const form = document.getElementById("transaction-form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const type = document.getElementById("type");
const list = document.getElementById("list");

let transactions = JSON.parse(localStorage.getItem("transaction")) || [];

function updateValues() {
    let incomeTotal = 0;
    let expenseTotal = 0;

    transactions.forEach((item) => {
        if (item.type === "income") {
            incomeTotal += item.amount;
        } else {
            expenseTotal += item.amount;
        }
    });

    income.innerText = "₹" + incomeTotal;
    expense.innerText = "₹" + expenseTotal;
    balance.innerText = "₹" + (incomeTotal - expenseTotal);
}

function showTransactions() {
    list.innerHTML = "";

    transactions.forEach((item, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${item.text}</strong><br>
            Category: ${item.category}<br>
            ₹${item.amount} (${item.type})
            <button onclick="deleteTransaction(${index})">❌</button>
        `;

        list.appendChild(li);
    });

    updateValues();
    localStorage.setItem("transaction", JSON.stringify(transactions));
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const transaction = {
        text: text.value,
        amount: Number(amount.value),
        category: category.value,
        type: type.value
    };

    transactions.push(transaction);

    showTransactions();

    form.reset();
});

function deleteTransaction(index) {
    transactions.splice(index, 1);
    showTransactions();
}

showTransactions();
