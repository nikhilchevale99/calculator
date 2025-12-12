//function is a block of code defined with name
//code reusablity

//types
//1.build-in function

//2. user-defined function

// function function_name(params){
//     code
//     return statement (optional)
// }


// function hello()
// {
//     console.log("hello world");
//     console.log("we are learning js:");
    
// }
// hello();calling;


//sum function
// function sum(a , b){
//     return a+b;
// }
// console.log(sum(4,5))
// const x=5

// const arrowsum= (a,b) => {
//     console.log(a+b);
    
// };

// //multiplication function

// function mul(a,b){
//     return a * b;
// }

// const arrowmul=(a,b) =>{
//     console.log(a*b);
// };

// function countvowels(str){

//     let count=0;
//     for (const char of str  ){
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
//             count++;
//         }
//     }
//     return count;
    
// }

// let numbers = [2, 4, 6, 8];

// numbers.forEach(function(num) {
//   console.log(num * num);
// });


//parameters are input of function
// function add(a,b){
//   return a+b
// }

// console.log(add(5,6));

// function sub(a,b){
//   return a-b
// }
// console.log(sub(5,6));

// function mul(a,b){
//   return a*b
// }
// console.log(mul(5,6));

// function div(a,b){
//   return a/b
// }
// console.log(div(5,6));

//ananomous function

// a function without any name called as ananomous function

// let h=function(){
//   console.log("hello ananomous...");

  

// }

// h()

// let add=function (a,b){
//   return a+b
// }
// console.log(add(4,5));

// let sub=function (a,b){
//   return a-b
// }

// console.log(sub(6,5));

// let mul=function (a,b){
//   return
// }


//wap to  print factorial numbers


// function fact(a){
// let count=1;
// for(let i=1;i<=a;i++)
// {
//   count*=i;
// }
// return count;
// }
// console.log(fact(Number(prompt('enter the number'))));


// let fact=function(n){
//   let count=1;
//   for(let )
// }


// function factorial(num){

//   let fact=1;
//   for( let i=1;i<=num;i++){
//     fact=fact*i;
//   }
//   return fact
// }

// console.log(factorial(5));

//waf for prime numbers 

// let printPrimes = function(limit) {
//     for (let num = 2; num <= limit; num++) {
//         let isPrime = true;

//         for (let i = 2; i <= num; i++) {
//             if (num % i === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }
//         if (isPrime) {
//             console.log(num);
//         }
//     }
// };

// function prime(n){
//   let i=2;
//   while(i<=n)
//   {

//     let isprime=true;
//     for(let j=2;j<n;j++){
//       if(i%j==0)
//       {
//         isprime=true;
//         break;
//       }
//     }
//     if(isprime=true)
//     {
//       return('number is prime');
//     }
//     i++;
//   }
// }
// console.log(prime(Number(prompt('enter the number'))));


//arrow function

// let show=()=> {
//   console.log("hello arrow function");
  
// }
// show()

// let add=(a,b)=>{

//   return a+b

// }
// console.log(add(4,5))

// let sub=(a,b)=>{

//   return a-b
// }
// console.log(sub(4,5));

//multiplication

// let mul=(a,b)=>{

//   return a*b
// }
// console.log(mul(4,5));


//wap t
// let div=(a,b)=>{
//   return a/b
// }

// console.log(div(4,5));


//factorial numbers
// let fact=(x)=>{
//   let count=1;
//   let i=1;
//   while(i<=x){
//     count=count*i;
//     i++;
//   }
//   console.log(count);
  
// }
// console.log(fact(7));


//object in javascript

// let details={ Roll:1,name:'nikhil', Subject:'Web Development',projectscore:'C',assesment:'3'}

// console.log(details);
// console.log(typeof(details));

// // //1.using[] bracket



// console.log(details['Roll']);

// console.log(details['name']);

// console.log(details['Subject']);

// console.log(details['projectscore']);

// console.log(details['assesment']);




  // let limit = parseInt(prompt("Enter how many prime numbers you want:"));
  // let count = 0;
  // let num = 2;

  // while (count < limit) {
  //   let isPrime = true;

  //   for (let i = 2; i <= (num); i++) {
  //     if (num % i === 0) {
  //       isPrime = false;
  //       break;
  //     }
  //   }

  //   if (isPrime) {
  //     console.log(num);
  //     count++;
  //   }

  //   num++;
  // }


//   const person = {
//   name: "Meera",
//   age: 30,
//   city: "Pune"
// };

// for (let key in person) {
//   console.log(key + " → " + person[key]);
// }

// const marks={
//   math:78,
//   html:88,
//   css:81kmm,
//   js:56

// };
// let total=0;

// for(let subject in marks){
//   total+=marks[subject];
// }
// console.log("total marks :",total);


//   const marks = {
//   math: 80,
//   science: 75,
//   english: 85,
//   history: 70
// };

// let total = 0;

// for (let subject in marks) {
//   total += marks[subject];
// }

// console.log("Total Marks:", total);


