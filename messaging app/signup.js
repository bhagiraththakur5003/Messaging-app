function signUp() {
  const username = document.getElementById("new-username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("new-password").value;

  if (!username || !email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  // Simple email validation
  if (!email.includes("@")) {
    alert("Please enter a valid email.");
    return;
  }

  alert(`Account created for ${username} (${email})`);
  // Later: Connect this to backend or Firebase Auth
  window.location.href = "index.html"; // Redirect to login
}
