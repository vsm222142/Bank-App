let username = localStorage.getItem("username");

let d = new Date();

// document.getElementById("output1").innerHTML= "Welcome  "+username+" <br>"+"Login at: "+d.toLocaleTimeString()+" and date "+d.toLocaleDateString();

document.getElementById(
  "output1"
).innerHTML = ` <h1 class="uname"> Welcome <span>${username}</span> </h1>Login at: ${d.toLocaleTimeString()} and date ${d.toLocaleDateString()}  `;

let balance = 0;
function show_balanace() {
  document.getElementById("output").innerHTML = `Current Balance = ${+balance}`;
}

function credit() {
  let amount = Number(document.getElementById("amount").value);
  console.log(amount);
  if (amount > 0) {
    balance = balance + amount;
    document.getElementById("output").innerHTML =
      "Amount Creadited Successfully !!";
  } else {
    alert("Amount is incorrect. Try again !!");
  }
}

function debit() {
  let amount = Number(document.getElementById("amount").value);
  console.log(amount);
  if (amount < balance) {
    balance = balance - amount;
    document.getElementById("output").innerHTML =
      "Amount Debit Successfully !!";
  } else {
    alert("Insufficient Balance. Try again !!");
  }
}
