document
  .getElementById("signupform")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    let username = document.getElementById("username").value;
    let uemail = document.getElementById("uemail").value;
    let upass = document.getElementById("upass").value;
    let ucpass = document.getElementById("ucpass").value;

    console.log(username, uemail, upass, ucpass);
    if (upass === ucpass) {
      localStorage.setItem("username", username);
      localStorage.setItem("uemail", uemail);
      localStorage.setItem("upass", upass);

      alert("Registration Successfully Done !");
      window.location.href = "signin.html";
    } else {
      alert("Password and confirm password does not match . tyr again !");
    }
  });
