var currentUser = localStorage.getItem("currentUser") ;
var welcomeMsg = document.getElementById("welcomeMsg") ;
if(currentUser){
    welcomeMsg.textContent = "Welcome " + currentUser + " !" ;
}else{
    window.location.href = "./login.html" ;
}

function logout(){
    window.location.href = "./login.html" ;
}

