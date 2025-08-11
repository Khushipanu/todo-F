import navbar from "../components/navbar.js";
import {footer} from "../components/footer.js"
import { baseUrl } from "../components/utils.js";  
document.getElementById("navbar").innerHTML=navbar()  
document.getElementById("footer").innerHTML=footer 

let form=document.getElementById("form");
form.addEventListener("submit",()=>{
    event.preventDefault();

    let email=form.email.value;
    let password=form.password.value;
    let userObj={email,password}
    // console.log(userObj)
    //create fetch request and send this data to the backend for signup
    fetch(`${baseUrl}/users/login`,{
        method:"POST",
        headers:{
            "content-type":"application/json "
        },
        body:JSON.stringify(userObj)
    }).then((res)=>
        res.json() )
    .then((data)=>{
        console.log(data)
        document.getElementById("message").textContent=data.message;
        document.getElementById("message").style.color="green"
        //once credentails are set into LS,then move to the todos page
        localStorage.setItem("accessToken",data.accessToken)
        localStorage.setItem("refreshToken",data.refreshToken)
        //move the user to the login page
        window.location.href="./todos.html"


    }).catch((err)=>{
        console.log("Failure in signup",err)
        document.getElementById("message").textContent=err.message
        document.getElementById("message").style.color="red"
    })
})