var signupName = document.querySelector("#signupName") ;
var signupEmail = document.querySelector("#signupEmail") ;
var signupPassword = document.querySelector("#signupPassword") ;
var signinEmail = document.querySelector("#signinEmail") ;
var signinPassword = document.querySelector("#signinPassword") ; 
var users = [] ;

function signUp() {
    // el data bta3t el user elly sagel beha fe object
    var usersData = {
        name : signupName.value ,
        email : signupEmail.value ,
        password : signupPassword.value ,
    }
    //اتاكد ان الداتا كلها داخله مفيش حاجه فاضيه
    if(usersData.name === "" || usersData.email === "" || usersData.password === ""){
        signupPassword.nextElementSibling.firstElementChild.classList.add("text-danger") ;  
        signupPassword.nextElementSibling.firstElementChild.textContent = "All Inputs Is Required" ;
        return ;
    }
// هجيب اللي في اللوكال واحولو لي ارااي ولو فاضيه اخليه ارااي فاضي 
    users = JSON.parse(localStorage.getItem("users")) || []; //ygeb ay haga fel local mawgoda ka array w law fadya ye3mel array fady
// متغير عشان يشيل قيمة هو عندو نفس الايميل ولا لا    
    var emailExists = false ; // variable 3lshan a3mel check beeh w asta5demo fel push aw eny a3mel alert
// اعدي علي كل الارااي اللي جبتو من اللوكال لو لقيت الايميل اللي بدخلو متشابه اغير قيمة المتغير واوقف اللوب واخرج    
    for(var i = 0 ; i < users.length ; i++){
        if(usersData.email === users[i].email){ 
             emailExists = true ;    // law el email mawgood abl kda yeb2a el variable be true 
             break ;
        } 
    }
    //  لو جي بي ترو يعني نفس الايميل ف يطلع الرسالة دي في الصفحة ولو بي فولس يعني الايميل مش متشابه يبقا يضيف عادي ويطلع رسالة تاكيد
    if(emailExists){
        signupPassword.nextElementSibling.firstElementChild.classList.replace("text-success" , "text-danger") ; // ya3ny el email mawgood abl keda
        signupPassword.nextElementSibling.firstElementChild.textContent = "email already exists" ;
    }else{ // el email msh mawgood abl kda yeb2a adeef 3adi
    users.push(usersData) ;  // user data object elly sagel beha fel array
    localStorage.setItem("users" , JSON.stringify(users)) ; // array of users data fe local storage
    clearSignupInputs() ;
    signupPassword.nextElementSibling.firstElementChild.classList.replace("text-danger" , "text-success") ;  
    signupPassword.nextElementSibling.firstElementChild.textContent = "Success" ; 
    }  
}

function login() {
    var loginData = {
        email: signinEmail.value ,
        password : signinPassword.value
    }
    if(loginData.email === "" || loginData.password === ""){
        signinPassword.nextElementSibling.classList.replace("d-none" , "d-block") ;
        signinPassword.nextElementSibling.firstElementChild.classList.add("text-danger") ;  
        signinPassword.nextElementSibling.firstElementChild.textContent = "All Inputs Is Required" ;
        return ;
    } 

    users = JSON.parse(localStorage.getItem("users"));
    for(var i = 0 ; i < users.length ; i++){
        if(loginData.email === users[i].email && loginData.password === users[i].password){
            signinPassword.nextElementSibling.classList.replace("d-block" , "d-none") ; // علشان لو عملتو غلط في الاول اشيل لو ظاهرة
            localStorage.setItem("currentUser" , users[i].name);
            window.location.href = "./home.html" ;
            clearLoginInputs() ;
            break ;
        }else{
            signinPassword.nextElementSibling.firstElementChild.textContent = "Incorrect Email Or Password";
        } 
    } 
}



function clearSignupInputs(){
    signupName.value = "" ;
    signupEmail.value = "" ;
    signupPassword.value = "";
}
function clearLoginInputs(){
    signinEmail.value = "" ;
    signinPassword.value = "" ;
}


