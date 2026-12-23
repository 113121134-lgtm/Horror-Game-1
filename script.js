
function login() {
  const name = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!name || !password) {
    alert("Please fill in all the fields ♡");
    return;
  }

  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("homePage").classList.remove("hidden");

  document.getElementById("playerName").textContent = name;
}

function showMessage(page) {
  alert(page + " is coming soon! ♡");
}
