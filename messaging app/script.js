function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "" || password === "") {
    alert("Please enter both username and password.");
  } else {
    alert("Logging in as " + username);
    // Later we'll add real login logic here (Firebase/Auth)
  }
}
