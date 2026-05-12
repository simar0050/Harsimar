// function demo() {

//    // var example
//     var x = 10;
//     console.log("Initial var x:", x);

//     if (true) {
//         var x = 20;   // var is function scoped
//         console.log("var x inside block:", x);
//     }
//     console.log("var x outside block:", x);

//     // let example
//     let y = 30;
//     console.log("\nInitial let y:", y);

//     if (true) {
//         let y = 40;   // block scope
//         console.log("let y inside block:", y);
//     }
//     console.log("let y outside block:", y);

//     // const example
//     const z = 50;
//     console.log("\nConst z:", z);

//     const student = {
//         name: "Harsimar",
//         age: 18
//     };
//     console.log("Before change:", student);

//     student.age = 19;   // allowed (object property mutable)

//     console.log("After change:", student);
// }

// demo(); // Function call

// function showTypes() {

//     let num = 25;             
//     let text = "Hello";       
//     let isTrue = true;        
//     let value;                
//     let empty = null;         
//     let big = 1234567890123n; 
//     let sym = Symbol("id");   

//     console.log("Value:", num, "Type:", typeof num);
//     console.log("Value:", text, "Type:", typeof text);
//     console.log("Value:", isTrue, "Type:", typeof isTrue);
//     console.log("Value:", value, "Type:", typeof value);
//     console.log("Value:", empty, "Type:", typeof empty);
//     console.log("Value:", big, "Type:", typeof big);
//     console.log("Value:", sym, "Type:", typeof sym);
// }

// showTypes();

// function operatorsDemo() {

//     let a = 10;
//     let b = 20;

//     // Comparison operators
//     console.log("a == b:", a == b);
//     console.log("a != b:", a != b);
//     console.log("a > b:", a > b);
//     console.log("a < b:", a < b);
//     console.log("a >= b:", a >= b);
//     console.log("a <= b:", a <= b);

//     // Logical operators
//     let x = true;
//     let y = false;

//     console.log("x && y:", x && y);
//     console.log("x || y:", x || y);
//     console.log("!x:", !x);

//     // Ternary operator
//     let age = 18;
//     let result = (age >= 18) ? "Eligible to vote" : "Not eligible to vote";

//     console.log("Ternary result:", result);
// }

// operatorsDemo();

// function controlFlowDemo() {

//     let number = 10;

//     // if/else example
//     if (number > 0) {
//         console.log("The number is positive");
//     } else if (number < 0) {
//         console.log("The number is negative");
//     } else {
//         console.log("The number is zero");
//     }

//     // switch example
//     let day = 3;

//     switch(day) {
//         case 1:
//             console.log("Monday");
//             break;
//         case 2:
//             console.log("Tuesday");
//             break;
//         case 3:
//             console.log("Wednesday");
//             break;
//         case 4:
//             console.log("Thursday");
//             break;
//         case 5:
//             console.log("Friday");
//             break;
//         default:
//             console.log("Weekend");
//     }
// }

// controlFlowDemo();

// function loopDemo() {

//     // for loop
//     console.log("For Loop:");
//     for (let i = 1; i <= 3; i++) {
//         console.log(i);
//     }

//     // while loop
//     console.log("\nWhile Loop:");
//     let j = 1;
//     while (j <= 3) {
//         console.log(j);
//         j++;
//     }

//     // do...while loop
//     console.log("\nDo While Loop:");
//     let k = 1;
//     do {
//         console.log(k);
//         k++;
//     } while (k <= 3);

//     // for...in loop
//     console.log("\nFor...in Loop:");
//     const student = {name: "Harsimar", age: 18};
//     for (let key in student) {
//         console.log(key + ":", student[key]);
//     }

//     // for...of loop
//     console.log("\nFor...of Loop:");
//     const numbers = [10, 20, 30];
//     for (let value of numbers) {
//         console.log(value);
//     }
// }

// loopDemo();

// function objectDemo() {

//     // Creating an object
//     let student = {
//         name: "Harsimar",
//         age: 20,
//         course: "BCA"
//     };

//     // Accessing properties
//     console.log("Using dot notation:", student.name);
//     console.log("Using bracket notation:", student["age"]);

//     // Adding dynamic property
//     student.city = "Punjab";
//     console.log("After adding city:", student);

//     // Adding property using bracket notation
//     student["college"] = "ABC College";
//     console.log("After adding college:", student);

//     // Modifying property
//     student.age = 21;
//     console.log("After modifying age:", student);
// }

// objectDemo();

// Function Declaration (Hoisted)
// sayHello();

// function sayHello() {
//     console.log("Hello from function declaration");
// }

// // Function Expression (Not hoisted)
// try {
//     greet();
// } catch (error) {
//     console.log("Function expression cannot be called before definition");
// }

// const greet = function() {
//     console.log("Hello from function expression");
// };

// greet();

// function arrowDemo() {

//     // Arrow function example
//     const add = (a, b) => {
//         return a + b;
//     };

//     console.log("Sum using arrow function:", add(5, 3));

//     // Demonstrating lexical this
//     const person = {
//         name: "Harsimar",
//         age: 20,

//         showDetails: function() {
//             console.log("Name:", this.name);

//             const showAge = () => {
//                 console.log("Age using arrow function:", this.age);
//             };

//             showAge();
//         }
//     };

//     person.showDetails();
// }

// arrowDemo();

// function objectDemo() {

//     // Creating an object
//     let student = {
//         name: "Harsimar",
//         age: 18,
//         course: "Btech"
//     };

//     // Accessing properties
//     console.log("Using dot notation:", student.name);
//     console.log("Using bracket notation:", student["age"]);

//     // Adding dynamic property
//     student.city = "Punjab";
//     console.log("After adding city:", student);

//     // Adding property using bracket notation
//     student["college"] = "Chitkara university";
//     console.log("After adding college:", student);

//     // Modifying property
//     student.age = 19;
//     console.log("After modifying age:", student);
// }

// objectDemo();

// function functionArgumentsDemo() {

//     // Default parameter example
//     function greet(name = "Guest") {
//         console.log("Hello,", name);
//     }

//     greet("Harsimar");
//     greet();

//     // Rest operator example
//     function addNumbers(...numbers) {
//         let sum = 0;

//         for (let num of numbers) {
//             sum += num;
//         }

//         console.log("Sum:", sum);
//     }

//     addNumbers(10, 20, 30);
//     addNumbers(5, 15);
// }

// functionArgumentsDemo();

// function callDemo() {

//     // Call by value example
//     let num = 10;

//     function changeValue(x) {
//         x = 20;
//         console.log("Inside function (value):", x);
//     }

//     changeValue(num);

//     console.log("Outside function (value):", num);

//     // Call by reference behavior example
//     let student = {
//         name: "Harsimar",
//         age: 20
//     };

//     function changeReference(obj) {
//         obj.age = 21;
//         console.log("Inside function (reference):", obj);
//     }

//     changeReference(student);

//     console.log("Outside function (reference):", student);
// }

// callDemo();

// function recursionDemo() {

//     // Recursive function for factorial
//     function factorial(n) {
//         if (n === 0 || n === 1) {
//             return 1;
//         }
//         return n * factorial(n - 1);
//     }

//     let number = 5;
//     console.log("Factorial of", number, "is:", factorial(number));

//     // Lambda-style (arrow) function
//     const square = (x) => x * x;

//     console.log("Square of 4 is:", square(4));
// }

// recursionDemo();

// function counterClosure() {

//     // Outer function
//     function createCounter() {
//         let count = 0; // private variable

//         // Inner function forms closure
//         return function() {
//             count++;
//             console.log("Counter:", count);
//         };
//     }

//     // Create counter
//     const counter = createCounter();

//     // Calling counter function
//     counter();
//     counter();
//     counter();
// }

// counterClosure();

// function higherOrderDemo() {

//     const numbers = [1, 2, 3, 4, 5];

//     // map() example
//     const squares = numbers.map(num => num * num);
//     console.log("Squares using map():", squares);

//     // filter() example
//     const evenNumbers = numbers.filter(num => num % 2 === 0);
//     console.log("Even numbers using filter():", evenNumbers);

//     // reduce() example
//     const sum = numbers.reduce((total, num) => total + num, 0);
//     console.log("Sum using reduce():", sum);

//     // setTimeout() example
//     setTimeout(() => {
//         console.log("Message displayed after 2 seconds");
//     }, 2000);
// }

// higherOrderDemo();

function dataStructureDemo() {

    // Array methods
    let numbers = [10, 20, 30];

    numbers.push(40);
    console.log("After push:", numbers);

    numbers.pop();
    console.log("After pop:", numbers);

    // Object methods
    let student = {
        name: "Harsimar",
        age: 18,
        course: "BTECH"
    };

    console.log("Object keys:", Object.keys(student));
    console.log("Object values:", Object.values(student));

    // Destructuring
    let [a, b, c] = numbers;
    console.log("Destructured array values:", a, b, c);

    let {name, age} = student;
    console.log("Destructured object values:", name, age);

    // JSON stringify
    let jsonData = JSON.stringify(student);
    console.log("JSON String:", jsonData);

    // JSON parse
    let parsedData = JSON.parse(jsonData);
    console.log("Parsed Object:", parsedData);
}

dataStructureDemo();