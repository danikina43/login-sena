const API = "http://localhost:3000/api";

// REGISTRO
function register() {
    const username = document.getElementById("rUser").value;
    const password = document.getElementById("rPass").value;

    fetch(API + "/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        const msg = document.getElementById("msg");
        msg.innerText = data.message;

        msg.style.color = data.message.includes("Error") ? "red" : "green";
    });
}

// LOGIN
function login() {
    const username = document.getElementById("lUser").value;
    const password = document.getElementById("lPass").value;

    fetch(API + "/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        const msg = document.getElementById("msg");
        msg.innerText = data.message;

        msg.style.color = data.message.includes("Error") ? "red" : "green";
    });
}
