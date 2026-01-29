
 function logout() {
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            sessionStorage.clear();

            window.location.href = "login.html";
            }