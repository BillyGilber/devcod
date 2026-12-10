    document.getElementById("login-form").addEventListener("submit", function (event) {
      event.preventDefault();
      document.getElementById("form-status").textContent =
        "This page is a design preview. Connect a sign-in service to log in.";
    });
