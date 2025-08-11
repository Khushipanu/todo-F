import { baseUrl } from "../components/utils.js";  
const modal=document.getElementById("todo-modal")
const titleInput=document.getElementById("todo-title")
const statusSelect=document.getElementById("todo-status")
const statusField=document.querySelector(".status-field")
const modelTitle=document.getElementById("modal-title")
const submitTodo=document.getElementById("submit-btn")

let token=localStorage.getItem("accessToken")
if(!token){
    //user didn't login
    alert("user not logged in")
    window.location.href="/login.html"

}
//make modal functionable
document.getElementById("add-todo-btn").addEventListener("click",()=>{
    //closed modal will be opened here
    modal.style.display="flex"//element wapas visible ho jaega aut flex container ke rules ko bhi follow krega
    modelTitle.textContent = "Add todo";
    statusField.style.display = "block"; // show status field
    titleInput.value = ""; // reset title input
   
    document.getElementById("todo_id").value = "";
})
submitTodo.addEventListener("click",()=>{
   event.preventDefault();
   let method;
   let endPoint;
   let body;


   if(modelTitle.textContent=="Add todo"){
    method="POST";
    endPoint="add-todo";
    let title=titleInput.value
    body={title}
    
   //make fetch req send the data to BE along with the token
   
   }else{
    //we ll update todo here
    let todoId=document.getElementById("todo_id").value;
    let title=titleInput.value;
    let status= statusSelect.value;
    method="PATCH",
    endPoint=`update-todo/${todoId}`;
    body={title,status};
   }


   fetch(`${baseUrl}/todo/${endPoint}`,{
    method: method,
    headers:{
        "content-type":"application/json",
        "authorization":`Bearer ${token}`  //postman mai hum ise manually add kr rhe the
    },
    body:JSON.stringify(body)

   }).then((res)=> res.json()).then((data)=>{
    console.log(data)
    //once todo got added now send one response and then close the modal
    modal.style.display="none"
    document.getElementById("message").textContent=data.message;
    document.getElementById("message").style.color="green"
    titleInput.value="";
    statusField.style.display="none";
    method="null";
    endPoint="";
    body="";


    getData();
   }).catch((err)=>{ 
    document.getElementById("message").textContent=err.message;
        document.getElementById("message").style.color="red"
    console.log(err)
   })
     
})
function getData(){
    fetch(`${baseUrl}/todo/alltodos`,{
        method:"GET",
        headers:{
            authorization:`Bearer ${token}`
        },
    }).then((res)=>res.json()).then((data)=>{
        console.log(data)
        displayTodos(data.todos) //backend se
    }).catch((err)=>{
        console.log(err)
    })
}
getData()

function displayTodos(arr){
    let container=document.getElementById("container")
    let cards=arr.map((todo)=>{
        let card=`<div class='card'>
        <h3>Title: ${todo.title} </h3>
        <h4> Status:${todo.status?"Completed":"Pending"} </h4>
         <button onClick='updateTodo(${JSON.stringify(todo)})'> Update </button>
        <button onClick='deleteTodo(${JSON.stringify(todo._id)})'> Delete </button>
        </div>`
        return card;

    })
    container.innerHTML=cards.join(" ");
}
window.updateTodo=(todo)=>{
    modal.style.display="flex";
    modelTitle.textContent="Update todo";
    statusField.style.display="block";
    titleInput.value=todo.title;
    statusSelect.value=todo.status;
    //attaching todo_.id needed for todo updation
    document.getElementById("todo_id").value=todo._id
    //to work the update, we need to

}
window.deleteTodo=(id)=>{
    // alert("Delete button is working")
    //call fetch from backend
    fetch(`${baseUrl}/todo/delete-todo/${id}`,{
        method:"DELETE",
        headers:{
            authorization:`Bearer ${token}`
        }
    }).then((res)=>res.json()).then((data)=>{
        console.log(data)
       document.getElementById("message").textContent=data.message;
       document.getElementById("message").style.color="green"
       getData()
    }).catch((err)=>{
      document.getElementById("message").textContent=err.message;
      document.getElementById("message").style.color="red"
    })

}