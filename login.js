 const correctEmail = "admin@gmail.com";
    const correctPassword = "12345";

    function login() {
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const msg = document.getElementById("msg");

        if (email === "" || password === "") {
            msg.textContent = "Please fill all fields";
            msg.className = "message error";
            return;
        }

        if (email === correctEmail && password === correctPassword) {
            msg.textContent = "✅ Login successful!";
            msg.className = "message success";

            // Save login state
            localStorage.setItem("loggedIn", "true");

            // Redirect after 1 second
            setTimeout(() => {
                window.location.href = "home.html";
            }, 1000);
        } else {
            msg.textContent = "❌ Incorrect email or password";
            msg.className = "message error";
        }
    }