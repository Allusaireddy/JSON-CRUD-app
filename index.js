 let submit_id = document.getElementById("submit_id");
 let output = document.getElementById("output");

 // GET
 async function details(){
    let response = await fetch("http://localhost:3000/students")
    let result = await response.json()
    return result;
 }

 submit_id.addEventListener("submit", async (e)=>{
    e.preventDefault()

    let data = await details();
    output.innerText = JSON.stringify(data, null, 2)

    submit_id.reset(); 

 })


    // POST
 submit_id.addEventListener("submit", async(e)=>{
    e.preventDefault();

    let name = document.getElementById("name");
    let age = document.getElementById("age");

    let student = {
        name : name.value,
        age : Number(age.value)
    }

    let response = await fetch("http://localhost:3000/students", {
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(student)
    })

    let result = await response.json()

    output.innerText = JSON.stringify(result, null, 2)

    submit_id.reset(); 
 })



        // PUT
 submit_id.addEventListener("submit", async(e)=>{
    e.preventDefault();

    let name = document.getElementById("name");
    let age = document.getElementById("age");

    let student = {
        name : name.value,
        age : Number(age.value)
    }

    let response = await fetch("http://localhost:3000/students/1", {
        method : "PUT",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(student)
    })

    let result = await response.json()

    output.innerText = JSON.stringify(result, null, 2)

    submit_id.reset(); 
 })
 


    // DELETE
 submit_id.addEventListener("submit", async(e)=>{
     e.preventDefault();

     let id = document.getElementById("name").value;
     
     let response = await fetch(`http://localhost:3000/students/${id}`,{
        method : "DELETE",

     }) 

     output.innerText = `Student with ${id} Successfully Deleted`;

     submit_id.reset(); 
   
 })    