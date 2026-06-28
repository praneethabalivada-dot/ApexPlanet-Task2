function addTask(){


let name=document.getElementById("studentName").value;

let email=document.getElementById("email").value;

let task=document.getElementById("task").value;


let message=document.getElementById("message");



if(name=="" || email=="" || task==""){

message.innerHTML="Please fill all fields";

message.style.color="red";

return;

}



let li=document.createElement("li");


li.innerHTML=

name + " - " + task +

" <button class='delete' onclick='removeTask(this)'>Delete</button>";



document.getElementById("taskList").appendChild(li);



message.innerHTML="Task Added Successfully";

message.style.color="green";



document.getElementById("studentName").value="";

document.getElementById("email").value="";

document.getElementById("task").value="";


}



function removeTask(button){

button.parentElement.remove();

}
