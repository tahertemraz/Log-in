<script>
    document.getElementById("registerForm").addEventListener("submit", function(event) {
      event.preventDefault(); // stop form from refreshing
      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let password = document.getElementById("password").value.trim();
      let errorMessage = document.getElementById("error-message");

      
      errorMessage.style.color = "red";
      errorMessage.textContent = "";

      
      if (name === "" || email === "" || password === "") {
        errorMessage.textContent = "⚠️ Please fill in all fields.";
        return;
      }

      
      let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!emailPattern.test(email)) {
        errorMessage.textContent = "⚠️ Please enter a valid email address.";
        return;
      }

      
      if (password.length < 6) {
        errorMessage.textContent = "⚠️ Password must be at least 6 characters.";
        return;
      }

      
      errorMessage.style.color = "green";
      errorMessage.textContent = "✅ Registration successful!";
    });
  </script>


