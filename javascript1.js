//wap to compare 3 variables using ternary operator
// let a=30;
// let b=15;
// let c=20;
//  (a>b)?((a>c)?console.log("a is greater"):console.log("c is greater")):(b>c)?console.log("b is greater"):console.log("$c is greater");


//wap to convert given array into appercase

// let arr=["Nikhil"];
// let name=arr.map(arr=>arr.toUpperCase());
// console.log(name);

//wap to check the given number is palindrome number or not 

// let num=121;
// let temp=num;
// let reversed=0; 
// while(temp>0){
//     let digit=temp%10;
//     reversed=reversed*10+digit;
//     temp=Math.floor(temp/10);
// }
// if(num==reversed)
//     {
//     console.log("Entered string is palindrome");
// }else{
//     console.log("Entered string is not palindrome");
    
// }
//wap to check the given number is Armstrong number or not 

 let num=153;
let temp=num;
let sum=0;
 let digits =num.toString().length;

while(temp>0){
    let digit=temp%10;
    sum=sum+Math.pow(digit,digits);
    temp=Math.floor(temp/10);
}
if(sum==num){
    console.log("Entered a string is Armstrong");
    
}else{
    console.log("Entered a string is not Armstrong");
    
}
