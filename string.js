//string is a collection of characters

// " "

//  const s="hello";
// // //accesing using indexing 

// console.log(s.length);

// console.log(s[0]);
//  console.log(s[4]);

// for (let i = 0; i < s.length; i++) {
//     console.log(s[i]);
    
// }
// let i=0

// while (i<s.length) {
//     console.log(s[i]);
//     i++;
// }


// //1.slice(start  //wor
// const s="hello";    

// console.log(s.slice(5,9));


//2.lowercase() covert all string into small alphabet

// console.log(s.toLowerCase());

// 3.console.log(s.toUpperCase());


//4.s.charAt() -return character on index
// let str = "JavaScript";
// console.log(str.charAt(0));

 //5. * includes()-to check given substr is present in target string if present return true otherwise false

// console.log(s.includes("e"));


//6. indexof()
//  const s="hello world";

// // // indexof() -return first index of character if string element not found return -1

//  console.log(s.indexOf("l"));

// // //-return last index of character  if string element not found return -1

//  console.log(s.lastIndexOf("d14"));



//wap to reverse string
// const s="hello world"

// let reverse = ""

// for (let i =0 ; i<s.length; i++) {

//   reverse=s[i]+reverse
 
  
// }

// console.log( reverse);

//* substring-
//(start,end)

// const s="hello world"

// console.log(s.substring(0,4));

//* s.concat(str)-merge the  two string 

// const s="nikhil";

// const str=" 45";
// console.log(s.concat(str));

// // //*join()-is used to joint array element into string by using seperater
// const array=["hello","nikhil"]  
// s=array.join("-")
// console.log(s);




//*split()- is used to convert the string into array using a seperator

// const str1="hello ,chevale";
// let word=str1.split(" ")
// console.log(word);




//wap to reverse ?
//  const s="js is programming language";

// // //output='language programming is js'

// let rev=s.split( " ").reverse().join(" ");

//  console.log(rev);

//"Learning Javascript Is Interesting"



//let arr = "learning javascript is interesting";

// const arr1=arr.split(" ")
// let reverse=" ";
// for(let i=0;i<arr1.length;i++){

//     const element=arr1[i];
//     reverse=element+reverse;
// }

// console.log(reverse);
  // let arr = "learning javascript is interesting";

  // let a=arr.split(" ").reverse().join(" ")

  // console.log(a);
  


  // *template string or template literals


//IMP* template string  Also Called as template literals it is a special type of string which is introduce in ES string that allow embedding variables,expression or function directally inside a srting using ${}

//`back ticks`

// const str2=`hello template`

// console.log(str2);


// //${variable_name}


// function add(a,b) {console.log(`the addition of${a} and ${b} is ${a+b}`)

// }

// console.log(add(5,6));


// x=5;
// y=6;

// console.log(`the addtion of ${x} and ${y} is ${x+y}`);


//reverse a string

// let str="Hello";


// // let rev=str.split('').reverse().join('')

// // console.log(rev);
// let sentence = "I love coding";
// console.log(sentence.includes("love")); 
// // Output: true
// console.log(sentence.includes("JS")); 
// // Output: false



// function reverse(S){
//   return S.split('').reverse().join('')
// }
// console.log(reverse(" Nikhil Chevale"));





// let s="Nikhil Chevale";

//   let a=s.split(" ").reverse().join(" ")

//   console.log(a);
  
// // Accept employee details
// let empName = prompt("Enter Employee Name:");
// let empAge = prompt("Enter Employee Age:");

// // Convert age to number
// empAge = Number(empAge);

// // Validation
// if (empName == null || empName.trim() === "") {
//     console.log("Name should not be null or empty.");
// }
// else if (isNaN(empAge) || empAge === 0) {
//     console.log("Age should not be null and must be a number.");
// }
// else if (empAge <= 18) {
//     console.log("Age should be greater than 18 years.");
// }
// else {
//     console.log("Employee details are valid.");
//     console.log("Name: " + empName);
//     console.log("Age: " + empAge);
//}


prompt("Enter your name:");


