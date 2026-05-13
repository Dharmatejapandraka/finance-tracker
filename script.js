// script.js

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction(){

    let description = document.getElementById("description").value;
    let amount = document.getElementById("amount").value;
    let type = document.getElementById("type").value;

    if(description === "" || amount === ""){
        alert("Please fill all fields");
        return;
    }

    let transaction = {
        id: Date.now(),
        description: description,
        amount: Number(amount),
        type: type
    };

    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    showTransactions();
}

function showTransactions(){

    let list = document.getElementById("transaction-list");

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(function(transaction){

        let li = document.createElement("li");

        if(transaction.type === "income"){
            li.classList.add("income-item");
            income += transaction.amount;
        }
        else{
            li.classList.add("expense-item");
            expense += transaction.amount;
        }

        li.innerHTML = `
            <span>
                ${transaction.description} - ₹${transaction.amount}
            </span>

            <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">
                Delete
            </button>
        `;

        list.appendChild(li);

    });

    document.getElementById("income").innerText = "₹" + income;

    document.getElementById("expense").innerText = "₹" + expense;

    document.getElementById("balance").innerText = "₹" + (income - expense);
}

function deleteTransaction(id){

    transactions = transactions.filter(function(transaction){
        return transaction.id !== id;
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));

    showTransactions();
}

showTransactions();