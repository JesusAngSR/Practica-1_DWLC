const form = document.getElementById("login-form");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        const response = await fetch("/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem("token", data.token);
            window.location.href = "/dashboard.html";
        } else {
            document.getElementById("message").textContent = data.message;
        }
    });
}

const encryptedPassword = "encrypted by bcrypt";
const getDataBtn = document.getElementById("getData");
if (getDataBtn) {
    getDataBtn.addEventListener("click", async () => {
        const token = localStorage.getItem("token");
        const response = await fetch("/dashboard", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();
        document.getElementById("msg").textContent = data.message;
        document.getElementById("user-id").textContent = data.user.id
        document.getElementById("user").textContent = data.user.username;
        document.getElementById("user-password").textContent = encryptedPassword;
        document.getElementById("user-iat").textContent = data.user.iat
        document.getElementById("user-exp").textContent = data.user.exp

        document.getElementById("result").classList.remove("hidden");
    });
}

const logoutBtn = document.getElementById("logout");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("token");
        window.location.href = "/";
    });
}
