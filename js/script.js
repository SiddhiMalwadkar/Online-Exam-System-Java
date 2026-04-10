const BASE_URL = "http://localhost:8080/api";

// ================= LOGIN =================
function login() {
    fetch(BASE_URL + "/auth/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data && data.id) {
            localStorage.setItem("user", JSON.stringify(data));

            if (data.role === "ADMIN") {
                window.location.href = "admin.html";
            } else if (data.role === "FACULTY") {
                window.location.href = "faculty.html";
            } else {
                window.location.href = "student.html";
            }
        } else {
            alert("Invalid Login");
        }
    });
}

// ================= REGISTER =================
function register() {
    fetch(BASE_URL + "/auth/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name: name.value,
            email: email.value,
            password: password.value,
            role: role.value
        })
    })
    .then(res => res.json())
    .then(() => {
        alert("Registered Successfully");
        window.location.href = "login.html";
    });
}

// ================= LOGOUT =================
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}