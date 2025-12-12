//DOM Document Object Model 

//dom is tree-like structure a of html document dom allow user to acess and manuplate and contain and structure of the html webpage

//const headings=document.getElementsByTagName("h1")

// console.log(`Heading=${headings}`);


// console.log(headings[0].textContent);

// console.log(headings[1].textContent);

// console.log(headings[2].textContent);



// console.log(headings[0]);


// //id
// const head=document.getElementById("head")

// console.log(head.textContent);

// //class
// const paragraph=document.getElementsByClassName("para")

// console.log(paragraph[0].textContent);



// //text context change 

// const head=document.getElementById("head")

// head.textContent="Introduction To DOM"

// head.style.color="blue"


// //query selector

// const h1=document.querySelector("#head");

// console.log(h1.textContent);


// const h2=document.querySelector("h2");

// console.log(h2.textContent);


// const h3=document.querySelector("p")

// console.log(h3.textContent);


//addEventListener(Event,function)

// const btn=document.getElementById("btn");
// btn.addEventListener("click",()=>console.log("button clicked")
// )

const btn=document.getElementById("btn");
btn.addEventListener("click",(e)=>{
     e.preventDefault()
    console.log("button clicked")
    
})




// function getData(e){



// const form=document.getElementById("form1")

// const u=form.username.value;
// const e=form.email.value;
// console.log(u,e);


// console.log(form);
// console.log("form submited");


// }
