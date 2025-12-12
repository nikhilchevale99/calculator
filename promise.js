//* syntax

// const promise=new promise
// ((resolve,reject) =>{

// })


// const promise=new Promise((resolve,reject)=>{
//     const task=false;
//     if(task==true){
//         resolve("Task completed!...")
//     }
//     else{
//         reject("not completed ...")
//     }
// })

// promise.then(console.log)
// .catch(console.log)


//wa promise given even numbers
// const promise=new Promise((resolve,reject)=>{

//    let i=2;
//     if(i%2==0){
//         resolve("even...")
//     }
//     else{
//         reject("not even...")
    
// }
// })
// promise.then(console.log)
// .catch(console.log)


// promise.then(console.log)
// .catch(console.log)
//write a promise given  odd number

// const promise = new Promise((resolve,reject)=>{
//     let i=4
//     if(i%2!==0){
//         resolve("odd number")
//     }else{
//         reject("not odd number")
//     }
// })

// promise.then(console.log)
// .catch(console.log)


//Create a Promise that waits 3 seconds and then resolves with "Hello after 3 seconds".

// const promise1= new Promise(function(resolve,reject){
//     setTimeout(()=>{
//         resolve("hello after 3 second");
//     },3000)

// });
// promise1.then(console.log)
// .catch(console.log)

//await Promise
// syntax
// async function name(params){
//     code
//     await Promise()
//     return statement
// }



// function show(){
//     console.log("Good Morning...");
    
// }
// async function hello(){
//     let msg=await show();
//     console.log("Hello Async function");
    
// }
// hello()


// function wait(s){
//     return new Promise((resolve)=>setTimeout(resolve,s))
// }

// async function show(){
//     console.log("Hello!");

//     await wait(5000);
//     console.log("Javascript");
    
    
// }
// show()



// fetch(url) used to make http requests and it return a promise  that resolve to response object.


// fetch("https://jsonplaceholder.typicode.com/users/1").then(
//     (response)=>response.json())
//     .then((data)=>console.log(data))
//     .catch((error)=>console.log("error=",error)
// )

//using await function

async function getData(){
    console.log("getting data from...");
    let response= await fetch("https://jsonplaceholder.typicode.com/users/1")
    let data= await response.json()
    console.log("data-",data);
    
    
}
getData()


//using try and catch block


// async function getData(){
//     console.log("getting data from..");
//     try{
//         let response=await fetch("https://jsonplaceholder.typicode.com/users/1")
//         let data=await response.json()
//         console.log("data-",data);
        
//         let h1=document.getElementById("h11")
//         h1.innerHTML=data["name"]
        
//     }catch (error){
//         console.log(error);
    
//     }
// }
// getData()
    
