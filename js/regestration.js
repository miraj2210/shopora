document.querySelector("#registrationForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let userdata = {
        id: document.getElementById("userId").value,
        name: document.getElementById("fullname").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    }

    let user = JSON.stringify(userdata)
    localStorage.setItem("user", user)
      alert("user regestration succesfull.");
    e.currentTarget.reset();
    window.location.href = "./login.html";
   
})

