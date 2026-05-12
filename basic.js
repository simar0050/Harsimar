// function greet(name){
//     console.log("Hello",name);
// }
// greet("Computer Science");
// greet();

// function student(details){
//     console.log("Name: ",details.name);
//     console.log("Roll no.:",details.roll);
//     console.log("Course:",details.course);
// }
// student({
//     roll: 175,
//     course: "B.Tech",
//     name:"Harsimar",
// });

// function greet(name,msg="Good Morning"){
//     console.log(msg+" "+name);
// }
// greet("Harsimar");;
// greet("Harsimar", "Welcome");

// function add(){
//     let sum = 0;
//     for(let i = 0; i<arguments.length; i++){
//         sum+=arguments[i];
//     }
//     return sum;
// }
// console.log(add(10,20,30));

// function add(...numbers){
//     let sum=0;
//     for (let n of numbers){
//         sum+=n;
//     }
//     return sum;
// }
// console.log(add(5,10,15,20,25,45,85,65,75));


// function update(val){
//     val=50;
// }
// let x=10;
// update(x);
// console.log(x);

// function updateArray(arr){
//     arr.push(4);
// }
// let nums=[1,2,3];
// updateArray(nums);
// console.log(nums);

// function factorial(n){
//     if(n===1){
//         return 1;
//     }
//     return n * factorial(n-1);
// }
// console.log(factorial(7));

// function fib(n){
//     if(n<=1) return n;
//     return fib(n-1)+ fib(n-2);
// }
// console.log(fib(8));

