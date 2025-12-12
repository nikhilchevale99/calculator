//while loop

//initialization
//while condition{

//code to be execute
//increment decrement
//}


//wap to 1 to 10
// let i=1;
// while(i<=10){
//   console.log(i);
//   i++;
  
// }
// wap to 1 to 100  even numbers
// let i=1;
// while(i<=100){
//   if(i%2==0){
//     console.log(i);
    
//   }
//   i++;
// }
//print odd numbers from 1 to 20

// let i=1;
// while(i<=20){
//   if(i%2!==0){
//     console.log(i);
    
//   }
//   i++;
// }

//print 1 to 5 numbers
// let i=1;
// while(i<=5){
//     console.log(i);

//         i++;
//     }

//print numbers for 1 to 100

// let i=1;

// while(i<=100){

//     console.log(i);
//     i++;
// }


// print even number for 1 to 100

// let i=1;

// while(i<=100){
//     if(i%2==0){
//         console.log(i);
//     }
//     i++;
// }

//wap to print odd number for 1 to 100

// let i=1;

// while(i<=100){
//     if(i%2 !== 0){
//         console.log(i);
//     }
//     i++;
// }

//wap to print sum of numbers from  1 to 10

// let i=1;
// let sum=0;
// while(i<=10){
//   sum=sum+i;
  
  
//   i++;
// }
// console.log(sum);


//wap to find factorial of a numbers 

// let num = 5;         
// let fact = 1;
// let i = 1;

// while (i <= num) {
//   fact = fact * i;
//   i++;
// }

// console.log("Factorial of " + num + " is: " + fact);


//wap to print 1 to 100 prime numbers 
// let num=2;

// while(num<=100){
//   let isprime=true;
//   let i=2;

//   while(i<=num){
//     if(num%i==0){
//       isprime=false;
//       break;
//     }
//     i++;
//   }
//   if(isprime){
//     console.log(num);
    
//   }
//   num++;
// }

// Program to print prime numbers from 1 to 100 using while loop

// let num = 2;  // start from 2 (smallest prime)

// while (num <= 100) {
//   let isPrime = true;
//   let i = 2;

//   // check divisibility
//   while (i <= Math.sqrt(num)) {
//     if (num % i === 0) {
//       isPrime = false;
//       break;
//     }
//     i++;
//   }

//   if (isPrime) {
//     console.log(num);
//   }

//   num++;
// }




// for(let num=2;num<=100;num++){
//   let isprime=true;
  
//   for(let i=2;i<num;i++){
//     if(num%i==0){
//       isprime=false;
//       break;
//     }
//   }
//   if(isprime){
//       console.log(num);

//   }

  
  
// }




// let i=1;
// let sum=0;
// while(i<=100){
//   if(i%2!==0){
//     sum=sum+i;
    
    
//   }
//   i++;
// }
// console.log(sum);


let sum=0;

for(let i=1;i<=50;i++){
  if(i%2==0){
    sum=sum+i
  }
}
console.log(sum);
