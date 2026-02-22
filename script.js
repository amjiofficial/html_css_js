function signup(){
  let user = document.getElementById("signupUsername").value.trim();
  let email = document.getElementById("signupEmail").value.trim();
  let pass = document.getElementById("signupPassword").value.trim();
  let msg = document.getElementById("signupMessage");

  if(user === "" || email === "" || pass === ""){
    msg.innerHTML = "<span class='error'>All fields are required</span>";
    return;
  }

  if(pass.length < 6){
    msg.innerHTML = "<span class='error'>Password must be at least 6 characters</span>";
    return;
  }

  localStorage.setItem("username", user);
  localStorage.setItem("password", pass);

  msg.innerHTML = "<span class='success'>Account created successfully!</span>";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
}

function login(){
  let user = document.getElementById("loginUsername").value.trim();
  let pass = document.getElementById("loginPassword").value.trim();
  let msg = document.getElementById("loginMessage");

  let storedUser = localStorage.getItem("username");
  let storedPass = localStorage.getItem("password");

  if(user === storedUser && pass === storedPass){
    msg.innerHTML = "<span class='success'>Login successful!</span>";
  } else {
    msg.innerHTML = "<span class='error'>Invalid username or password</span>";
  }
}