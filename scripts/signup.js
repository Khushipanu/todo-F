import navbar from "../components/navbar.js";
import {footer} from "../components/footer.js"
import { baseUrl } from "../components/utils.js";  
document.getElementById("navbar").innerHTML=navbar()  
document.getElementById("footer").innerHTML=footer 

let form=document.getElementById("form");
form.addEventListener("submit",()=>{
    event.preventDefault();
    let username=form.username.value;
    let email=form.email.value;
    let password=form.password.value;
    let userObj={username,email,password}
    // console.log(userObj)
    //create fetch request and send this data to the backend for signup
    fetch(`${baseUrl}/users/signup`,{
        method:"POST",
        headers:{
            "content-type":"application/json "
        },
        body:JSON.stringify(userObj)
    }).then((res)=>
        res.json() )
    .then((data)=>{
        console.log("Fetch success",data)
        document.getElementById("message").textContent=data.message;
        document.getElementById("message").style.color="green"
        //move the user to the login page
        alert("Signup success,pls login")
        window.location.href="./login.html"


    }).catch((err)=>{
        console.log("Failure in signup",err)
        document.getElementById("message").textContent=err.message
        document.getElementById("message").style.color="red"
    })
})