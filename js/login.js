document.querySelector("#myform").addEventListener("submit", (e) => {
    e.preventDefault();

    let getuser = JSON.parse(localStorage.getItem("user"))

    let userdata = {
        email: document.getElementById("username").value,
        password: document.getElementById("password").value,
    }

    if (userdata.name === getuser.username && userdata.password === getuser.password) {
        alert("user login succesfully")

    } else {
        alert("username or pawssword wrong")
    }
    e.currentTarget.reset();
    window.location.href = "../index.html";


})