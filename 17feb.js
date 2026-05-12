// function greet(name, callback){
//     console.log("Hello"+ name);
//     callback();
// }

// function sayBye(){
//     console.log("Goodbye!");
// }
// greet("Harsimar",sayBye);

// function outer(){
//     let count=0;

//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner;

// }
// let counter=outer();

// counter();
// counter();
// counter();

// function counter(){
//     let count=0;
//     return{
//         increment:function(){
//             count++;
//             console.log(count);
//         },
//         decrement: function(){
//             count--;
//             console.log(count);
//         }
//     };
// }
// let c=counter();
// c.increment();
// c.increment();
// c.decrement();
// console.log(c.count);

// function greetFactory(greeting){
//     return function(name){
//         console.log(greeting+","+name);
//     };
// }
// let sayHello=greetFactory("Hello");
// let sayHi=greetFactory("Hi");
// sayHello("Harsimar");
// sayHi("Shine");

// function createMultipier(multiplier){
//     return function(number){
//         return number*multiplier;
//     };
// }
// let double=createMultipier(2);
// let triple=createMultipier(3);

// console.log(double(5));
// console.log(triple(5));

// let numbers=[1,2,3,4,5];
// let squares=numbers.map(num=>num*num);

// console.log(squares);

let names=["Shorya","jagjeet"];

let upperNames=names.map(name=>name.toUpperCase());

console.log(upperNames);