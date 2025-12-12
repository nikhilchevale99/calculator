// for( a=1; a<=5; a++)

//     {
//         console.log("hello",a);
//         document.write("hello <br>")
//     }

    //wap to print 1 to 100 numbers?

    // for(let i=1;i<=100;i++)
    // {
    //     console.log(i);
    // }

    //wap to print 10 to1?

    // for(let i=10;i>=1;i--)
    // {
    //     console.log(i);
    // }

    //wap to print even numbers from 1 to 10?
//  for (let i = 1; i <= 10; i++) {
//  if  (i % 2 == 0) {
//     console.log(i);
//   }
// }

//wap to print odd number from 1 to 10?

// for(let i=1; i<=10; i++)
//     {
//     if(i % 2!== 0)
//     console.log(i);
// }

//wap to print a prime number
 

  
// let number = 17; 
// let isPrime = true;

//   for (let i = 2; i < num; i++) {
//     if (num % i === 0) {
//       isPrime = false;
//       break;
//     }
//   }

// if (isPrime=true) {
//   console.log(num + " prime number");
// } else {
//   console.log(num + " not a prime number");
// }



// let num=15;
// let count=0;
// for(let i=1; i<=num; i++)
// {
//     if(num%1==0){
//         count+=1 //2

//         }
//     }
//     if(count==2){
//         console.log("prime numbers");
//     }
//     else{
//         console.log("not prime");
//     }


// wap to print table of 2 ?

// let  p=2;

// for(i=2; i<10; i++)
// {
//     console.log(2*i)
// }

//wap to print some of 1 to 10 numbers


// let sum = 1;

// for (let i = 1; i <= 10; i++) {
//   sum += i; 
// }
// console.log("Sum of numbers from 1 to 10  " + sum);

//wap to print count of even number between 0 to 100 

// let count=0;
// for (let i=0; i<=100; i++){
//     if (i%2 ==0){
//         count++;
// }
// }
// console.log(count);


// wap to print numbers from 1 to 50


// for (let num = 2; num <= 50; num++) {
//   let isPrime = true;

  
//   for (let i = 2; i < num; i++) {
//     if (num % i == 0) {
//       isPrime = false;
//       break;
//     }
//   }

//   if (isPrime) {
//     console.log(num);
//   }
// }


//Write a program using a for loop to print numbers from 1 to 5.
// let num=5
// let i=1;

// for(let i=1;i<=5;i++){
//   console.log(i);
  
// }

// Write a program using a for loop to print even numbers from 1 to 20


// let i=1;

// for(let i=1;i<=20;i++){
//   if(i%2==0)
//     console.log(i);
    
// }

// Write a for loop that prints numbers from 10 to 1 (reverse order).

// for(let i=10;i<=1;i--){
//   console.log(i);
  
// }


// // Print all odd numbers between 1 and 50 using a for loop.

// for(let i=1;i<=50;i++){
//   if(i%2 !==0)
//     console.log(i);
    
// }

// Write a for loop to find the sum of numbers from 1 to 100.

// let sum=0;

// for(let i=1;i<=100;i++){
//   sum=sum+i;
  
  
// }
// console.log(sum);

//Write a for loop to count how many numbers from 1 to 50 are divisible by 3.

// let count=0;
// for(let i=1;i<=50;i++){
//   if(i%3==0){
//     count++;
//   }
// }
// console.log(count);

// Use a for loop to print the square of numbers from 1 to 10.

// for(let i=1;i<=10;i++){
//   console.log(i*i);
  
// }

// // Write a program using a for loop to print only multiples of 5 between 1 and 100.

// for(let i=1;i<=100;i++){
//   if(i%5===0){
//     console.log(i);
    
// }
// // }

// // Create a for loop that prints the first 10 natural numbers.

// for(let i=1;i<=10;i++){
//   console.log(i);
  
// }

// Write a for loop to calculate the factorial of a given number (e.g., 5!).

// let number=5;
// let factorial=1;

// for(let i=1;i<=number;i++){

//   factorial=factorial*i
// }
// console.log(factorial);


// ✅ Find the sum of all even numbers from 1 to 100

// let sum=0;
// for(let i=1;i<=100;i++){
//   if(i%2==0){
//     sum=sum+i
//   }
// }
// console.log(sum);

//  Print the multiplication table of a given number (e.g., 7).
// let num=7;
// for(let i=1;i<=10;i++){
// console.log(num*i);

// }


// let num=5;
// let factorial=1;

// for(let i=1;i<=num;i++){
//     factorial=factorial*i;
// }
// console.log("factorial number=",factorial);


// wap  to print even number from given array

 arr1=[1,2,3,4,5,6,7,8,9,10]


for(let i=1;i<arr1.length;i++){
    if(i%2==0){
        console.log(i);
        
    }
}


// odd number

for(let i=1;i<arr1.length;i++){
    if(i%2!==0){
        console.log(i);
        
    }
}



let char="Nikhil Chevale";

console.log(char.reverse());
