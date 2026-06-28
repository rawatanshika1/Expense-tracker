let total = 0;

function addExpense(){

    let expenseName = document.getElementById("name").value;

    let expenseAmount = Number(document.getElementById("amount").value);

    if(expenseName == "" || expenseAmount <= 0){

        alert("Please enter valid details.");

        return;
    }

    let li = document.createElement("li");

    li.innerHTML = expenseName + " - ₹" + expenseAmount;

    document.getElementById("list").appendChild(li);

    total = total + expenseAmount;

    document.getElementById("total").innerHTML = total;

    document.getElementById("name").value = "";

    document.getElementById("amount").value = "";
}