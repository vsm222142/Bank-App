document
  .getElementById("signinform")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    let uemail = document.getElementById("uemail").value;

    let upass = document.getElementById("upass").value;

    console.log(uemail, upass);

    let storedemail = localStorage.getItem("uemail");
    let storedpassword = localStorage.getItem("upass");

    console.log(storedemail, storedpassword);
    if (uemail === storedemail && upass == storedpassword) {
      alert("Login Successfully !!!!");
      window.location.href = "Bankapp.html";
    } else {
      alert("Login failed ! Please check email or password !");
    }
  });
