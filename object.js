//let person=({Name:'nikhil',education:'graduate',percentage:'78.7'})

//build-in methods of object

//1.key method

//1.keys()

//syntax
//object.keys(obj_name)

// console.log(Object.keys(person));


//it returns the array of all keys from object


//2.values()

//it return  array of all values object

// console.log(Object.values(person));



//3.entries()

//it returns array of key-value pair array

// console.log(Object.entries(person));


//wap to print average of marks from given object

// let obj={
//             html:50,
//             css:30,
//             js:70
// }

// sum=obj["html"]+obj["css"]+obj["js"]

// avg=sum/3
// console.log(avg);


// //update object

//  //obj["html"]=70;


// //add object

// obj["python"]=30;


//delete object

//  delete obj["html"]

//  console.log(obj);
 

let user = { name: "John", age: 30 };
delete user.age;

console.log(user); // { name: "John" }


