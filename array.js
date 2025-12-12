// array is a collection of hetrogenious(multiple) types of data.

// it can be string,number,boolean,etc

//we can create array using []bracket

//  let arr=[10,30,"nikhil",true];
// console.log(arr);
// let j = 0
//accesing array element

//indexing
//start===o
//end ===length-1


// console.log(arr[0]);

// console.log(arr[3]);
// console.log(arr[2]);


// console.log(arr.length);

//accesing array using for loop



// let fruits = ["apple", "banana", "mango", "grape"];

// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// } 



// // //accesing array using while loop
// let arr=["html","css","javascript","sql"]
// let i=0;
// while(i < arr.length){
//     console.log(arr[i]);
//     i++;
    
// }

// arr.push("web")

// console.log(arr[i]);
//build-in methods of array

//1.push method

//push method is used to add element at the end of an array

//  arr.push(100)
//  console.log(arr.pop());



//2.pop method - is used to remove last element from an array

// arr.pop()

// console.log(arr.pop(100));
// console.log(arr);



//3.unshift= is used to add at the  starting of the element

// arr.unshift(50);
// console.log(arr);

// let numbers=[3,2,4,5]
// numbers.unshift(6);
// console.log(numbers);



//4,shift
// shift=is used to remove at the starting of an element

 //arr.shift(100)
 //console.log(arr);
 

//  let fruits=["banana","mango","apple"];

//  fruits.shift();
//  console.log(fruits);
 

// 5.join- join all the array  elements using a seperator

// let chars = ["H", "E", "L", "L", "O",10,20,49];
// let word = chars.join("");

// console.log(word); // "HELLO"


//wap  to print even number from given array

// arr1=[1,2,3,4,5,6,7,8,9,10]

//even number
// let arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

//odd number
// let arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for(let i=0;i<arr1.length;i++){
//     if(i%2==0){
//         console.log(i);
        
//     }
// }



// for(let i=0; i<arr1.length;i++){
//     if(i%2 !== 0){
//         console.log(i);   
//     }
// }
// //prime number

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for (let i = 0; i < arr.length; i++) {
//   let num = i;
//   let isPrime = true;

//   if (num <= 1) {
//     isPrime = false;
//   } else {
//     for (let j = 2; j <= Math.sqrt(num); j++) {
//       if (num % j == 0) {
//         isPrime = false;
//         break;
//       }
//     }
//   }

//   if (isPrime) {
//     console.log(num);
//   }
// }







// let arr=[1,2,3,4,5,6]

// console.log(arr);

// console.log(arr.length);
// console.log(arr[0]);
// console.log(arr[3]);


// let fruits = ["apple", "banana", "mango"];

// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }



//6.slice method
//The slice() method returns a part of an array or string as a new copy, without changing the original.
//array.slice(start,end)

 //const arr=[1,2,3,4,5,6,7,8,9,10,"hello"]

// console.log(arr.slice(3,6));
// console.log(arr[10].slice(0,3));

//7.indexof() used to return  index of element not found return -1

// console.log(arr.indexOf(5));

// // //8.includes() used to check given element present in array

//console.log(arr.includes("hello"));

//9.splice(position,delete_count,element)

// //used to add or redelete or replace specific element
const array1=[10,20,30,40,50,60,70,80]

//   array1.splice(2,0,25)

//   console.log(array1);

//  array1.splice(7,1)
//  console.log(array1);



//wap to generate a new array from given array =[1,2,3,4,5,6,7,8,9,10] op=[2,4,6,8,10]

// //even numbers or odd numbers
 array =[1,2,3,4,5,6,7,8,9,10]
 let even=[];
 let odd=[];

for(let i=0;i<=array.length;i++){
    if(array[i]%2==0){
        even.push(array[i]);
    }else{
        odd.push(array[i]);
    }
}
console.log(even);
 console.log(odd);

//using filter()


// let even=array.filter(num=>num%2==0)
// console.log(even);

// let odd=array.filter(num=>num%2!==0);
// console.log(odd);



    

//prime numbers
// const arr=[];

// const num=0;

// for(let k=0;k<m;k++){

//   let isprime=true;
// }


// 10.filter() (function/callback) is used to filter out value // from array and generate new array based on condition

//syntax:
           //array.filter(function)


// const arr1 =[1,2,3,4,5,6,7,8,9,10]

// function iseven (n){
//   if(n%2==0){

//     return true

//   }
// }


// const array4=arr1.filter(iseven);

// console.log(array4);



// //using arrow function

// const array4=arr1.filter((n)=>n%2==0)
// console.log(array4);

// const array3=arr1.filter((n)=>n%2==0).map((n)=>n*n);

// console.log(array3);

//11.map()- map fuction is used to apply functionallity on each elemnt of an array and generate new array 

//12.reduce()-is used to apply  functionallity on each elemet of an array and return single value

// const arr1 =[1,2,3,4,5,6,7,8,9,10]

// const mul=arr1.reduce((a,b)=>a*b)
// console.log(mul);

//12.reverse()-used to reverse an array

// const arr =["nikhil","chevale"]

// console.log(arr.reverse());

// // //13.sort()- to sort an array

// const array1 =[30,50,59,83,45,4]
// array1.sort()
// console.log(array1);

// //used to reverse method

// const arr1 =[30,50,59,83,45,4]
//  console.log(arr1.sort().reverse());

// const array1=[12,2,10,13,11,20,42,33]
// console.log(array1.sort((a,b)=>a-b));


//wap to sort array without using sort function and reverse function 

// const arr1=[79,56,75,64,56,10]

// function issum





//wap to to find maximum element from an array without using sort

// const arr1=[79,56,75,64,56,10]

// let max=arr1[0];

// for(let i=1;i<arr1.length;i++){



//    if(arr1[i]>max){

   

//         max=arr1[i];
       
        

//     }
// }
//  console.log(max);

    


// // let arr = [79, 56, 75, 64, 56,10];

// // let max = arr[0];  // Assume first element is max

// // for (let i = 1; i < arr.length; i++) {
// //   if (arr[i] > max) {
// //     max = arr[i];  // Update max if current is greater
// //   }
// // }

// // console.log("Maximum value:", max);
// // // Output: 40



// array destructuring

// const array1=[10,20,30,40]

// let[a,b,c,d]=array1
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);


// console.log(a+b);
// console.log(b-c);





// //rest operator

// const array1=[10,20,30,40,54,67,78]

// let[a,b,...newarray]=array1
// console.log(a+b);
// console.log(b);

// console.log(newarray);



// const array=[10,38,32,33,8,84]

// let[a,b,c,...rest]=array
// // console.log(a+b);
// // console.log(b);
// console.log(rest);


//wap to find the sum of all even numbers in array

// let number=[11,33,45,33,22,54,65]

// let sum=0;

// for(let i=0;i<number.length;i++){
//     if(number[i]%2==0){
//         sum=sum+number[i];
//     }
// }
// console.log(sum);


//wap to reverse the elements of an array and print the result


// let number=[40,35,30,25,20,10]

// let reversed =number.reverse();
// console.log(reversed);


//wap to count how many elements are present in a given array 

// let i=[10,15,20,25,30,40]

// let count=i.length;

//console.log(count);

//wap to count how many times the numbers 5 appears in the array 

// let number=[10,5,23,5,32,43,,5];

// let count=0;
// for(let i=0;i<number.length;i++){
//     if(number[i]==5){
//         count++;
//     }

// }
// console.log(count);

//given an array of numbers,your task is to find and print the sum of all the elements

// let number=[10,20,30,30,21];
// sum=0;

// for(let i=0;i<number.length;i++){
//     sum=sum+number[i]
// }
// console.log(sum);



// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


// for(let i=0;i<=array.length;i++){
//   let num=i;
//   let isprime=true;

//   if(num<=1){
//     isprime=false;
//   }else{
//     for(let j=2;j<=Math.sqrt(num);j++){
//       if(num%j==0){
//         isprime=false;
//         break;
//       }
//     }
//   }
//   if(isprime){
//     console.log(num);
    
//   }

// } //prime number

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for (let i = 0; i < arr.length; i++) {
//   let num = i;
//   let isPrime = true;

//   if (num <= 1) {
//     isPrime = false;
//   } else {
//     for (let j = 2; j <= Math.sqrt(num); j++) {
//       if (num % j == 0) {
//         isPrime = false;
//         break;
//       }
//     }
//   }

//   if (isPrime) {
//     console.log(num);
//   }
// }


// write a program to given array arr=[1,2,3,4,5,6,7]; output:[1,2,5,6,7] using for loop
// let arr = [1, 2, 3, 4, 5, 6, 7];
// let result = [];

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] !== 3 && arr[i] !== 4) {
//     result.push(arr[i]); // Add only if not 3 or 4
//   }
// }

// console.log(result); // [1, 2, 5, 6, 7]



// What will the following code output? const numbers = [1, 2, 3, 4]; const sum = numbers.reduce((acc, curr) => acc + curr, 0); console.log(sum);

// const numbers = [1, 2, 3, 4];

// const sum= numbers.reduce((acc,curr)=>acc+curr,0);
// console.log(sum);
    
// let arr = [1, 2, 3, 4, 5,6,7,8,9];
// let sum=0;
// for(let i=0;i<=arr.length;i++){
//     if(arr[i]%2==0){
//     sum=sum+arr[i]
//     }
// }
// console.log(sum);


//Write a program to find the minimum number in an array without using Math.min().

// let numbers = [1, 2, 3, 4, 5,6,7,8,9];

// let min=numbers[0];

// for(let i=1;i<numbers.length;i++){
//     if(numbers[i]<min){
//         min=numbers[i]
//     }
// }
// console.log(min);

//Write a program to find and print the largest (maximum) number in a given array.

// let numbers = [1, 2, 3, 4, 5,6,7,8,9];


// let max=numbers[0];

// for(let i=0;i<numbers.length;i++){
//     if(numbers[i]>max){
//         max=numbers[i]
//     }
// }
// console.log(max);


// Program to count elements in an array

// let numbers = [10,40, 20,70,90,2, 30, 40, 50];

// console.log(numbers.sort());

// Find the length of an array.

// let arr=[18,33,4,55,66,22];

// console.log(arr.length);


// Create an array of 5 fruits and print the first and last fruit.

// let fruits=["banana","apple","mango","grapes","orange"];

// fruits.splice(1,3);
// console.log(fruits);


// Write a program to find all even numbers from an array.

//let arr=[1,2,3,4,5,6,7,8,9];

// for(let i=1;i<=arr.length;i++){
//     if(arr[i]%2==0){
//         console.log(arr[i]);
        
//     }
// }

// Reverse an array without using reverse()

//console.log(arr.reverse());


// let num=[1,2,3,4,5,6,7,8,9];

// let result=num.filter(num=>num%2!==0);
// console.log(result);




// for(let num=2;num<=50;num++){
//     let isprime=true;

//     for(let i=2;i<num;i++){
//         if(num%i==0){
//             isprime=false;
//             break;
//         }
//     }
//     if(isprime){
//         console.log(num);
        
//     }
// }



let num=2;
while(num<=100){
    let isprime=true;
    let i=2;
    while(i<num){
        if(num%i==0){
            isprime=false;
        break;

    }
    i++;
}
if(isprime){
    console.log(num);
    
}
num++;

}


let i=1;
while(i<=20){
    if(i%2==0){
        console.log(i);
        
    }
    i++;

}