// let name = 'kavana';
// console.log(name);

// const usn = true;
// console.log(typeof usn);

// let studnts = {
//     name: 'kavana',
//     no : 12
// };

// let a = 10;
// let b = 20;

// console.log(a + b);

// let age = 20;
// let cit = true;

// console.log(age>=18 && cit);

// let city = prompt('enter your city');
// console.log(city);


// document.write('hello world');

// let name = prompt('enter your name');
// let birthyear = Number(prompt('enter your birth year(2000)'));
// let age = 2026 - birthyear;

// document.write(`<h2>Name: ${name}</h2>`);
// document.write(`<h2>Age: ${age}</h2>`);

// let StudentName = prompt('enter your name');
// let  Java= Number(prompt('enter your Java marks'));
// let  DS= Number(prompt('enter your DS marks'));
// let  Python = Number(prompt('enter your Python marks'));
// let  CS= Number(prompt('enter your CS marks'));
// let  AIML = Number(prompt('enter your AIML marks'));
// let  Django = Number(prompt('enter your Django marks'));

// let total = Java + DS + Python + CS + AIML + Django;
// let percentage = (total / 600) * 100;
// let grade;

// document.write(`<h2>Student Name: ${StudentName}</h2>`);
// document.write(`<h2>Java Marks: ${Java}</h2>`);
// document.write(`<h2>DS Marks: ${DS}</h2>`);
// document.write(`<h2>Python Marks: ${Python}</h2>`);
// document.write(`<h2>CS Marks: ${CS}</h2>`);
// document.write(`<h2>AIML Marks: ${AIML}</h2>`);
// document.write(`<h2>Django Marks: ${Django}</h2>`);
// document.write(`<h2>TotalMarks: ${total}</h2>`);
// document.write(`<h2>Percentage: ${percentage}%</h2>`);

// total >= 500 ? grade = 'A' : total >= 400 ? grade = 'B' : total >= 300 ? grade = 'C' : total >= 200 ? grade = 'D' : grade = 'F';
// document.write(`<h2>Grade: ${grade}</h2>`);


//function Declaration
// function add(a,b){
//     return a + b;


// }
// console.log(add(10,20));



//function  Expression
// const multiply = function(c,d){
//     return c * d;

// }
// console.log(multiply(10,20));


// //arrow function    (it does not use the function keyword)
// const greet = (name) => {
//     return 'hello ' + name;

// };
// console.log(greet('kavana'));


//Anonymous function (it does not have a name  & used for setting the time)    // asynchronous function
// setTimeout(() => {        // using arrow function
//     console.log('This is Timeout function');
// }, 2000);

// setTimeout(function(){     // using anonymous function
//     console.log('This is Timeout function');
// }, 2000);


// (a whole web page is treated as documnet)
// document object model (DOM)  (it is a tree structure of the whole web page)
// each element is an object
//<html> then <head> then <body> then tag <h1> <p> <button> are all objects
// in css we use selectors(id,group,element etc) to select the elements but in javascript we use methods to select the elements
// DOC manipulation methods are used to select the elements and manipulate them,we use sekectors to select the elements and then we can manipulate them using methods




// documnent.getElementById('h2');
// document.querySelector('h2');  // general element selector to id,class,name 
// textContent = 'JavaClass Updated!';
// document.querySelector('#p');
// innerHTML = '<i>This is a simple paragraph updated!</i>';


function changebg(){
    let r = Math.random() * 255;       // the random number gives decimal numbers
    let g = Math.random() * 255;
    let b = Math.random() * 255;

    let body_bg = document.querySelector('body');
    body_bg.style.backgroundColor = `rgb(${r},${g},${b})`;
}

let h3_bg = document.getElementById('h3');
h3_bg.innerHTML = 'rgb : ${r},${g},${b})';